import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { PARSED_KNOWLEDGE, parseInline, topicSearchText } from '../knowledge/parseKnowledge';
import ChordShapes, { PitchShapes } from './ChordShapes';
import CircleOfFifths from './CircleOfFifths';
import { ArpeggioMap, ScaleChordMap, VoicingMap } from './NeckMaps';
import PatternPlayer from './PatternPlayer';
import { useShowFretNumbers } from '../utils/preferences';
import { setFeedbackTopic } from '../utils/feedback';

function Inline({ text }) {
  return parseInline(text).map((part, index) => {
    if (part.kind === 'bold') return <strong key={index} className="font-semibold text-white">{part.text}</strong>;
    if (part.kind === 'code') {
      return <code key={index} className="rounded-md bg-slate-950/60 px-1.5 py-0.5 text-[0.9em] text-[var(--accent)]">{part.text}</code>;
    }
    if (part.kind === 'link') {
      return (
        <a key={index} href={part.href} target="_blank" rel="noreferrer"
          className="text-[var(--accent)] underline underline-offset-4">
          {part.text}
        </a>
      );
    }
    return <span key={index}>{part.text}</span>;
  });
}

// Nested list: each level is indented and marked by a guide line, so hierarchy reads at a glance.
function ListItems({ items, ordered }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={`mt-3 max-w-[68ch] space-y-2 text-base leading-[1.75] text-[#d5dce6] md:text-[17px] ${ordered ? 'list-decimal pl-6 marker:font-semibold marker:text-[var(--accent)]' : 'list-none'}`}>
      {items.map((item, itemIndex) => (
        <li key={itemIndex} className={ordered ? 'pl-1' : 'relative pl-6 before:absolute before:left-1 before:top-[0.68em] before:h-[7px] before:w-[7px] before:rotate-45 before:rounded-[2px] before:bg-[var(--accent)]'}>
          <Inline text={item.text} />
          {item.children?.length > 0 && (
            <ul className="mt-2 space-y-1.5 border-l-2 border-white/10 pl-4 text-[0.94em] text-[#aab4c3]">
              {item.children.map((child, childIndex) => (
                <li key={childIndex} className="relative pl-3.5 before:absolute before:left-0 before:top-[0.72em] before:h-[5px] before:w-[5px] before:rounded-full before:bg-slate-500">
                  <Inline text={child} />
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </Tag>
  );
}

// Example and Exercise paragraphs stand apart from the body text, with their own label.
function Callout({ label, text }) {
  const isExercise = label === 'Exercise';
  return (
    <aside className={`mt-5 max-w-[68ch] rounded-2xl border px-4 py-3.5 text-base leading-[1.7] text-slate-100 md:text-[17px] ${isExercise ? 'callout-exercise' : 'callout-example'}`}>
      <p className={`mb-1 text-[11px] font-bold uppercase tracking-[0.2em] ${isExercise ? 'text-amber-300' : 'text-[var(--accent)]'}`}>
        {label}
      </p>
      <p><Inline text={text} /></p>
    </aside>
  );
}

// The Sources line of a topic, folded into a pill; opened, it shows the line as usual.
function Sources({ text }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-6">
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}
        className="glass-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-300">
        Sources
        <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none"
          stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <p className="mt-3 max-w-[68ch] text-base leading-[1.75] text-[#d5dce6] md:text-[17px]"><Inline text={text.replace(/^Sources:\s*/, '')} /></p>
      )}
    </div>
  );
}

const blockLabels = (block) => (block.type === 'shapes' ? block.items.map((item) => item.name) : [block.label]);

function Diagram({ block }) {
  let figure;
  if (block.type === 'shapes') figure = <ChordShapes items={block.items} instruments={block.instruments} />;
  else if (block.type === 'voicings') figure = <div className="mt-4"><VoicingMap type={block.chord} voicing={block.voicing} strings={block.strings} /></div>;
  else if (block.type === 'pattern') {
    figure = (
      <figure className="glass-inset mt-4 p-3">
        <figcaption className="mb-2 text-sm font-semibold text-white">{block.pattern.title}</figcaption>
        <PatternPlayer pattern={block.pattern} compact />
      </figure>
    );
  } else if (block.type === 'arpeggio') figure = <div className="mt-4"><ArpeggioMap type={block.chord} initialRoot={block.root} /></div>;
  else if (block.type === 'scalemap') figure = <div className="mt-4"><ScaleChordMap scale={block.scale} chord={block.chord} initialRoot={block.root} /></div>;
  else figure = <div className="mt-4"><PitchShapes label={block.label} pcs={block.pcs} instruments={block.instruments} /></div>;
  return (
    <>
      {block.description && <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-slate-300"><Inline text={block.description} /></p>}
      {figure}
    </>
  );
}

// Rows for the collapsed view: each described diagram starts a row with its description;
// diagrams without one join the row before (e.g. the other string sets of the same chord).
function describedRows(blocks) {
  const rows = [];
  blocks.forEach((block) => {
    const last = rows[rows.length - 1];
    if (block.description || !last) rows.push({ description: block.description, labels: [...blockLabels(block)] });
    else last.labels.push(...blockLabels(block));
  });
  return rows;
}

// A run of diagrams shown as one compact panel, collapsed by default.
// Before opening, it says what each diagram is for and lists what it shows.
function DiagramGroup({ blocks }) {
  const [open, setOpen] = useState(false);
  const [showFretNumbers, setShowFretNumbers] = useShowFretNumbers();
  const instruments = [...new Set(blocks.flatMap((block) => block.instruments))];
  const noun = instruments.includes('drums') ? 'pattern' : 'diagram';
  const count = blocks.reduce((sum, block) => sum + blockLabels(block).length, 0);
  return (
    <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/30 p-3">
      {!open && (
        <div className="mb-3 space-y-2">
          {describedRows(blocks).map((row, index) => (
            <div key={index}>
              {row.description && <p className="text-sm leading-relaxed text-slate-300"><Inline text={row.description} /></p>}
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {row.labels.map((label, labelIndex) => (
                  <span key={`${label}-${labelIndex}`} className="rounded-lg bg-white/5 px-2 py-1 text-xs font-medium text-slate-400">{label}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}
          className="glass-btn shrink-0 px-3 py-1.5 text-xs font-semibold text-slate-100">
          {open ? `Hide ${noun}s` : `Show ${count === 1 ? noun : `${count} ${noun}s`}`}
        </button>
        <span className="text-[11px] uppercase tracking-[0.15em] text-slate-500">{instruments.join(' · ')}</span>
        {open && instruments.includes('guitar') && (
          <button type="button" onClick={() => setShowFretNumbers((value) => !value)} aria-pressed={showFretNumbers}
            className="glass-btn ml-auto px-3 py-1.5 text-xs font-semibold text-slate-100">
            {showFretNumbers ? 'Hide fret numbers' : 'Show fret numbers'}
          </button>
        )}
      </div>
      {open && blocks.map((block, index) => <Diagram key={index} block={block} />)}
    </div>
  );
}

const DIAGRAM_TYPES = ['shapes', 'pitches', 'voicings', 'arpeggio', 'scalemap', 'pattern'];
const isDiagram = (block) => DIAGRAM_TYPES.includes(block.type);

function Blocks({ blocks }) {
  // Merge consecutive diagram blocks into one group.
  const items = [];
  blocks.forEach((block) => {
    const last = items[items.length - 1];
    if (isDiagram(block) && last?.type === 'diagram-group') last.blocks.push(block);
    else if (isDiagram(block)) items.push({ type: 'diagram-group', blocks: [block] });
    else items.push(block);
  });

  return items.map((block, index) => {
    if (block.type === 'diagram-group') return <DiagramGroup key={index} blocks={block.blocks} />;
    if (block.type === 'circle') {
      return (
        <div key={index}>
          {block.description && <p className="mt-4 text-sm leading-relaxed text-slate-300"><Inline text={block.description} /></p>}
          <CircleOfFifths />
        </div>
      );
    }
    if (block.type === 'h3') {
      return (
        <h3 key={index} className="mt-9 text-lg font-bold tracking-tight text-white first:mt-0 md:text-[19px]">
          {block.text}
        </h3>
      );
    }
    if (block.type === 'callout') return <Callout key={index} label={block.label} text={block.text} />;
    if (block.type === 'p' && block.text.startsWith('Sources:')) return <Sources key={index} text={block.text} />;
    if (block.type === 'p') {
      return <p key={index} className="mt-3 max-w-[68ch] text-base leading-[1.75] text-[#d5dce6] md:text-[17px]"><Inline text={block.text} /></p>;
    }
    return <ListItems key={index} items={block.items} ordered={block.type === 'ol'} />;
  });
}

// Theory screen: browse the knowledge files by topic, search them, and read a topic.
export default function TheoryBrowser({ initialFile = PARSED_KNOWLEDGE[0].id }) {
  const [fileId, setFileId] = useState(initialFile);
  const [openTopic, setOpenTopic] = useState(null);
  const [query, setQuery] = useState('');
  const listScroll = useRef(0); // where the topic list was scrolled to, restored on Back

  const file = PARSED_KNOWLEDGE.find((item) => item.id === fileId);
  // Tell the feedback button which file and topic are on screen.
  useEffect(() => {
    setFeedbackTopic(openTopic === null ? file.title : `${file.title} › ${file.topics[openTopic].title}`);
    return () => setFeedbackTopic(null);
  }, [file, openTopic]);
  const needle = query.trim().toLowerCase();
  const visibleTopics = useMemo(() => file.topics
    .map((topic, index) => ({ topic, index }))
    .filter(({ topic }) => !needle || topicSearchText(topic).includes(needle)), [file, needle]);

  // Subgroups in the order they first appear in the file.
  const groups = useMemo(() => {
    const order = [];
    const byName = new Map();
    visibleTopics.forEach((entry) => {
      const name = entry.topic.group ?? 'Other';
      if (!byName.has(name)) {
        byName.set(name, []);
        order.push(name);
      }
      byName.get(name).push(entry);
    });
    return order.map((name) => ({ name, items: byName.get(name) }));
  }, [visibleTopics]);

  // A topic opens at its top; Back returns to the same place in the list.
  useLayoutEffect(() => {
    window.scrollTo({ top: openTopic === null ? listScroll.current : 0, behavior: 'instant' });
  }, [openTopic]);
  const openAt = (index) => { listScroll.current = window.scrollY; setOpenTopic(index); };

  if (openTopic !== null) {
    const topic = file.topics[openTopic];
    return (
      <article className="space-y-4">
        <button type="button" onClick={() => setOpenTopic(null)}
          className="glass-btn px-4 py-2.5 text-sm font-semibold text-slate-100">
          ← Back to {file.title}
        </button>
        <section className="reading p-5 md:p-10">
          {topic.group && (
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">{topic.group}</p>
          )}
          <h2 className="text-balance text-[26px] font-extrabold leading-tight tracking-tight text-white md:text-[34px]">{topic.title}</h2>
          <span className="mt-3 block h-1 w-14 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]" aria-hidden="true" />
          <div className="mt-5">
            <Blocks blocks={topic.blocks} />
          </div>
        </section>
      </article>
    );
  }

  return (
    <div className="space-y-4">
      <section className="glass p-4">
        <div className="flex flex-wrap gap-2">
          {PARSED_KNOWLEDGE.map((item) => (
            <button key={item.id} type="button" onClick={() => { setFileId(item.id); setQuery(''); }}
              aria-pressed={fileId === item.id}
              className="glass-btn px-4 py-2.5 text-sm font-semibold text-slate-100">
              {item.title}
            </button>
          ))}
        </div>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          placeholder={`Search ${file.title.toLowerCase()} topics`} aria-label="Search topics"
          className="field mt-3 w-full px-4 py-3 text-sm" />
      </section>

      {visibleTopics.length === 0 && (
        <p className="glass p-5 text-sm text-slate-300">No topic matches “{query}”.</p>
      )}
      {groups.map((group) => (
        <section key={group.name} className="space-y-2">
          <h2 className="px-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--accent)]">
            {group.name}
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {group.items.map(({ topic, index }) => (
              <button key={topic.title} type="button" onClick={() => openAt(index)}
                className="glass-btn px-4 py-4 text-left text-sm font-semibold text-slate-100">
                {topic.title}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
