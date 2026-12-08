import { useEffect, useMemo, useRef, useState } from 'react';
import BpmPicker from './BpmPicker';
import PitchMeter from './PitchMeter';
import { valveNotation } from './trumpetShared';
import { playTone, startLoop } from '../utils/drumAudio';
import { TRUMPET_MELODIES } from '../utils/trumpetMelodies';
import { formatSlides, formatTrumpetNote, getBestTrumpetConfiguration } from '../utils/trumpetTheory';

const WRITTEN_OFFSET = 2; // written Bb-trumpet pitch is a whole step above concert
const LOWEST = 54; // written F#3
const HIGHEST = 84; // written C6
const HOLD_MS = 130;
const REPEAT_MS = 700; // a repeated note also counts when simply held this long
const TOLERANCE = 45; // cents
const ANY = 'All';

const pitchName = (midi) => formatTrumpetNote(midi).replace(/\d+$/, '');

export default function MelodyTrainer() {
  const [level, setLevel] = useState('Easy');
  const [kind, setKind] = useState(ANY);
  const [title, setTitle] = useState(TRUMPET_MELODIES[0].title);
  const [shift, setShift] = useState(0);
  const [bbNotation, setBbNotation] = useState(true);
  const [showNames, setShowNames] = useState(true);
  const [showSlides, setShowSlides] = useState(true);
  const [showWrong, setShowWrong] = useState(true);
  const [position, setPosition] = useState(0);
  const [wrong, setWrong] = useState(false);
  const [bpm, setBpm] = useState(TRUMPET_MELODIES[0].bpm);
  const [playing, setPlaying] = useState(null); // index of the note being played back, or null
  const stopPlayback = useRef(null);
  const progress = useRef({ since: null, usedAttack: -1, movedAt: 0 });
  const currentCell = useRef(null);

  const list = useMemo(() => TRUMPET_MELODIES.filter((item) => (
    (level === ANY || item.level === level) && (kind === ANY || item.kind === kind)
  )), [level, kind]);
  const melody = list.find((item) => item.title === title) ?? list[0];

  const low = Math.min(...melody.notes);
  const high = Math.max(...melody.notes);
  const minShift = LOWEST - low;
  const maxShift = HIGHEST - high;
  const concert = useMemo(
    () => melody.notes.map((note) => note + shift - WRITTEN_OFFSET),
    [melody, shift],
  );
  const cells = useMemo(() => concert.map((midi) => getBestTrumpetConfiguration(midi).configuration), [concert]);
  const displayOffset = bbNotation ? WRITTEN_OFFSET : 0;
  const keyName = `${pitchName(60 + melody.tonic + shift - WRITTEN_OFFSET + displayOffset)} ${melody.mode}`;
  const finished = position >= concert.length;

  const stop = () => stopPlayback.current?.();
  const restart = (at = 0) => {
    stop();
    progress.current = { ...progress.current, since: null };
    setPosition(at);
    setWrong(false);
  };
  const select = (item) => { setTitle(item.title); setShift(0); setBpm(item.bpm); restart(); };
  const filter = (nextLevel, nextKind) => {
    setLevel(nextLevel);
    setKind(nextKind);
    const fits = (item) => (nextLevel === ANY || item.level === nextLevel) && (nextKind === ANY || item.kind === nextKind);
    if (!fits(melody)) select(TRUMPET_MELODIES.find(fits));
  };
  const step = (delta) => select(list[(list.indexOf(melody) + delta + list.length) % list.length]);
  const random = () => {
    const others = list.filter((item) => item !== melody);
    if (others.length) select(others[Math.floor(Math.random() * others.length)]);
  };
  const transpose = (delta) => {
    setShift((value) => Math.max(minShift, Math.min(maxShift, value + delta)));
    restart();
  };

  const onPitch = ({ nearest, cents, attack, time }) => {
    if (finished) return;
    const state = progress.current;
    const onNote = nearest === concert[position] && Math.abs(cents) <= TOLERANCE;
    const sameAsLast = position > 0 && concert[position] === concert[position - 1];
    if (!onNote) {
      state.since = null;
      // The last note still ringing is not a mistake.
      setWrong(position > 0 ? nearest !== concert[position - 1] : true);
      return;
    }
    setWrong(false);
    if (sameAsLast && attack === state.usedAttack && time - state.movedAt < REPEAT_MS) return;
    state.since ??= time;
    if (time - state.since < HOLD_MS) return;
    progress.current = { since: null, usedAttack: attack, movedAt: time };
    setPosition(position + 1);
  };

  // Plays the melody from the current note at the chosen tempo, with the score's note lengths and rests.
  const play = () => {
    const from = finished ? 0 : position;
    const beat = 60 / bpm;
    const end = concert.length;
    const halt = startLoop({
      play: (step, time) => {
        const index = from + step;
        if (index > end) return 1;
        if (index === end) return 0.05;
        const length = melody.lengths[index] * beat;
        playTone(concert[index], time, length * 0.9);
        return length + (melody.rests[index] ?? 0) * beat;
      },
      onStep: (step) => {
        if (from + step >= end) halt();
        else setPlaying(from + step);
      },
      onStop: () => { setPlaying(null); stopPlayback.current = null; },
    });
    stopPlayback.current = halt;
  };
  useEffect(() => () => stopPlayback.current?.(), []);
  useEffect(() => {
    if (playing !== null) currentCell.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [playing]);

  useEffect(() => {
    if (position > 0) currentCell.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [position]);

  const chip = 'glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100 disabled:opacity-40';
  return (
    <div className="space-y-4">
      <section className="glass space-y-3 p-3">
        <div className="flex flex-wrap justify-center gap-2">
          {[ANY, 'Easy', 'Medium', 'Hard'].map((item) => (
            <button key={item} type="button" aria-pressed={level === item} onClick={() => filter(item, kind)} className={chip}>{item}</button>
          ))}
          <select value={kind} onChange={(event) => filter(level, event.target.value)} aria-label="Type" className="field px-2 py-1.5 text-xs">
            <option value={ANY}>Melodies and licks</option>
            <option value="Melody">Melodies</option>
            <option value="Lick">Licks</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} className={chip} aria-label="Previous">‹</button>
          <select value={melody.title} onChange={(event) => select(list.find((item) => item.title === event.target.value))}
            aria-label="Melody" className="field min-w-0 flex-1 px-3 py-2 text-sm">
            {list.map((item) => <option key={item.title} value={item.title}>{item.title}</option>)}
          </select>
          <button type="button" onClick={() => step(1)} className={chip} aria-label="Next">›</button>
          <button type="button" onClick={random} className={chip}>Random</button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={() => transpose(-12)} disabled={shift - 12 < minShift} className={chip}>−8va</button>
          <button type="button" onClick={() => transpose(-1)} disabled={shift <= minShift} className={chip} aria-label="Down a semitone">−1</button>
          <button type="button" onClick={() => { setShift(0); restart(); }} className={`${chip} min-w-32`} title="Back to the original key">
            {keyName}{shift !== 0 && ` (${shift > 0 ? '+' : ''}${shift})`}
          </button>
          <button type="button" onClick={() => transpose(1)} disabled={shift >= maxShift} className={chip} aria-label="Up a semitone">+1</button>
          <button type="button" onClick={() => transpose(12)} disabled={shift + 12 > maxShift} className={chip}>+8va</button>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => setBbNotation((value) => !value)} className={chip}>
            {bbNotation ? 'Pitch: Bb trumpet' : 'Pitch: concert'}
          </button>
          <button type="button" onClick={() => setShowNames((value) => !value)} className={chip}>Names {showNames ? 'ON' : 'OFF'}</button>
          <button type="button" onClick={() => setShowSlides((value) => !value)} className={chip}>Slides {showSlides ? 'ON' : 'OFF'}</button>
          <button type="button" onClick={() => setShowWrong((value) => !value)} className={chip}>
            {showWrong ? 'Feedback: wrong notes too' : 'Feedback: only correct'}
          </button>
          <button type="button" onClick={() => restart()} className={chip}>Restart</button>
        </div>
      </section>

      <section className="glass space-y-3 p-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={playing === null ? play : stop}
            className="glass-btn px-4 py-2 text-sm font-semibold text-slate-100">
            {playing === null ? (position > 0 && !finished ? '▶ Listen from this note' : '▶ Listen') : '■ Stop'}
          </button>
          {bpm !== melody.bpm && (
            <button type="button" onClick={() => setBpm(melody.bpm)} className={chip}>Original tempo ({melody.bpm})</button>
          )}
        </div>
        <BpmPicker bpm={bpm} onChange={(value) => { stop(); setBpm(value); }} />
        <p className="text-center text-xs text-slate-500">
          {melody.rhythm === 'even'
            ? 'The source gives no rhythm, so playback uses even notes.'
            : 'Note lengths come from the source score; the tempo is a suggestion.'}
        </p>
      </section>

      <div className="sticky top-[calc(var(--header-h,6rem)+0.5rem)] z-30">
        <PitchMeter formatNote={formatTrumpetNote} noteOffset={displayOffset}
          targetMidi={finished ? null : concert[position]} onlyTarget={!showWrong} onPitch={onPitch} />
      </div>

      <section className="glass p-3">
        <p className={`mb-3 text-center text-sm ${finished ? 'font-semibold text-emerald-300' : 'text-slate-400'}`} aria-live="polite">
          {finished ? 'Finished! Restart, or try another key.' : `Note ${position + 1} of ${concert.length}. Tap a note to start from it.`}
        </p>
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 lg:grid-cols-8">
          {cells.map((configuration, index) => {
            const current = index === position;
            const sounding = index === playing;
            return (
              <button key={index} type="button" ref={(playing === null ? current : sounding) ? currentCell : null} onClick={() => restart(index)}
                aria-current={current ? 'step' : undefined}
                className={['scroll-mt-40 scroll-mb-24 rounded-xl border px-1 py-2 text-center leading-tight transition-colors',
                  sounding ? 'border-sky-200 bg-sky-400/30'
                    : index < position ? 'border-emerald-300/40 bg-emerald-400/20'
                    : current && wrong && showWrong ? 'border-red-300 bg-red-500/25'
                      : current ? 'border-amber-200 bg-amber-300/20' : 'border-white/10 bg-slate-950/40'].join(' ')}>
                {showNames && <span className="block text-base font-bold text-white">{formatTrumpetNote(concert[index] + displayOffset)}</span>}
                <span className="block whitespace-pre text-sm font-semibold text-cyan-200">
                  {`P${configuration.partial} ${valveNotation(configuration.valves)}`}
                </span>
                {showSlides && (
                  <span className="block text-[10px] text-amber-200">
                    {configuration.pump1 || configuration.pump3 ? formatSlides(configuration) : ' '}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-center text-xs text-slate-500">
          {melody.level} · {melody.kind} ·{' '}
          {melody.url ? <a href={melody.url} target="_blank" rel="noreferrer" className="underline">{melody.source}</a> : melody.source}
        </p>
      </section>
    </div>
  );
}
