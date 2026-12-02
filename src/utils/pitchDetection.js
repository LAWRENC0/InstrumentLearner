import { useCallback, useEffect, useRef, useState } from 'react';

// Pitch detection with the McLeod Pitch Method: a normalised autocorrelation whose first strong
// peak gives the period. It works with strong harmonics and a weak fundamental (low guitar strings).
const PEAK_RATIO = 0.9; // accept the first peak within this fraction of the best one
const MIN_CLARITY = 0.85; // below this the sound has no clear pitch
const MIN_RMS = 0.004; // below this it is treated as silence

// samples: Float32Array. Returns { frequency, clarity } or null.
export function detectPitch(samples, sampleRate, minFrequency = 55, maxFrequency = 1500) {
  const size = samples.length;
  let energy = 0;
  for (let i = 0; i < size; i += 1) energy += samples[i] * samples[i];
  if (Math.sqrt(energy / size) < MIN_RMS) return null;

  const maxLag = Math.min(Math.ceil(sampleRate / minFrequency) + 2, Math.floor(size / 2));
  const minLag = Math.max(2, Math.floor(sampleRate / maxFrequency));
  const nsdf = new Float32Array(maxLag + 1);
  let norm = 2 * energy;
  for (let lag = 0; lag <= maxLag; lag += 1) {
    let sum = 0;
    for (let i = 0; i + lag < size; i += 1) sum += samples[i] * samples[i + lag];
    nsdf[lag] = norm > 0 ? (2 * sum) / norm : 0;
    norm -= samples[lag] * samples[lag] + samples[size - 1 - lag] * samples[size - 1 - lag];
  }

  // Highest point of each positive hump after the first zero crossing.
  const peaks = [];
  let lag = 1;
  while (lag < maxLag && nsdf[lag] > 0) lag += 1;
  while (lag < maxLag) {
    while (lag < maxLag && nsdf[lag] <= 0) lag += 1;
    let best = -1;
    while (lag < maxLag && nsdf[lag] > 0) {
      if (best < 0 || nsdf[lag] > nsdf[best]) best = lag;
      lag += 1;
    }
    if (best >= minLag && best + 1 < maxLag) peaks.push(best);
  }
  if (!peaks.length) return null;
  const top = Math.max(...peaks.map((peak) => nsdf[peak]));
  if (top < MIN_CLARITY) return null;
  const chosen = peaks.find((peak) => nsdf[peak] >= top * PEAK_RATIO);

  // Parabolic interpolation between samples.
  const [a, b, c] = [nsdf[chosen - 1], nsdf[chosen], nsdf[chosen + 1]];
  const curve = a - 2 * b + c;
  const shift = curve === 0 ? 0 : (0.5 * (a - c)) / curve;
  return { frequency: sampleRate / (chosen + shift), clarity: b };
}

export const frequencyToMidi = (frequency, a4 = 440) => 69 + 12 * Math.log2(frequency / a4);

const FRAME_SIZE = 4096;
const FRAME_MS = 70;
const LOUDNESS_BLOCK = 512;
const HOLD_MS = 900; // keep showing the last note briefly after it stops

function micError(error) {
  if (error?.name === 'NotAllowedError') return 'Microphone blocked. Allow it in the browser settings for this site.';
  if (error?.name === 'NotFoundError') return 'No microphone found.';
  return 'The microphone could not be opened.';
}

// Microphone pitch tracking. Audio is analysed on the device and never recorded or sent anywhere.
// Returns { active, error, pitch: { frequency } | null, start, stop }.
export function usePitch({ minFrequency = 55, maxFrequency = 1500 } = {}) {
  const [active, setActive] = useState(false);
  const [error, setError] = useState('');
  const [pitch, setPitch] = useState(null);
  const session = useRef(null);

  const stop = useCallback(() => {
    const current = session.current;
    session.current = null;
    if (current) {
      current.cancelled = true;
      clearInterval(current.timer);
      current.stream?.getTracks().forEach((track) => track.stop());
      current.context?.close();
    }
    setActive(false);
    setPitch(null);
  }, []);

  const start = useCallback(async () => {
    if (session.current) return;
    setError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('The microphone needs a secure (https) page.');
      return;
    }
    const current = { cancelled: false };
    session.current = current;
    try {
      // Created inside the tap, as iOS requires.
      current.context = new (window.AudioContext || window.webkitAudioContext)();
      current.stream = await navigator.mediaDevices.getUserMedia({
        // Speech processing distorts sustained notes, so all of it is turned off.
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      if (current.cancelled) {
        current.stream.getTracks().forEach((track) => track.stop());
        return;
      }
      await current.context.resume();
      const analyser = current.context.createAnalyser();
      analyser.fftSize = FRAME_SIZE;
      current.context.createMediaStreamSource(current.stream).connect(analyser);
      const samples = new Float32Array(FRAME_SIZE);
      let recent = [];
      let lastHeard = 0;
      let attack = 0; // counts new attacks: after silence, or after a dip in loudness
      let peak = 0;
      let dipped = true;
      let lastBlockEnd = current.context.currentTime;
      current.timer = setInterval(() => {
        analyser.getFloatTimeDomainData(samples);
        const found = detectPitch(samples, current.context.sampleRate, minFrequency, maxFrequency);
        const now = performance.now();
        // Loudness in short blocks, over the new samples only, so tongued repeats show as dips.
        const heardAt = current.context.currentTime;
        const fresh = Math.min(FRAME_SIZE, Math.round((heardAt - lastBlockEnd) * current.context.sampleRate));
        lastBlockEnd = heardAt;
        for (let from = FRAME_SIZE - fresh; from + LOUDNESS_BLOCK <= FRAME_SIZE; from += LOUDNESS_BLOCK) {
          let energy = 0;
          for (let i = from; i < from + LOUDNESS_BLOCK; i += 1) energy += samples[i] * samples[i];
          const level = Math.sqrt(energy / LOUDNESS_BLOCK);
          if (level < peak * 0.5) dipped = true;
          else if (dipped && level > Math.max(peak * 0.7, MIN_RMS)) { attack += 1; dipped = false; peak = level; }
          peak = Math.max(level, peak * 0.995);
        }
        if (!found) {
          if (now - lastHeard > 150) dipped = true;
          if (now - lastHeard > HOLD_MS) { recent = []; setPitch(null); }
          return;
        }
        // Median of the last frames of the same note: steady, and a single bad frame cannot show.
        const last = recent[recent.length - 1];
        if (now - lastHeard > 300 || (last && Math.abs(12 * Math.log2(found.frequency / last)) > 0.7)) recent = [];
        lastHeard = now;
        recent = [...recent, found.frequency].slice(-5);
        if (recent.length < 2) return;
        setPitch({ frequency: [...recent].sort((x, y) => x - y)[Math.floor(recent.length / 2)], attack, time: now });
      }, FRAME_MS);
      setActive(true);
    } catch (failure) {
      if (session.current === current) stop();
      setError(micError(failure));
    }
  }, [minFrequency, maxFrequency, stop]);

  // Release the microphone when leaving the screen or hiding the tab.
  useEffect(() => {
    const onHide = () => { if (document.hidden) stop(); };
    document.addEventListener('visibilitychange', onHide);
    return () => { document.removeEventListener('visibilitychange', onHide); stop(); };
  }, [stop]);

  return { active, error, pitch, start, stop };
}
