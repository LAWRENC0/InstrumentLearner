import { useEffect, useRef } from 'react';
import { frequencyToMidi, usePitch } from '../utils/pitchDetection';

const IN_TUNE = 5;
const CLOSE = 15;
const tone = (cents) => (Math.abs(cents) <= IN_TUNE ? 'emerald' : Math.abs(cents) <= CLOSE ? 'amber' : 'red');
const TEXT = { emerald: 'text-emerald-300', amber: 'text-amber-300', red: 'text-red-300' };
const FILL = { emerald: 'bg-emerald-300', amber: 'bg-amber-300', red: 'bg-red-400' };

export function centsLabel(cents) {
  const rounded = Math.round(cents);
  if (Math.abs(cents) <= IN_TUNE) return 'in tune';
  return `${rounded > 0 ? '+' : ''}${rounded}¢ ${rounded > 0 ? 'sharp' : 'flat'}`;
}

export const centsTextClass = (cents) => TEXT[tone(cents)];

// Horizontal needle from -50 to +50 cents. cents = null shows an empty scale.
export function CentsBar({ cents, className = 'h-2' }) {
  const position = cents === null ? 50 : 50 + Math.max(-50, Math.min(50, cents));
  return (
    <div className={`relative w-full rounded-full bg-slate-950/60 ${className}`} aria-hidden="true">
      <span className="absolute inset-y-0 left-[45%] w-[10%] bg-emerald-300/20" />
      <span className="absolute inset-y-0 left-1/2 w-px bg-white/60" />
      {cents !== null && (
        <span className={`absolute -inset-y-1 w-1.5 -translate-x-1/2 rounded-full transition-[left] duration-100 ${FILL[tone(cents)]}`}
          style={{ left: `${position}%` }} />
      )}
    </div>
  );
}

// Small one-line pitch detector for any trainer.
// formatNote(midi) names the note; noteOffset shifts the name (2 for written Bb trumpet).
// targetMidi (concert, optional): the note the player should be on; it gets a tick when reached.
// onlyTarget: keep any other note hidden, so the meter does not give the answer away.
// onPitch({ nearest, cents, attack, time }): called for every new reading.
export default function PitchMeter({
  formatNote, noteOffset = 0, targetMidi = null, onlyTarget = false, onPitch, minFrequency = 112, maxFrequency = 1500,
}) {
  const { active, error, pitch, start, stop } = usePitch({ minFrequency, maxFrequency });
  const midi = pitch ? frequencyToMidi(pitch.frequency) : null;
  const nearest = midi === null ? null : Math.round(midi);
  const cents = midi === null ? null : (midi - nearest) * 100;
  const onTarget = nearest !== null && nearest === targetMidi;
  const hidden = onlyTarget && !onTarget;

  const onPitchRef = useRef(onPitch);
  useEffect(() => { onPitchRef.current = onPitch; });
  useEffect(() => {
    if (!pitch) return;
    const exact = frequencyToMidi(pitch.frequency);
    const note = Math.round(exact);
    onPitchRef.current?.({ nearest: note, exact, cents: (exact - note) * 100, attack: pitch.attack, time: pitch.time });
  }, [pitch]);
  return (
    <div className="glass mb-4 px-3 py-2">
      <div className="flex items-center gap-3">
        <button type="button" onClick={active ? stop : start} aria-pressed={active}
          className="glass-btn shrink-0 px-3 py-1.5 text-xs font-semibold text-slate-100">
          {active ? 'Mic on' : 'Mic off'}
        </button>
        {active && (
          <>
            <span className="w-12 shrink-0 text-center text-lg font-bold text-white">
              {nearest === null || hidden ? '–' : formatNote(nearest + noteOffset)}
            </span>
            <CentsBar cents={hidden ? null : cents} />
            <span className={`w-20 shrink-0 text-right text-xs font-semibold ${cents === null || hidden ? 'text-slate-400' : centsTextClass(cents)}`}>
              {cents === null || hidden ? 'listening' : centsLabel(cents)}{onTarget ? ' ✓' : ''}
            </span>
          </>
        )}
        {!active && <span className="text-xs text-slate-400">{error || 'Check your pitch while you play'}</span>}
      </div>
    </div>
  );
}
