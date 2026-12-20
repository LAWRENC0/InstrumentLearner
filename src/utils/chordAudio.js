// Plays notes and chords for the trainers. One audio context is shared by every screen.
let context = null;

// Harmonic stack so the sound carries on small speakers and phones.
const PARTIALS = [[1, 1], [2, 0.45], [3, 0.25], [4, 0.12]];

// Each group is an array of MIDI notes that sound together; groups follow one another every `spacing` seconds.
export function playGroups(groups, spacing = 0.8) {
  if (typeof window === 'undefined') return;
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return;
  context ??= new AudioCtor();
  context.resume();
  groups.forEach((group, index) => {
    if (!group.length) return;
    const start = context.currentTime + index * spacing;
    const peak = 0.16 / Math.sqrt(group.length);
    group.forEach((midi) => {
      const frequency = 440 * 2 ** ((midi - 69) / 12);
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(0.0001, start);
      envelope.gain.exponentialRampToValueAtTime(peak, start + 0.02);
      envelope.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);
      envelope.connect(context.destination);
      PARTIALS.forEach(([multiple, amount]) => {
        const oscillator = context.createOscillator();
        const partialGain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency * multiple;
        partialGain.gain.value = amount;
        oscillator.connect(partialGain);
        partialGain.connect(envelope);
        oscillator.start(start);
        oscillator.stop(start + 1.15);
      });
    });
  });
}

export const playChord = (midis) => playGroups([midis]);
