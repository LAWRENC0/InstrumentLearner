import { useState } from 'react';
import DrumLibrary from './DrumLibrary';
import PatternPlayer from './PatternPlayer';
import { DRUM_FILLS, FILL_GENRES } from '../utils/drumFills';
import { DRUM_PATTERN_BY_ID } from '../utils/drumPatterns';

const LEADS = [[0, 'Fill only'], [1, '1 bar'], [3, '3 bars'], [7, '7 bars']];

// Fills by genre and difficulty, heard after some bars of the genre's groove.
export default function DrumFills() {
  const [bars, setBars] = useState(3);
  return (
    <DrumLibrary key="fills" items={DRUM_FILLS} genres={FILL_GENRES} firstGenre="Rock" noun="fill">
      {(fill) => {
        const groove = DRUM_PATTERN_BY_ID.get(fill.groove);
        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
              <span>Groove before the fill ({groove.title}):</span>
              {LEADS.map(([value, label]) => (
                <button key={value} type="button" aria-pressed={bars === value} onClick={() => setBars(value)}
                  className="glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100">{label}</button>
              ))}
            </div>
            <PatternPlayer key={fill.id} pattern={fill} lead={{ pattern: groove, bars }} start={fill.start} />
          </div>
        );
      }}
    </DrumLibrary>
  );
}
