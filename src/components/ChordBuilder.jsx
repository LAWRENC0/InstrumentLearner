import { useState } from 'react';
import Fretboard from './Fretboard';
import { PianoKeyboard } from './PianoTrainer';
import ActionBar from './ActionBar';
import { MiniSwitch } from './Settings';
import {
  COLOURS, MOVES, SEVENTHS, describeState, inversionLabel, nextInversion, stateTones,
} from '../utils/chordBuilder';
import { guitarShapesForPcs, pianoMidisForPcs } from '../utils/voicings';
import { NOTE_NAMES } from '../utils/musicTheory';

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const ACCIDENTALS = [{ id: -1, label: '♭', suffix: 'b' }, { id: 0, label: '♮', suffix: '' }, { id: 1, label: '♯', suffix: '#' }];
const noop = () => {};

// Spells a root from a letter and an accidental, e.g. ('D', -1) -> root 1, name 'Db'.
function spell(letter, accidental) {
  const suffix = ACCIDENTALS.find((item) => item.id === accidental).suffix;
  return { root: (LETTER_PC[letter] + accidental + 12) % 12, rootName: `${letter}${suffix}` };
}

function accidentalOf(name) {
  if (name.endsWith('#')) return 1;
  if (name.endsWith('b')) return -1;
  return 0;
}

const INITIAL = {
  root: 0, rootName: 'C', colour: 'major', seventh: 'none', ninth: false, fifth: true,
  bass: null, bassName: null,
};

function Chip({ active, onClick, children, disabled = false, title }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} disabled={disabled} title={title}
      className="glass-btn px-3 py-2.5 text-sm font-semibold text-slate-100 disabled:opacity-40">
      {children}
    </button>
  );
}

function Group({ title, children }) {
  return (
    <div className="space-y-2">
      {title && <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">{title}</p>}
      {children}
    </div>
  );
}

// Small button that opens one option picker; it shows the current choice.
function PickerButton({ label, value, open, onClick }) {
  return (
    <button type="button" onClick={onClick} aria-expanded={open} aria-pressed={open}
      className="glass-btn flex items-center gap-1.5 px-3 py-2 text-left text-xs font-semibold text-slate-100">
      <span className="text-slate-400">{label}</span>
      {value && <span className="text-white">{value}</span>}
      <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} fill="none"
        stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

// Builds a chord from picked options, names it, shows its shape, and offers inversions and moves.
// Every value is chosen from a control, so nothing has to be typed or parsed.
export default function ChordBuilder({ instrument }) {
  const [history, setHistory] = useState([INITIAL]);
  const [shapeIndex, setShapeIndex] = useState(0);
  const [picker, setPicker] = useState(null); // the option picker that is open, if any
  const [openStrings, setOpenStrings] = useState(true);
  const state = history[history.length - 1];
  const described = describeState(state);
  const pcs = stateTones(state);
  const bassPc = state.bass ?? state.root;
  const allowed = new Set(pcs);
  allowed.add(bassPc);
  // Every note of the chord must sound in a shape, and so must the bass.
  const required = new Set(allowed);
  const shapes = instrument === 'guitar' ? guitarShapesForPcs(allowed, required, bassPc, 500, { open: openStrings }) : [];
  const shape = shapes.length ? shapes[shapeIndex % shapes.length] : [];

  const push = (patch) => {
    setHistory((current) => [...current, { ...current[current.length - 1], ...patch }]);
    setShapeIndex(0);
  };
  const pushState = (next) => {
    setHistory((current) => [...current, next]);
    setShapeIndex(0);
  };
  const undo = () => {
    setHistory((current) => (current.length > 1 ? current.slice(0, -1) : current));
    setShapeIndex(0);
  };

  const letter = state.rootName[0];
  const accidental = accidentalOf(state.rootName);
  const setRoot = (nextLetter, nextAccidental) => {
    const { root, rootName } = spell(nextLetter, nextAccidental);
    push({ root, rootName, bass: null, bassName: null });
  };
  const setBass = (nextLetter, nextAccidental) => {
    const { root, rootName } = spell(nextLetter, nextAccidental);
    push({ bass: root, bassName: rootName });
  };
  const clearBass = () => push({ bass: null, bassName: null });

  const pianoShape = instrument === 'piano' ? pianoMidisForPcs([...pcs, bassPc], bassPc) : [];
  const shapeMissing = instrument === 'guitar' && shapes.length === 0;
  const bassLetter = state.bass === null ? null : NOTE_NAMES[state.bass][0];
  const bassAccidental = state.bass === null ? 0 : accidentalOf(NOTE_NAMES[state.bass]);

  // Which inversion is shown: 1 = root position; a slash bass outside the chord shows as '–'.
  const bassIndex = state.bass === null ? 0 : pcs.indexOf(state.bass);
  const inversionNumber = bassIndex >= 0 ? bassIndex + 1 : '–';
  const toggle = (id) => setPicker((current) => (current === id ? null : id));
  const pickers = [
    { id: 'root', label: 'Root', value: state.rootName },
    { id: 'colour', label: 'Colour', value: COLOURS.find((item) => item.id === state.colour)?.label },
    { id: 'seventh', label: 'Seventh', value: SEVENTHS.find((item) => item.id === state.seventh)?.label },
    { id: 'extensions', label: 'Extensions', value: [state.ninth ? '9' : null, state.fifth ? null : 'no 5'].filter(Boolean).join(', ') || 'none' },
    { id: 'bass', label: 'Bass', value: state.bass === null ? 'root' : state.bassName },
    { id: 'move', label: 'Move to…', value: null },
  ];

  return (
    <div className="space-y-3">
      {/* Compact bar above the fretboard: the chord and its actions stay in view together. */}
      <section className="glass flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5">
        <div className="min-w-[14rem] flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-2xl font-bold leading-tight text-white">{described.primary}</span>
            {described.alternatives.length > 0 && (
              <span className="text-xs text-slate-300">(also: {described.alternatives.join(', ')})</span>
            )}
          </p>
          <p className="text-xs text-slate-400">
            {state.bass === null || state.bass === state.root ? 'Root position' : inversionLabel(state)}
            {' · '}
            notes: {pcs.map((pc) => NOTE_NAMES[pc]).join(' ')}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => pushState(nextInversion(state))}
            className="btn-accent px-3 py-2 text-xs">
            Next inversion ({inversionNumber}/{pcs.length})
          </button>
          {instrument === 'guitar' && shapes.length > 1 && (
            <button type="button" onClick={() => setShapeIndex((value) => value + 1)}
              className="glass-btn px-3 py-2 text-xs font-semibold text-slate-100">
              Next shape ({(shapeIndex % shapes.length) + 1}/{shapes.length})
            </button>
          )}
          {instrument === 'guitar' && (
            <MiniSwitch label="Open strings" checked={openStrings} onChange={(value) => { setOpenStrings(value); setShapeIndex(0); }} />
          )}
          <button type="button" onClick={undo} disabled={history.length === 1}
            className="glass-btn px-3 py-2 text-xs font-semibold text-slate-100 disabled:opacity-40">
            Undo
          </button>
        </div>
      </section>

      <section className="glass p-4">
        {instrument === 'guitar' ? (
          shapeMissing ? (
            <p className="text-sm text-slate-400">No guitar shape for these notes within the neck. Try another inversion or colour.</p>
          ) : (
            <div className="overflow-x-auto overscroll-x-contain">
              <Fretboard
                rootPosition={null} selectedNotes={shape} answerState="idle" onToggle={noop} revealNames
                boxPositions={[]} validPositions={[]} highlightedPosition={null} requiredString="any"
                requiredStrings={[]} scalePitchClasses={[]} displayScaleDegrees={false} scaleType="major"
              />
            </div>
          )
        ) : (
          <PianoKeyboard
            highlightedKeys={new Set(pianoShape.map(String))} selectedKeys={new Set(pianoShape.map(String))}
            missedKeys={new Set()} answerState="idle" onToggle={noop} revealNames focusMidi={null}
            resetKey={history.length}
          />
        )}
      </section>

      <section className="glass space-y-4 p-4">
        <div className="flex flex-wrap justify-center gap-2">
          {pickers.map((item) => (
            <PickerButton key={item.id} label={item.label} value={item.value} open={picker === item.id} onClick={() => toggle(item.id)} />
          ))}
        </div>

        {picker === 'root' && (
          <Group>
            <div className="grid grid-cols-7 gap-1">
              {LETTERS.map((item) => (
                <Chip key={item} active={letter === item} onClick={() => setRoot(item, accidental)}>{item}</Chip>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-1">
              {ACCIDENTALS.map((item) => (
                <Chip key={item.id} active={accidental === item.id} onClick={() => setRoot(letter, item.id)}>{item.label}</Chip>
              ))}
            </div>
          </Group>
        )}

        {picker === 'colour' && (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {COLOURS.map((item) => (
              <Chip key={item.id} active={state.colour === item.id} onClick={() => push({ colour: item.id })}>{item.label}</Chip>
            ))}
          </div>
        )}

        {picker === 'seventh' && (
          <div className="grid grid-cols-4 gap-2">
            {SEVENTHS.map((item) => (
              <Chip key={item.id} active={state.seventh === item.id} onClick={() => push({ seventh: item.id })}>{item.label}</Chip>
            ))}
          </div>
        )}

        {picker === 'extensions' && (
          <div className="grid grid-cols-2 gap-2">
            <Chip active={state.ninth} onClick={() => push({ ninth: !state.ninth })}>9th: {state.ninth ? 'on' : 'off'}</Chip>
            <Chip active={state.fifth} onClick={() => push({ fifth: !state.fifth })}>5th: {state.fifth ? 'on' : 'off'}</Chip>
          </div>
        )}

        {picker === 'bass' && (
          <Group title="Bass (slash chord)">
            <div className="grid grid-cols-8 gap-1">
              <Chip active={state.bass === null} onClick={clearBass}>Root</Chip>
              {LETTERS.map((item) => (
                <Chip key={item} active={bassLetter === item} onClick={() => setBass(item, bassAccidental)}>{item}</Chip>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-1">
              {ACCIDENTALS.map((item) => (
                <Chip key={item.id} active={state.bass !== null && bassAccidental === item.id}
                  disabled={state.bass === null}
                  onClick={() => setBass(bassLetter, item.id)}>{item.label}</Chip>
              ))}
            </div>
          </Group>
        )}

        {picker === 'move' && (
          <div className="grid gap-2 sm:grid-cols-2">
            {MOVES.map((move) => (
              <button key={move.id} type="button" disabled={!move.available(state)} title={move.hint}
                onClick={() => pushState(move.apply(state))}
                className="glass-btn px-4 py-3 text-left disabled:opacity-40">
                <span className="block text-sm font-semibold text-slate-100">{move.label}</span>
                <span className="mt-0.5 block text-xs leading-snug text-slate-400">{move.hint}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      <ActionBar onNew={() => setHistory([INITIAL])} newLabel="Start over" />
    </div>
  );
}
