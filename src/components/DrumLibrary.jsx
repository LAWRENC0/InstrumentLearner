import { useState } from 'react';

const ANY = 'All';

// Browses a collection of drum items by level and genre. children(item) renders the chosen one.
export default function DrumLibrary({ items, genres, firstId, firstGenre = ANY, noun, children }) {
  const [level, setLevel] = useState('Easy');
  const [genre, setGenre] = useState(firstGenre);
  const [id, setId] = useState(firstId);

  const matching = (atLevel, inGenre) => items.filter((item) => (
    (atLevel === ANY || item.level === atLevel) && (inGenre === ANY || item.genre === inGenre)
  ));
  const list = matching(level, genre);
  const chosen = list.find((item) => item.id === id) ?? list[0];

  const filter = (nextLevel, nextGenre) => {
    // Some genres have nothing at a level: show the whole genre instead.
    const useLevel = matching(nextLevel, nextGenre).length ? nextLevel : ANY;
    const found = matching(useLevel, nextGenre);
    setLevel(useLevel);
    setGenre(nextGenre);
    if (!found.includes(chosen)) setId(found[0].id);
  };
  const step = (delta) => setId(list[(list.indexOf(chosen) + delta + list.length) % list.length].id);
  const random = () => {
    const others = list.filter((item) => item !== chosen);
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
            {genres.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} className={chip} aria-label="Previous">‹</button>
          <select value={chosen.id} onChange={(event) => setId(event.target.value)} aria-label="Pattern" className="field min-w-0 flex-1 px-3 py-2 text-sm">
            {list.map((item) => (
              <option key={item.id} value={item.id}>{noun === 'fill' && genre === ANY ? `${item.genre}: ${item.title}` : item.title}</option>
            ))}
          </select>
          <button type="button" onClick={() => step(1)} className={chip} aria-label="Next">›</button>
          <button type="button" onClick={random} className={chip}>Random</button>
        </div>
        <p className="text-center text-xs text-slate-500">{list.length} {noun}{list.length === 1 ? '' : 's'}</p>
      </section>

      <section className="glass p-4">
        <h2 className="text-lg font-bold text-white">{chosen.title}</h2>
        <p className="mb-3 mt-0.5 text-xs text-slate-400">
          {chosen.genre} · {chosen.level} · {chosen.time ?? `${chosen.beats}/4`}
        </p>
        {chosen.note && <p className="mb-3 text-sm leading-relaxed text-slate-300">{chosen.note}</p>}
        {children(chosen)}
        <p className="mt-3 text-center text-[11px] text-slate-500">
          {chosen.url ? <a href={chosen.url} target="_blank" rel="noreferrer" className="underline">{chosen.source}</a> : chosen.source}
        </p>
      </section>
    </div>
  );
}
