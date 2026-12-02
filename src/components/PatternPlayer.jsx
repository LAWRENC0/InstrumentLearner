import { useEffect, useRef, useState } from 'react';
import BpmPicker from './BpmPicker';
import {
  loadPattern, playClick, playHit, startLoop, stepSeconds, VOICE_NAMES, VOICE_ORDER,
} from '../utils/drumAudio';

const LANDING = { rows: { c: 'x', k: 'X' } };

// Each hit fills its cell: the fill shows how loud it is, ornaments also carry a letter.
const MARK_LETTERS = { F: 'ƒ', D: 'd', Z: 'z' };
const MARK_FILLS = {
  '-': '',
  o: 'bg-[color-mix(in_srgb,var(--accent)_28%,transparent)]',
  x: 'bg-[color-mix(in_srgb,var(--accent)_75%,transparent)]',
  X: 'bg-white',
  F: 'bg-amber-200 text-slate-950', D: 'bg-amber-200 text-slate-950', Z: 'bg-amber-200 text-slate-950',
};

function countLabel(step, sub) {
  const within = step % sub;
  if (within === 0) return String(step / sub + 1);
  if (sub === 2) return '&';
  if (sub === 3) return ['', '&', 'a'][within];
  if (sub === 4) return ['', 'e', '&', 'a'][within];
  return '';
}

// Shows a drum pattern as a grid and plays it in a loop. Use key={pattern.id}.
// lead: { pattern, bars } plays that groove for some bars before the pattern (fills), then lands on a crash.
// start: beat at which the fill begins; the steps before it are drawn dimmed.
export default function PatternPlayer({ pattern, compact = false, lead = null, start = 0 }) {
  const [bpm, setBpm] = useState(pattern.bpm);
  const [swing, setSwing] = useState(pattern.swing ?? 50);
  const [click, setClick] = useState(false);
  const [muted, setMuted] = useState(() => new Set());
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState('');
  const [current, setCurrent] = useState(-1);
  const [bar, setBar] = useState(-1);
  const live = useRef({ bpm, swing, click, muted, lead });
  const stop = useRef(null);
  const request = useRef(0); // cancels a start that is still loading

  useEffect(() => { live.current = { bpm, swing, click, muted, lead }; });
  useEffect(() => () => { request.current += 1; stop.current?.(); }, []);

  const { beats, sub, rows } = pattern;
  const steps = beats * sub;
  const voices = Object.keys(rows).sort((a, b) => VOICE_ORDER.indexOf(a) - VOICE_ORDER.indexOf(b));
  const canSwing = sub === 2 || sub === 4;
  const hasOrnaments = Object.values(rows).some((row) => /[FDZ]/.test(row));

  const toggle = async () => {
    request.current += 1;
    const mine = request.current;
    if (playing) { stop.current?.(); return; }
    setStatus('Loading sounds…');
    try {
      await Promise.all([loadPattern(pattern), lead && loadPattern(lead.pattern), lead && loadPattern(LANDING)]);
    } catch {
      if (mine === request.current) setStatus('The sounds could not be loaded.');
      return;
    }
    if (mine !== request.current) return;
    setStatus('');
    setPlaying(true);
    // The bar and step are kept here so the number of lead bars can change while playing.
    const at = { bar: 0, step: 0, landing: false };
    const heard = new Map();
    stop.current = startLoop({
      play: (count, time) => {
        const now = live.current;
        const leadBars = now.lead?.bars ?? 0;
        if (at.step === 0 && at.bar > leadBars) at.bar = 0;
        const inLead = at.bar < leadBars;
        const playedPattern = inLead ? now.lead.pattern : pattern;
        const { step } = at;
        Object.keys(playedPattern.rows).forEach((voice) => {
          if (voice !== 'st' && !now.muted.has(voice)) playHit(voice, playedPattern.rows[voice][step], time);
        });
        if (step === 0 && at.landing && now.lead) {
          playHit('c', 'x', time);
          if (!now.muted.has('k')) playHit('k', 'X', time);
        }
        if (now.click && step % playedPattern.sub === 0) playClick(step === 0 ? 'accent' : 'beat', time);
        heard.set(count, { step: inLead ? -1 : step, bar: at.bar });
        const seconds = stepSeconds(step, now.bpm, playedPattern.sub, inLead ? playedPattern.swing : now.swing);
        at.step += 1;
        if (at.step >= playedPattern.beats * playedPattern.sub) {
          at.step = 0;
          at.landing = !inLead;
          at.bar = inLead ? at.bar + 1 : 0;
        }
        return seconds;
      },
      onStep: (count) => {
        const now = heard.get(count);
        heard.delete(count);
        setCurrent(now.step);
        setBar(now.bar);
      },
      onStop: () => { setPlaying(false); setCurrent(-1); setBar(-1); stop.current = null; },
    });
  };
  const toggleVoice = (voice) => setMuted((before) => {
    const next = new Set(before);
    if (!next.delete(voice)) next.add(voice);
    return next;
  });

  const columns = { gridTemplateColumns: `6.5rem repeat(${steps}, minmax(${steps > 24 ? 15 : 17}px, 1fr))` };
  const name = 'sticky left-0 z-10 truncate bg-slate-950/90 py-1 pr-2 text-right text-[11px]';
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto overscroll-x-contain">
        <div className="w-max min-w-full">
          {voices.map((voice) => (
            <div key={voice} className={`grid items-stretch ${muted.has(voice) ? 'opacity-30' : ''}`} style={columns}>
              {voice === 'st' ? (
                <span className={`${name} text-slate-400`}>{VOICE_NAMES.st}</span>
              ) : (
                <button type="button" onClick={() => toggleVoice(voice)} aria-pressed={!muted.has(voice)}
                  title="Mute or unmute" className={`${name} font-semibold text-slate-200`}>
                  {VOICE_NAMES[voice]}
                </button>
              )}
              {[...rows[voice]].map((mark, step) => (
                <span key={step}
                  className={['flex h-7 items-center justify-center border-b border-l border-b-slate-950/60 text-[11px] font-bold',
                    step < start * sub ? 'opacity-40' : '',
                    step % sub === 0 ? 'border-l-white/40' : 'border-l-slate-950/60',
                    voice === 'st' ? 'text-slate-200' : MARK_FILLS[mark],
                    step === current ? (mark === '-' || voice === 'st' ? 'bg-white/20' : 'brightness-125 ring-2 ring-inset ring-white') : ''].join(' ')}>
                  {voice === 'st' ? mark.replace('-', '') : MARK_LETTERS[mark]}
                </span>
              ))}
            </div>
          ))}
          <div className="grid" style={columns} aria-hidden="true">
            <span />
            {Array.from({ length: steps }, (_, step) => (
              <span key={step} className={`pt-1 text-center text-[10px] ${step % sub === 0 ? 'font-semibold text-slate-200' : 'text-slate-500'}`}>
                {countLabel(step, sub)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={toggle} className="btn-accent px-6 py-2.5 text-sm">{playing ? 'Stop' : 'Play'}</button>
        <button type="button" onClick={() => setClick((value) => !value)} aria-pressed={click}
          className="glass-btn px-3 py-2 text-xs font-semibold text-slate-100">Metronome {click ? 'ON' : 'OFF'}</button>
        {bpm !== pattern.bpm && (
          <button type="button" onClick={() => setBpm(pattern.bpm)} className="glass-btn px-3 py-2 text-xs text-slate-100">
            Reset to {pattern.bpm}
          </button>
        )}
      </div>
      {lead && lead.bars > 0 && (
        <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
          {Array.from({ length: lead.bars + 1 }, (_, index) => (
            <span key={index} className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${index === bar ? 'bg-[var(--accent)] text-slate-950' : 'bg-white/5 text-slate-400'}`}>
              {index === lead.bars ? 'Fill' : 'Groove'}
            </span>
          ))}
        </div>
      )}
      {status && <p className="text-center text-sm text-slate-300" aria-live="polite">{status}</p>}
      <BpmPicker bpm={bpm} onChange={setBpm} />
      {!compact && canSwing && (
        <label className="flex items-center gap-3 text-xs text-slate-300">
          Swing
          <input type="range" min="50" max="75" value={swing} onChange={(event) => setSwing(Number(event.target.value))}
            className="min-w-0 flex-1 accent-[var(--accent)]" />
          <span className="w-24 text-right">{swing === 50 ? 'straight' : `${swing}%${swing === 67 ? ' triplet' : ''}`}</span>
        </label>
      )}
      {!compact && (
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
          {[['o', 'soft'], ['x', 'normal'], ['X', 'accent']].map(([mark, label]) => (
            <span key={mark} className="flex items-center gap-1.5">
              <span className={`h-3 w-3 ${MARK_FILLS[mark]}`} aria-hidden="true" />{label}
            </span>
          ))}
          {hasOrnaments && <span>ƒ flam · d drag · z buzz</span>}
          <span>Tap a name to mute it.</span>
        </p>
      )}
    </div>
  );
}
