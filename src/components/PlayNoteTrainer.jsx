import { useRef, useState } from 'react';
import ActionBar from './ActionBar';
import BottomSheet from './BottomSheet';
import PitchMeter from './PitchMeter';
import TrumpetPiano from './TrumpetPiano';
import { valveNotation } from './trumpetShared';
import {
  formatSlides, formatTrumpetNote, getBestTrumpetConfiguration, getReachableTrumpetTargets,
} from '../utils/trumpetTheory';

// Concert ranges the prompts are drawn from (the pedal is left out).
const RANGES = [
  { id: 'low', label: 'Low to middle', low: 52, high: 65 },
  { id: 'staff', label: 'Staff', low: 58, high: 72 },
  { id: 'full', label: 'Full range', low: 52, high: 82 },
];
const HOLD_MS = 350; // how long the note must sound to count
const TOLERANCE = 40; // cents

function nextTarget(rangeId, previous) {
  const { low, high } = RANGES.find((range) => range.id === rangeId);
  const notes = getReachableTrumpetTargets().filter((midi) => midi >= low && midi <= high && midi !== previous);
  return notes[Math.floor(Math.random() * notes.length)];
}

// The app names a note, the player plays it into the microphone.
export default function PlayNoteTrainer() {
  const [range, setRange] = useState('staff');
  const [target, setTarget] = useState(() => nextTarget('staff', null));
  const [bbNotation, setBbNotation] = useState(true);
  const [showWrong, setShowWrong] = useState(true);
  const [autoNext, setAutoNext] = useState(true);
  const [showFingering, setShowFingering] = useState(false);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [heard, setHeard] = useState(null);
  const [solved, setSolved] = useState(null); // cents when the note was reached
  const progress = useRef({ since: null, solvedAt: null });

  const offset = bbNotation ? 2 : 0;
  const fingering = getBestTrumpetConfiguration(target).configuration;

  const ask = (nextRange = range) => {
    setTarget(nextTarget(nextRange, target));
    setSolved(null);
    setHeard(null);
    setShowFingering(false);
    progress.current = { since: null, solvedAt: null };
  };

  const onPitch = ({ nearest, exact, cents, time }) => {
    const state = progress.current;
    setHeard({ nearest, exact, cents });
    if (state.solvedAt !== null) {
      if (autoNext && time - state.solvedAt > 900) ask();
      return;
    }
    if (nearest !== target || Math.abs(cents) > TOLERANCE) { state.since = null; return; }
    state.since ??= time;
    if (time - state.since >= HOLD_MS) {
      state.solvedAt = time;
      setSolved(cents);
      // Also move on when the player stops sooner than the next reading.
      if (autoNext) {
        const solvedState = state;
        setTimeout(() => { if (progress.current === solvedState) ask(); }, 1500);
      }
    }
  };

  const correct = heard !== null && heard.nearest === target;
  const dotVisible = heard !== null && (showWrong || correct);
  let message = 'Play this note';
  if (solved !== null) message = `Correct (${solved >= 0 ? '+' : ''}${solved.toFixed(0)} cents)`;
  else if (heard && showWrong && !correct) {
    message = `${formatTrumpetNote(heard.nearest + offset)} is too ${heard.nearest > target ? 'high' : 'low'}`;
  } else if (correct) message = 'Hold it';

  return (
    <div className="space-y-4">
      <PitchMeter formatNote={formatTrumpetNote} noteOffset={offset} targetMidi={target}
        onlyTarget={!showWrong} onPitch={onPitch} />
      <section className="glass p-5 text-center">
        <p className="text-5xl font-bold text-white">{formatTrumpetNote(target + offset)}</p>
        <p className={`mb-4 mt-2 text-base font-semibold ${solved !== null ? 'text-emerald-300'
          : heard && showWrong && !correct ? 'text-red-300' : 'text-slate-300'}`} aria-live="polite">{message}</p>
        <TrumpetPiano targetMidi={target} producedMidi={(heard?.exact ?? target) + offset}
          showProducedNote={dotVisible} bbNotation={bbNotation} result={{ quality: correct ? 'optimal' : 'wrong' }} />
        {showFingering ? (
          <p className="text-lg font-semibold text-cyan-200">
            {`P${fingering.partial}  ${valveNotation(fingering.valves)}`}
            <span className="ml-3 text-sm text-amber-200">Slides: {formatSlides(fingering)}</span>
          </p>
        ) : (
          <button type="button" onClick={() => setShowFingering(true)} className="glass-btn px-4 py-2 text-sm text-slate-100">
            Show fingering
          </button>
        )}
      </section>

      <ActionBar onControls={() => setControlsOpen(true)} onNew={() => ask()} newLabel="Next note" />
      <BottomSheet open={controlsOpen} onClose={() => setControlsOpen(false)} title="Controls">
        <div className="flex flex-col gap-3">
          <button type="button" onClick={() => setShowWrong((value) => !value)}
            className="glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100">
            Feedback: {showWrong ? 'show wrong notes' : 'only when correct'}
          </button>
          <button type="button" onClick={() => setAutoNext((value) => !value)}
            className="glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100">
            Next note: {autoNext ? 'automatic' : 'manual'}
          </button>
          <button type="button" onClick={() => setBbNotation((value) => !value)}
            className="glass-btn px-4 py-3 text-left text-sm font-semibold text-slate-100">
            Pitch: {bbNotation ? 'Bb trumpet' : 'concert'}
          </button>
          <div className="grid grid-cols-3 gap-2">
            {RANGES.map((item) => (
              <button key={item.id} type="button" aria-pressed={range === item.id}
                onClick={() => { setRange(item.id); ask(item.id); }}
                className="glass-btn px-2 py-3 text-sm font-semibold text-slate-100">{item.label}</button>
            ))}
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
