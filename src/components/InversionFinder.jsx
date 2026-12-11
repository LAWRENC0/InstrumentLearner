import { useState } from 'react';
import Fretboard from './Fretboard';
import ActionBar from './ActionBar';
import { MiniSwitch } from './Settings';
import { nameCandidates } from '../utils/chordBuilder';
import { guitarShapesForPcs } from '../utils/voicings';
import { NOTE_NAMES, getNoteAtStringFret, noteToMidi } from '../utils/musicTheory';

// Strings as the fretboard draws them, top to bottom: 0 = high e … 5 = low E.
const STRING_LABELS = ['e', 'B', 'G', 'D', 'A', 'E'];
const MAX_FRET = 15;
const EMPTY = { frets: [null, null, null, null, null, null], strings: [], rootHint: null };

// How chords stack from the root: 3rd, then 5th, then 7th/6th, then 9th. Used to order inversions.
const STACK_RANK = { 0: 0, 3: 1, 4: 1, 5: 1.5, 6: 2, 7: 2, 8: 2, 9: 3, 10: 3, 11: 3, 1: 4, 2: 4 };

const usedStrings = (frets) => frets.flatMap((fret, string) => (fret === null ? [] : [string]));

// The drawn notes, lowest string last (so the last position is the bass).
function positionsOf(frets) {
  return usedStrings(frets).map((string) => ({ string, fret: frets[string], note: getNoteAtStringFret(string, frets[string]) }));
}

// Picks the shape closest to the current one: smallest total fret movement, then the generator's own order.
function nearestShape(shapes, frets) {
  const fretted = frets.filter((fret) => fret !== null);
  const centre = fretted.length ? fretted.reduce((sum, fret) => sum + fret, 0) / fretted.length : 0;
  let best = null;
  let bestScore = Infinity;
  for (const shape of shapes) {
    const score = shape.reduce((sum, { string, fret }) => sum + Math.abs(fret - (frets[string] ?? centre)), 0);
    if (score < bestScore) { best = shape; bestScore = score; }
  }
  return best;
}

// Draw a cluster of notes (one per string); the finder names it and moves it through its inversions
// on a chosen set of strings.
export default function InversionFinder() {
  const [history, setHistory] = useState([EMPTY]);
  const [openStrings, setOpenStrings] = useState(true);
  const [message, setMessage] = useState(null);
  const [skipped, setSkipped] = useState(0); // inversions skipped because they had no shape
  const current = history[history.length - 1];
  const { frets, strings, rootHint } = current;

  const positions = positionsOf(frets);
  const bass = positions.length ? noteToMidi(positions[positions.length - 1].note) % 12 : null;
  // Unique pitch classes, in drawn order from the bass up.
  const pcs = [...new Set([...positions].reverse().map(({ note }) => noteToMidi(note) % 12))];
  const candidates = pcs.length >= 2 ? nameCandidates(pcs, bass, rootHint ?? bass) : [];
  const named = candidates[0] ?? null;
  // Tones in inversion order: chord stacking from the root, or by pitch when the cluster has no name.
  const order = named
    ? [...pcs].sort((a, b) => STACK_RANK[(a - named.root + 12) % 12] - STACK_RANK[(b - named.root + 12) % 12])
    : [...pcs].sort((a, b) => (a - bass + 12) % 12 - (b - bass + 12) % 12);
  const bassIndex = bass === null ? -1 : order.indexOf(bass);

  const commit = (next) => {
    setHistory((list) => [...list, next]);
    setMessage(null);
    setSkipped(0);
  };

  const draw = (string, fret) => {
    const nextFrets = [...frets];
    nextFrets[string] = frets[string] === fret ? null : fret;
    commit({ frets: nextFrets, strings: usedStrings(nextFrets), rootHint: null });
  };

  // Finds a shape with the given bass on the given strings, nearest to what is drawn now.
  const shapeFor = (bassPc, onStrings) => {
    const set = new Set(pcs);
    const shapes = guitarShapesForPcs(set, set, bassPc, 500, { strings: onStrings, open: openStrings, maxFret: MAX_FRET });
    return nearestShape(shapes, frets);
  };

  const place = (shape, onStrings) => {
    const nextFrets = [null, null, null, null, null, null];
    for (const { string, fret } of shape) nextFrets[string] = fret;
    commit({ frets: nextFrets, strings: onStrings, rootHint: named ? named.root : rootHint });
  };

  const nextInversion = () => {
    if (order.length < 2) return;
    const step = skipped + 1;
    const target = order[(bassIndex + step) % order.length];
    const shape = shapeFor(target, strings);
    if (shape) { place(shape, strings); return; }
    setSkipped(step);
    setMessage(`No shape with ${NOTE_NAMES[target]} in the bass on these strings. Press again for the next inversion.`);
  };

  const toggleString = (string) => {
    const nextStrings = strings.includes(string)
      ? strings.filter((item) => item !== string)
      : [...strings, string].sort((a, b) => a - b);
    if (nextStrings.length < pcs.length) return;
    const shape = shapeFor(bass, nextStrings);
    if (shape) { place(shape, nextStrings); return; }
    setMessage('No shape for this inversion on these strings.');
  };

  const changeOpen = (value) => {
    setOpenStrings(value);
    setMessage(null);
    setSkipped(0);
  };

  const undo = () => {
    setHistory((list) => (list.length > 1 ? list.slice(0, -1) : list));
    setMessage(null);
    setSkipped(0);
  };

  const hasCluster = pcs.length >= 2;
  const title = !positions.length ? 'Draw some notes'
    : !hasCluster ? NOTE_NAMES[bass]
    : named ? named.name : 'Unnamed cluster';

  return (
    <div className="space-y-3">
      <section className="glass flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5">
        <div className="min-w-[14rem] flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-2xl font-bold leading-tight text-white">{title}</span>
            {candidates.length > 1 && (
              <span className="text-xs text-slate-300">(also: {candidates.slice(1).map((item) => item.name).join(', ')})</span>
            )}
          </p>
          <p className="text-xs text-slate-400">
            {positions.length
              ? `notes: ${order.map((pc) => NOTE_NAMES[pc]).join(' ')}`
              : 'One note per string. Tap a note again to remove it.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={nextInversion} disabled={!hasCluster}
            className="btn-accent px-3 py-2 text-xs disabled:opacity-40">
            Next inversion{hasCluster && ` (${bassIndex + 1}/${order.length})`}
          </button>
          <MiniSwitch label="Open strings" checked={openStrings} onChange={changeOpen} />
          <button type="button" onClick={undo} disabled={history.length === 1}
            className="glass-btn px-3 py-2 text-xs font-semibold text-slate-100 disabled:opacity-40">
            Undo
          </button>
        </div>
      </section>

      <section className="glass space-y-3 p-4">
        <div className="overflow-x-auto overscroll-x-contain">
          <Fretboard
            rootPosition={null} selectedNotes={positions} answerState="idle" onToggle={draw} revealNames
            boxPositions={[]} validPositions={[]} highlightedPosition={null} requiredString="any"
            requiredStrings={[]} scalePitchClasses={[]} displayScaleDegrees={false} scaleType="major"
          />
        </div>
        {message && <p className="text-sm text-amber-200/90" role="status">{message}</p>}
      </section>

      {hasCluster && (
        <section className="glass flex flex-wrap items-center justify-center gap-2 px-4 py-3">
          <span className="text-xs font-semibold text-slate-400">Strings</span>
          {STRING_LABELS.map((label, string) => {
            const on = strings.includes(string);
            const locked = on && strings.length <= pcs.length;
            return (
              <button key={label + string} type="button" aria-pressed={on} disabled={locked}
                title={locked ? 'Every note needs its own string' : undefined}
                onClick={() => toggleString(string)}
                className="glass-btn h-9 w-9 text-sm font-semibold text-slate-100 disabled:opacity-60">
                {label}
              </button>
            );
          })}
        </section>
      )}

      <ActionBar onNew={() => commit(EMPTY)} newLabel="Clear" />
    </div>
  );
}
