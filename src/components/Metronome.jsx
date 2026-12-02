import { useEffect, useRef, useState } from 'react';
import BpmPicker from './BpmPicker';
import { playClick, startLoop } from '../utils/drumAudio';
import { clampBpm } from '../utils/tempo';

const SUBDIVISIONS = [[1, 'Beats'], [2, 'Eighths'], [3, 'Triplets'], [4, '16ths']];
const NEXT_KIND = { accent: 'beat', beat: 'off', off: 'accent' };
const plainBar = (count) => Array.from({ length: count }, (_, i) => (i === 0 ? 'accent' : 'beat'));

export default function Metronome() {
  const [bpm, setBpm] = useState(90);
  const [beats, setBeats] = useState(() => plainBar(4));
  const [sub, setSub] = useState(1);
  const [silent, setSilent] = useState(0); // silent bars after every two bars heard
  const [speedUp, setSpeedUp] = useState(0); // BPM added every four bars
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState({ beat: -1, gap: false });
  const live = useRef(null);
  const stop = useRef(null);

  useEffect(() => { live.current = { bpm, beats, sub, silent, speedUp }; });
  useEffect(() => () => stop.current?.(), []);

  const toggle = () => {
    if (playing) { stop.current?.(); return; }
    setPlaying(true);
    // The position is kept here, not derived from the step count, so settings can change while playing.
    const at = { beat: 0, part: 0, bar: 0 };
    const history = new Map();
    stop.current = startLoop({
      play: (step, time) => {
        const now = live.current;
        if (at.beat >= now.beats.length) at.beat = 0;
        if (at.part >= now.sub) at.part = 0;
        const gap = now.silent > 0 && at.bar % (2 + now.silent) >= 2;
        const kind = now.beats[at.beat];
        if (!gap && at.part > 0) playClick('sub', time);
        else if (!gap && kind !== 'off') playClick(kind, time);
        history.set(step, { beat: at.beat, gap });
        const seconds = 60 / now.bpm / now.sub;
        at.part += 1;
        if (at.part >= now.sub) {
          at.part = 0;
          at.beat += 1;
        }
        if (at.beat >= now.beats.length) {
          at.beat = 0;
          at.bar += 1;
          if (now.speedUp && at.bar % 4 === 0) {
            live.current = { ...now, bpm: clampBpm(now.bpm + now.speedUp) };
            setBpm(live.current.bpm);
          }
        }
        return seconds;
      },
      onStep: (step) => {
        setShown(history.get(step));
        history.delete(step);
      },
      onStop: () => { setPlaying(false); setShown({ beat: -1, gap: false }); stop.current = null; },
    });
  };

  const chip = 'glass-btn px-3 py-2 text-xs font-semibold text-slate-100 disabled:opacity-40';
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <section className="glass space-y-5 p-5">
        <div className="flex flex-wrap justify-center gap-2">
          {beats.map((kind, index) => {
            const look = shown.beat === index && !shown.gap ? 'scale-110 border-[var(--accent)] bg-[var(--accent)] text-slate-950'
              : kind === 'accent' ? 'border-[var(--accent)] text-white'
                : kind === 'beat' ? 'border-white/40 text-slate-200' : 'border-dashed border-white/20 text-slate-500';
            return (
              <button key={index} type="button" aria-label={`Beat ${index + 1}: ${kind}`}
                onClick={() => setBeats((all) => all.map((item, i) => (i === index ? NEXT_KIND[item] : item)))}
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-base font-bold ${look}`}>
                {index + 1}
              </button>
            );
          })}
        </div>
        <p className="text-center text-xs text-slate-500">
          {shown.gap ? 'Silent bar: keep the time yourself' : 'Tap a beat to change it: accent, normal, off'}
        </p>
        <div className="text-center">
          <button type="button" onClick={toggle} className="btn-accent px-10 py-3 text-base">{playing ? 'Stop' : 'Start'}</button>
        </div>
        <BpmPicker bpm={bpm} onChange={setBpm} />
      </section>

      <section className="glass space-y-4 p-4 text-sm text-slate-300">
        <div className="flex items-center justify-between gap-3">
          <span>Beats per bar</span>
          <span className="flex items-center gap-2">
            <button type="button" className={chip} disabled={beats.length <= 1} aria-label="Fewer beats" onClick={() => setBeats(plainBar(beats.length - 1))}>−</button>
            <span className="w-6 text-center font-semibold text-white">{beats.length}</span>
            <button type="button" className={chip} disabled={beats.length >= 12} aria-label="More beats" onClick={() => setBeats(plainBar(beats.length + 1))}>+</button>
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {SUBDIVISIONS.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={sub === value} onClick={() => setSub(value)} className={chip}>{label}</button>
          ))}
        </div>
        <label className="flex items-center justify-between gap-3">
          Silent bars after every 2 bars
          <select value={silent} onChange={(event) => setSilent(Number(event.target.value))} className="field px-3 py-2 text-sm">
            {[0, 1, 2, 4].map((value) => <option key={value} value={value}>{value === 0 ? 'none' : value}</option>)}
          </select>
        </label>
        <label className="flex items-center justify-between gap-3">
          Speed up every 4 bars
          <select value={speedUp} onChange={(event) => setSpeedUp(Number(event.target.value))} className="field px-3 py-2 text-sm">
            {[0, 1, 2, 5].map((value) => <option key={value} value={value}>{value === 0 ? 'off' : `+${value} BPM`}</option>)}
          </select>
        </label>
      </section>
    </div>
  );
}
