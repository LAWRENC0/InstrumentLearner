import { Fragment, useState } from 'react';
import ActionBar from './ActionBar';
import BottomSheet from './BottomSheet';
import { PianoKeyboard } from './PianoTrainer';
import { MiniSwitch, Segmented, SettingsList, SettingToggle } from './Settings';
import { playChord, playGroups } from '../utils/chordAudio';
import { messageTone } from '../utils/answerColours';
import { createProgression, LEVELS } from '../utils/progressions';
import { NOTE_NAMES } from '../utils/musicTheory';

const LOW_MIDI = 48;
const HIGH_MIDI = 83;

// The key for a missing note that lies closest to the middle of what is being played.
function nearestKey(pc, midis) {
  const centre = midis.reduce((sum, midi) => sum + midi, 0) / midis.length;
  let best = null;
  for (let midi = LOW_MIDI; midi <= HIGH_MIDI; midi += 1) {
    if (midi % 12 === pc && (best === null || Math.abs(midi - centre) < Math.abs(best - centre))) best = midi;
  }
  return best;
}

// Play a progression chord by chord, reading Roman numerals in a key. Any octave and inversion counts;
// the chord just played stays softly lit, so the shortest way to the next one is visible.
export default function ProgressionTrainer() {
  const [level, setLevel] = useState('key');
  const [question, setQuestion] = useState(() => createProgression('key'));
  const [played, setPlayed] = useState([]); // the MIDI notes of each chord already played
  const [selected, setSelected] = useState([]);
  const [answerState, setAnswerState] = useState('idle');
  const [message, setMessage] = useState('');
  const [chordNames, setChordNames] = useState(false);
  const [revealNotes, setRevealNotes] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [controlsOpen, setControlsOpen] = useState(false);

  const { steps, tip } = question;
  const finished = played.length === steps.length;
  const step = steps[Math.min(played.length, steps.length - 1)];
  const previous = played.length ? played[played.length - 1] : [];

  const newQuestion = (nextLevel = level) => {
    setQuestion(createProgression(nextLevel));
    setPlayed([]);
    setSelected([]);
    setAnswerState('idle');
    setMessage('');
  };

  const toggleNote = (midi) => {
    if (finished) return;
    setSelected((current) => (current.includes(midi) ? current.filter((item) => item !== midi) : [...current, midi]));
    if (audioEnabled) playChord([midi]);
    setAnswerState('idle');
    setMessage('');
  };

  const submit = () => {
    if (finished) return;
    if (!selected.length) { setMessage('Select the notes of the chord first.'); return; }
    const pcs = new Set(selected.map((midi) => midi % 12));
    const missing = step.pcs.filter((pc) => !pcs.has(pc));
    const extra = [...pcs].filter((pc) => !step.pcs.includes(pc));
    if (missing.length || extra.length) {
      const details = [
        missing.length ? `Missing: ${missing.map((pc) => step.noteNames.get(pc)).join(', ')}.` : '',
        extra.length ? `Extra: ${extra.map((pc) => step.scaleNames.get(pc) ?? NOTE_NAMES[pc]).join(', ')}.` : '',
      ].filter(Boolean).join(' ');
      setMessage(`Not quite. ${details}`);
      setAnswerState('submitted');
      return;
    }

    const nextPlayed = [...played, selected];
    const kept = played.length
      ? step.pcs.filter((pc) => steps[played.length - 1].pcs.includes(pc)).map((pc) => step.noteNames.get(pc)) : [];
    setMessage([
      `Correct: ${step.name}.`,
      kept.length ? `Kept from the last chord: ${kept.join(', ')}.` : '',
      step.outside.length ? `Outside the key: ${step.outside.join(', ')}.` : '',
    ].filter(Boolean).join(' '));
    setPlayed(nextPlayed);
    setSelected([]);
    setAnswerState('idle');
    if (audioEnabled) {
      // The whole progression sounds once the last chord is in.
      if (nextPlayed.length === steps.length) playGroups(nextPlayed, 0.9);
      else playChord(selected);
    }
  };

  const wrong = answerState === 'submitted';
  const missed = wrong
    ? step.pcs.filter((pc) => !selected.some((midi) => midi % 12 === pc)).map((pc) => String(nearestKey(pc, selected))) : [];

  // Key labels follow the spelling of the key; the last chord, and a graded answer, keep their own (E# in C# major).
  const spell = (midi) => {
    const pc = midi % 12;
    if (wrong && step.noteNames.has(pc)) return step.noteNames.get(pc);
    const last = played.length ? steps[played.length - 1] : null;
    if (last && previous.includes(midi) && !selected.includes(midi)) return last.noteNames.get(pc);
    return step.scaleNames.get(pc) ?? NOTE_NAMES[pc];
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-center">
        <Segmented options={LEVELS} value={level} label="Type of movement"
          onChange={(next) => { setLevel(next); newQuestion(next); }} />
      </div>

      <section className="glass space-y-3 p-4 text-center">
        <p className="text-lg font-medium text-white">
          {finished ? 'Progression complete' : `Play ${step.numeral} in ${step.keyName}`}
        </p>
        {!finished && <p className="!mt-1 text-sm text-slate-400">{step.hint}</p>}
        <ol className="flex flex-wrap items-stretch justify-center gap-1.5">
          {steps.map((item, index) => {
            const done = index < played.length;
            const current = index === played.length;
            const newKey = index > 0 && item.keyName !== steps[index - 1].keyName;
            return (
              <Fragment key={index}>
                {newKey && <li className="self-center px-1 text-xs text-slate-400">→ {item.keyName}</li>}
                <li aria-current={current ? 'step' : undefined}
                  className={`min-w-14 rounded-xl border px-2.5 py-1.5 ${done ? 'border-emerald-300/60 bg-emerald-300/15'
                    : current ? 'border-cyan-300 bg-cyan-300/10' : 'border-white/10 bg-white/5'}`}>
                  <span className="block text-sm font-bold text-white">{item.numeral}</span>
                  {(done || chordNames) && <span className="block text-xs text-slate-300">{item.name}</span>}
                </li>
              </Fragment>
            );
          })}
        </ol>
        {message && <p className={`text-sm ${messageTone(message)}`} role="status">{message}</p>}
        {finished && <p className="mx-auto max-w-[60ch] text-sm text-slate-200">{tip}</p>}
        <div className="flex flex-wrap justify-center gap-1.5">
          <MiniSwitch label="Chord names" checked={chordNames} onChange={setChordNames} />
          {finished && (
            <button type="button" onClick={() => playGroups(played, 0.9)}
              className="glass-btn px-3 py-2 text-xs font-semibold text-slate-100">
              Play it again
            </button>
          )}
        </div>
      </section>

      <PianoKeyboard highlightedKeys={new Set()} selectedKeys={new Set(selected.map(String))}
        missedKeys={new Set(missed)} previousKeys={new Set(previous.map(String))}
        correctKeys={new Set(selected.filter((midi) => step.pcs.includes(midi % 12)).map(String))}
        answerState={answerState} onToggle={toggleNote} revealNames={revealNotes} keyName={spell}
        focusMidi={60 + steps[0].pcs[0]} resetKey={question} />

      <ActionBar
        onControls={() => setControlsOpen(true)}
        onSubmit={finished ? null : submit}
        onNew={() => newQuestion()}
      />

      <BottomSheet open={controlsOpen} onClose={() => setControlsOpen(false)} title="Controls">
        <SettingsList>
          <SettingToggle label="Show notes" checked={revealNotes} onChange={setRevealNotes} />
          <SettingToggle label="Audio" checked={audioEnabled} onChange={setAudioEnabled} />
        </SettingsList>
      </BottomSheet>
    </div>
  );
}
