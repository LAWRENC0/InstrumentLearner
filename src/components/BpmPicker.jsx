import { useRef } from 'react';
import { clampBpm, MAX_BPM, MIN_BPM } from '../utils/tempo';

// Tempo control: buttons, slider and tap tempo.
export default function BpmPicker({ bpm, onChange }) {
  const taps = useRef([]);
  const tap = () => {
    const now = performance.now();
    const last = taps.current[taps.current.length - 1];
    // A long pause starts a new count.
    taps.current = last !== undefined && now - last > 2500 ? [now] : [...taps.current, now].slice(-5);
    if (taps.current.length > 1) {
      const span = now - taps.current[0];
      onChange(clampBpm(60000 / (span / (taps.current.length - 1))));
    }
  };
  const button = 'glass-btn px-3 py-2 text-sm font-semibold text-slate-100';
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-center gap-2">
        <button type="button" className={button} onClick={() => onChange(clampBpm(bpm - 5))}>−5</button>
        <button type="button" className={button} onClick={() => onChange(clampBpm(bpm - 1))}>−1</button>
        <p className="w-24 text-center text-2xl font-bold text-white">
          {bpm}<span className="ml-1 text-xs font-normal text-slate-400">BPM</span>
        </p>
        <button type="button" className={button} onClick={() => onChange(clampBpm(bpm + 1))}>+1</button>
        <button type="button" className={button} onClick={() => onChange(clampBpm(bpm + 5))}>+5</button>
      </div>
      <div className="flex items-center gap-3">
        <input type="range" min={MIN_BPM} max={MAX_BPM} value={bpm} onChange={(event) => onChange(Number(event.target.value))}
          aria-label="Tempo in BPM" className="min-w-0 flex-1 accent-[var(--accent)]" />
        <button type="button" className={button} onClick={tap}>Tap</button>
      </div>
    </div>
  );
}
