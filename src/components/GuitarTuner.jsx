import { useState } from 'react';
import { CentsBar, centsLabel, centsTextClass } from './PitchMeter';
import { frequencyToMidi, usePitch } from '../utils/pitchDetection';
import { noteToMidi } from '../utils/musicTheory';

// Open strings, low to high (string 6 to string 1).
const TUNINGS = {
  Standard: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
  'Drop D': ['D2', 'A2', 'D3', 'G3', 'B3', 'E4'],
  'Half step down': ['Eb2', 'Ab2', 'Db3', 'Gb3', 'Bb3', 'Eb4'],
  'Whole step down': ['D2', 'G2', 'C3', 'F3', 'A3', 'D4'],
  DADGAD: ['D2', 'A2', 'D3', 'G3', 'A3', 'D4'],
  'Open G': ['D2', 'G2', 'D3', 'G3', 'B3', 'D4'],
  'Open D': ['D2', 'A2', 'D3', 'F#3', 'A3', 'D4'],
};

export default function GuitarTuner() {
  const [tuning, setTuning] = useState('Standard');
  const [locked, setLocked] = useState(null); // string index, or null to detect the string
  const [a4, setA4] = useState(440);
  const { active, error, pitch, start, stop } = usePitch({ minFrequency: 55, maxFrequency: 700 });
  const strings = TUNINGS[tuning];
  const midi = pitch ? frequencyToMidi(pitch.frequency, a4) : null;

  let index = locked;
  if (index === null && midi !== null) {
    index = strings.reduce((best, note, i) => (
      Math.abs(noteToMidi(note) - midi) < Math.abs(noteToMidi(strings[best]) - midi) ? i : best
    ), 0);
  }
  const cents = midi === null ? null : (midi - noteToMidi(strings[index])) * 100;
  const advice = cents === null ? (active ? 'Play one string' : 'Turn on the microphone to start')
    : Math.abs(cents) <= 5 ? 'In tune' : cents < 0 ? 'Too low: tighten the string' : 'Too high: loosen the string';

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <section className="glass p-6 text-center">
        <p className="text-7xl font-bold text-white">{index === null ? '–' : strings[index].replace(/\d/, '')}</p>
        <p className="mt-1 text-sm text-slate-400">
          {index === null ? 'No string detected' : `String ${6 - index}`}{pitch ? ` · ${pitch.frequency.toFixed(1)} Hz` : ''}
        </p>
        <div className="mt-6"><CentsBar cents={cents} className="h-4" /></div>
        <div className="mt-1 flex justify-between text-xs text-slate-500"><span>-50¢</span><span>0</span><span>+50¢</span></div>
        <p className={`mt-4 text-lg font-semibold ${cents === null ? 'text-slate-300' : centsTextClass(cents)}`}>{advice}</p>
        {cents !== null && Math.abs(cents) > 5 && (
          <p className="text-sm text-slate-400">
            {Math.abs(cents) > 100 ? `${(cents / 100).toFixed(1)} semitones` : centsLabel(cents)}
          </p>
        )}
        <button type="button" onClick={active ? stop : start} className="btn-accent mt-5 px-6 py-3 text-sm">
          {active ? 'Turn off microphone' : 'Turn on microphone'}
        </button>
        {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
        <p className="mt-3 text-xs text-slate-500">Sound is analysed on your device and is not recorded.</p>
      </section>

      <section className="glass space-y-4 p-4">
        <div className="grid grid-cols-6 gap-2">
          {strings.map((note, i) => (
            <button key={`${tuning}-${i}`} type="button" aria-pressed={locked === i}
              aria-label={`Lock string ${6 - i}, ${note}`}
              onClick={() => setLocked((current) => (current === i ? null : i))}
              className={`glass-btn px-1 py-3 text-center text-sm font-semibold ${index === i && locked === null ? 'text-emerald-300' : 'text-slate-100'}`}>
              {note}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400">
          {locked === null ? 'The string is detected automatically. Tap one to lock it.' : 'Locked. Tap it again for automatic detection.'}
        </p>
        <div className="flex flex-wrap gap-3">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            Tuning
            <select value={tuning} onChange={(event) => { setTuning(event.target.value); setLocked(null); }} className="field px-3 py-2 text-sm">
              {Object.keys(TUNINGS).map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-300">
            A4
            <select value={a4} onChange={(event) => setA4(Number(event.target.value))} className="field px-3 py-2 text-sm">
              {[432, 438, 440, 441, 442, 443, 444].map((value) => <option key={value} value={value}>{value} Hz</option>)}
            </select>
          </label>
        </div>
      </section>
    </div>
  );
}
