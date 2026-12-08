// Sample playback and a steady clock for the drum pattern player and the metronome.
// Samples are in public/samples/drums (CC0 libraries; see that folder's README).
const BASE = `${import.meta.env.BASE_URL}samples/drums/`;

// What each voice is called, in the order rows are shown.
export const VOICE_NAMES = {
  st: 'Sticking',
  c: 'Crash', ch: 'China', spl: 'Splash', r: 'Ride', b: 'Ride bell', br: 'Ride (brush)',
  h: 'Hi-hat', hq: 'Hat 3/4 closed', hh: 'Hat half open', o: 'Hat open', p: 'Hat pedal', sp: 'Hat foot splash', eh: 'Electronic hat',
  t1: 'High tom', t2: 'Mid tom', t3: 'Floor tom',
  bs: 'Brush sweep', bt: 'Brush tap', bf: 'Brush flutter',
  s: 'Snare', rs: 'Rimshot', x: 'Cross-stick', so: 'Snare, wires off', es: 'Electronic snare', cp: 'Clap',
  cl: 'Claves', cb: 'Cowbell', ah: 'Agogô high', al: 'Agogô low', wh: 'Woodblock high', wl: 'Woodblock low',
  tri: 'Triangle', trm: 'Triangle muted', sh: 'Shaker', ta: 'Tambourine', ca: 'Cabasa', gu: 'Güiro long', gus: 'Güiro short',
  com: 'Conga heel, slap', coh: 'Conga open', col: 'Tumba', bh1: 'Bongo high', bl1: 'Bongo low', tih: 'Timbale high', til: 'Timbale low',
  cjs: 'Cajón slap', cjk: 'Cajón bass', dj: 'Djembe', mk: 'Surdo',
  k: 'Kick', kf: 'Kick feathered', e8: '808 kick',
};
export const VOICE_ORDER = Object.keys(VOICE_NAMES);

const BALANCE = {
  h: 0.5, hq: 0.5, hh: 0.5, o: 0.45, p: 0.5, sp: 0.5, r: 0.5, b: 0.55, br: 0.6, c: 0.6, ch: 0.5, kf: 0.6,
  bs: 0.6, bt: 0.8, bf: 0.5, sh: 0.4, eh: 0.4, tri: 0.35, trm: 0.35, gu: 0.4, gus: 0.4, cl: 0.6, cb: 0.45, wh: 0.5,
};
const LEVELS = { o: 0.28, x: 0.65, X: 1, F: 0.9, D: 0.9, Z: 0.7 };
const OPEN_HATS = new Set(['o', 'hh', 'sp']);
const HATS = new Set(['h', 'hq', 'p', 'o', 'hh', 'sp']);

let context = null;
let master = null;
const loading = new Map(); // file -> Promise
const ready = new Map(); // file -> AudioBuffer
let ringingHat = null;

export function getAudioContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    context = new AudioCtor();
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -8;
    limiter.ratio.value = 8;
    master = context.createGain();
    master.gain.value = 0.9;
    master.connect(limiter);
    limiter.connect(context.destination);
  }
  return context;
}

const fileOf = (voice) => (voice === 't2' ? 't1' : voice); // the mid tom is the high tom, lower

function loadFile(file) {
  if (!loading.has(file)) {
    const promise = fetch(`${BASE}${file}.flac`)
      .then((response) => {
        if (!response.ok) throw new Error(`Missing sample ${file}`);
        return response.arrayBuffer();
      })
      .then((data) => getAudioContext().decodeAudioData(data))
      .then((buffer) => ready.set(file, buffer));
    promise.catch(() => loading.delete(file)); // allow another try
    loading.set(file, promise);
  }
  return loading.get(file);
}

// Everything a pattern needs, including the soft snare used for ghost and grace notes.
export function loadPattern(pattern) {
  const files = Object.keys(pattern.rows).filter((voice) => voice !== 'st').map(fileOf);
  if (files.includes('s')) files.push('g', 'z');
  return Promise.all(files.map(loadFile));
}

function sound(voice, time, gain) {
  const buffer = ready.get(fileOf(voice));
  if (!buffer) return;
  const source = context.createBufferSource();
  source.buffer = buffer;
  if (voice === 't2') source.playbackRate.value = 0.82;
  const level = context.createGain();
  level.gain.value = gain * (BALANCE[voice] ?? 1);
  source.connect(level);
  level.connect(master);
  source.start(time);
  if (HATS.has(voice)) {
    // A new hi-hat sound stops the ringing of an open one.
    ringingHat?.gain.setTargetAtTime(0, time, 0.012);
    ringingHat = OPEN_HATS.has(voice) ? level : null;
  }
}

// Plays one grid character of a voice at an audio time.
export function playHit(voice, mark, time) {
  if (mark === '-') return;
  if (voice === 's') {
    if (mark === 'o') { sound('g', time, 0.24); return; }
    if (mark === 'Z') { sound('z', time, 0.7); return; }
    if (mark === 'F') sound('g', time - 0.028, 0.26);
    if (mark === 'D') { sound('g', time - 0.075, 0.22); sound('g', time - 0.04, 0.25); }
  }
  sound(voice, time, LEVELS[mark]);
}

// Metronome click: 'accent', 'beat' or 'sub'.
export function playClick(kind, time) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = 'square';
  oscillator.frequency.value = { accent: 1900, beat: 1300, sub: 950 }[kind];
  envelope.gain.setValueAtTime({ accent: 0.34, beat: 0.24, sub: 0.1 }[kind], time);
  envelope.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
  oscillator.connect(envelope);
  envelope.connect(master);
  oscillator.start(time);
  oscillator.stop(time + 0.05);
}

// A soft tone for melody playback: a sine with a few weaker harmonics, which is easier to hear than a pure sine.
let toneWave = null;
export function playTone(midi, time, seconds) {
  toneWave ??= context.createPeriodicWave(new Float32Array(5), new Float32Array([0, 1, 0.45, 0.25, 0.12]));
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.setPeriodicWave(toneWave);
  oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  const end = time + Math.max(0.06, seconds);
  envelope.gain.setValueAtTime(0, time);
  envelope.gain.linearRampToValueAtTime(0.3, time + 0.015);
  envelope.gain.setTargetAtTime(0.22, time + 0.015, 0.08);
  envelope.gain.setTargetAtTime(0, end - 0.03, 0.015);
  oscillator.connect(envelope);
  envelope.connect(master);
  oscillator.start(time);
  oscillator.stop(end + 0.1);
}

let stopCurrent = null;

// Calls play(step, time) a little ahead of time on the audio clock, which keeps the beat steady.
// play returns the step's length in seconds; onStep(step) fires when the step is heard.
// Only one loop runs at a time: starting one stops the other. onStop is called whenever it ends.
export function startLoop({ play, onStep, onStop }) {
  stopCurrent?.();
  const audio = getAudioContext();
  audio.resume();
  let step = 0;
  let next = audio.currentTime + 0.15;
  let waiting = [];
  let frame = 0;
  const schedule = () => {
    // Background tabs wake up only about once a second, so look further ahead there.
    const ahead = document.hidden ? 1.6 : 0.14;
    if (next < audio.currentTime) next = audio.currentTime + 0.05;
    while (next < audio.currentTime + ahead) {
      const length = play(step, next);
      waiting.push({ step, time: next });
      next += length;
      step += 1;
    }
  };
  const show = () => {
    let due = null;
    while (waiting.length && waiting[0].time <= audio.currentTime) due = waiting.shift();
    if (due) onStep?.(due.step);
    frame = requestAnimationFrame(show);
  };
  const timer = setInterval(schedule, 25);
  schedule();
  frame = requestAnimationFrame(show);
  const stop = () => {
    clearInterval(timer);
    cancelAnimationFrame(frame);
    waiting = [];
    if (stopCurrent === stop) stopCurrent = null;
    onStop?.();
  };
  stopCurrent = stop;
  return stop;
}

// Length of a step. swing = percent of each pair of steps given to the first one (50 = straight).
export function stepSeconds(step, bpm, sub, swing = 50) {
  const even = 60 / bpm / sub;
  if (swing === 50 || sub % 2) return even;
  return even * 2 * (step % 2 === 0 ? swing / 100 : 1 - swing / 100);
}
