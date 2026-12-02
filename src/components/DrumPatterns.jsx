import { useState } from 'react';
import PatternPlayer from './PatternPlayer';
import { DRUM_GENRES, DRUM_PATTERNS } from '../utils/drumPatterns';

const ANY = 'All';
const matching = (level, genre) => DRUM_PATTERNS.filter((item) => (
  (level === ANY || item.level === level) && (genre === ANY || item.genre === genre)
));

// The pattern collection: filter by level and genre, then read and hear a pattern.
export default function DrumPatterns() {
  const [level, setLevel] = useState('Easy');
  const [genre, setGenre] = useState(ANY);
  const [id, setId] = useState('rock1');

  const list = matching(level, genre);
  const pattern = list.find((item) => item.id === id) ?? list[0];

  const filter = (nextLevel, nextGenre) => {
    // Some genres have no pattern at a level: show the whole genre instead of nothing.
    const useLevel = matching(nextLevel, nextGenre).length ? nextLevel : ANY;
    const found = matching(useLevel, nextGenre);
    setLevel(useLevel);
    setGenre(nextGenre);
    if (!found.includes(pattern)) setId(found[0].id);
  };
  const step = (delta) => setId(list[(list.indexOf(pattern) + delta + list.length) % list.length].id);
  const random = () => {
    const others = list.filter((item) => item !== pattern);
    if (others.length) setId(others[Math.floor(Math.random() * others.length)].id);
  };

  const chip = 'glass-btn px-3 py-1.5 text-xs font-semibold text-slate-100';
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <section className="glass space-y-3 p-3">
        <div className="flex flex-wrap justify-center gap-2">
          {[ANY, 'Easy', 'Medium', 'Hard'].map((item) => (
            <button key={item} type="button" aria-pressed={level === item} onClick={() => filter(item, genre)} className={chip}>{item}</button>
          ))}
          <select value={genre} onChange={(event) => filter(level, event.target.value)} aria-label="Genre" className="field px-2 py-1.5 text-xs">
            <option value={ANY}>All genres</option>
            {DRUM_GENRES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} className={chip} aria-label="Previous">‹</button>
          <select value={pattern.id} onChange={(event) => setId(event.target.value)} aria-label="Pattern" className="field min-w-0 flex-1 px-3 py-2 text-sm">
            {list.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
          <button type="button" onClick={() => step(1)} className={chip} aria-label="Next">›</button>
          <button type="button" onClick={random} className={chip}>Random</button>
        </div>
        <p className="text-center text-xs text-slate-500">{list.length} pattern{list.length === 1 ? '' : 's'}</p>
      </section>

      <section className="glass p-4">
        <h2 className="text-lg font-bold text-white">{pattern.title}</h2>
        <p className="mb-3 mt-0.5 text-xs text-slate-400">
          {pattern.genre} · {pattern.level} · {pattern.time ?? `${pattern.beats}/4`}
        </p>
        {pattern.note && <p className="mb-3 text-sm leading-relaxed text-slate-300">{pattern.note}</p>}
        <PatternPlayer key={pattern.id} pattern={pattern} />
        <p className="mt-3 text-center text-[11px] text-slate-500">
          {pattern.url ? <a href={pattern.url} target="_blank" rel="noreferrer" className="underline">{pattern.source}</a> : pattern.source}
        </p>
      </section>
    </div>
  );
}
