import { useLayoutEffect, useRef } from 'react';
import Icon from './icons';
import { feedbackUrl, useFeedbackTopic } from '../utils/feedback';

export const INSTRUMENTS = [
  { id: 'guitar', label: 'Guitar' },
  { id: 'trumpet', label: 'Trumpet' },
  { id: 'piano', label: 'Piano' },
  { id: 'drums', label: 'Drums' },
  { id: 'earTraining', label: 'Ear Training' },
  { id: 'theory', label: 'Theory' },
];

const TRUMPET_MODES = ['Register & Intonation', 'Register Graph', 'Scale Fingering Chart', 'Interval Shift', 'Melodies'];
const DRUM_MODES = ['Patterns', 'Fills', 'Metronome'];
const PIANO_MODES = [
  'Guess the Note', 'Build Scale', 'Guess the Scale',
  'Recognize Chord', 'Build Chord', 'Recognize Interval', 'Build Interval', 'Chord Inversions',
  'Chord Builder',
];
const EAR_MODES = ['Interval Recognition', 'Diatonic Note Recognition', 'Chord Quality Recognition', 'Chord Inversion Recognition', 'Chord Relation Recognition'];

export function modesFor(instrument, guitarModes) {
  if (instrument === null) return [];
  if (instrument === 'guitar') return guitarModes;
  if (instrument === 'trumpet') return TRUMPET_MODES;
  if (instrument === 'piano') return PIANO_MODES;
  if (instrument === 'drums') return DRUM_MODES;
  if (instrument === 'theory') return [];
  return EAR_MODES;
}

// Keeps the selected chip or tab in view inside a horizontally scrolling row.
function useKeepInView(rowRef, key) {
  useLayoutEffect(() => {
    const row = rowRef.current;
    const on = row?.querySelector('[aria-pressed="true"]');
    if (!on) return;
    const left = on.offsetLeft;
    if (left < row.scrollLeft || left + on.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: left - 16, behavior: 'smooth' });
    }
  }, [rowRef, key]);
}

function ChipRow({ label, items, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex shrink-0 gap-1.5">
      {items.map((item) => (
        <button key={item} type="button" aria-pressed={value === item} onClick={() => onChange(item)} className="nav-chip">
          {item}
        </button>
      ))}
    </div>
  );
}

// Top navigation: instruments as pill tabs with a sliding highlight, then the instrument's modes
// (and, for guitar, difficulty and exercise) as a row of chips. Both rows scroll sideways on phones.
export default function HeaderSelector({
  instrument, mode, guitarModes, difficulty, difficulties, exercise, exercises,
  onHome, onInstrumentChange, onModeChange, onDifficultyChange, onExerciseChange,
}) {
  const headerRef = useRef(null);
  const tabsRef = useRef(null);
  const modesRef = useRef(null);
  const pillRef = useRef(null);
  const pillAt = useRef(null); // last { left, width } of the highlight
  const instrumentLabel = INSTRUMENTS.find((item) => item.id === instrument)?.label;
  const instrumentModes = modesFor(instrument, guitarModes);
  const showDifficulty = instrument === 'guitar' && difficulties?.length > 0;
  const showExercise = instrument === 'guitar' && exercises?.length > 0;
  const subtitle = [mode, showDifficulty ? difficulty : null, showExercise ? exercise : null].filter(Boolean).join(' · ');
  const theoryTopic = useFeedbackTopic();
  const where = [instrument === null ? 'Start screen' : instrumentLabel, instrument === null ? null : subtitle,
    instrument === 'theory' ? theoryTopic : null].filter(Boolean).join(' › ');

  // Slide the highlight under the selected instrument. It jumps to its new place and is then animated
  // back from the old one with a transform (FLIP), which the browser runs off the main thread,
  // so the slide stays smooth even while the new screen is being built.
  useLayoutEffect(() => {
    const place = (animate) => {
      const pill = pillRef.current;
      const on = tabsRef.current?.querySelector('[aria-pressed="true"]');
      if (!on) { pill.style.opacity = '0'; pillAt.current = null; return; }
      const next = { left: on.offsetLeft, width: on.offsetWidth };
      const from = pillAt.current;
      Object.assign(pill.style, { opacity: '1', width: `${next.width}px`, transform: `translateX(${next.left}px)` });
      pillAt.current = next;
      if (!animate || !from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      pill.animate([
        { transform: `translateX(${from.left}px) scaleX(${from.width / next.width})` },
        { transform: `translateX(${next.left}px) scaleX(1)` },
      ], { duration: 320, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
    };
    place(true);
    const observer = new ResizeObserver(() => place(false));
    observer.observe(tabsRef.current);
    return () => observer.disconnect();
  }, [instrument]);
  useKeepInView(tabsRef, instrument);
  useKeepInView(modesRef, `${instrument}${mode}${difficulty}${exercise}`);

  // Sticky panels further down the page sit just below the header.
  useLayoutEffect(() => {
    const header = headerRef.current;
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const hasChips = instrumentModes.length > 1 || showDifficulty || showExercise;
  return (
    <header ref={headerRef} className="header-fade sticky top-0 z-40 px-3 pb-2 pt-3 md:px-6">
      <nav aria-label="Instruments" className="nav-bar mx-auto flex max-w-7xl items-center gap-1 rounded-full p-1.5">
        <button type="button" onClick={onHome} aria-label="Instrument Learner, start screen"
          className="flex shrink-0 items-center gap-2 rounded-full py-1 pl-1 pr-1 font-bold text-white md:pr-3">
          <span className="brand-dot h-7 w-7 rounded-full" aria-hidden="true" />
          <span className="hidden whitespace-nowrap lg:inline">Instrument Learner</span>
        </button>
        <div ref={tabsRef} className="no-scrollbar relative flex min-w-0 flex-1 gap-0.5 overflow-x-auto">
          <span ref={pillRef} className="nav-pill" style={{ opacity: 0 }} aria-hidden="true" />
          {INSTRUMENTS.map((item) => {
            const on = item.id === instrument;
            return (
              <button key={item.id} type="button" aria-pressed={on} aria-label={item.label} title={item.label}
                onClick={() => onInstrumentChange(item.id)} className="nav-tab">
                <Icon name={item.id} className="h-[18px] w-[18px]" />
                <span className={on ? 'inline' : 'hidden md:inline'}>{item.label}</span>
              </button>
            );
          })}
        </div>
        <a href={feedbackUrl(where)} target="_blank" rel="noreferrer"
          onClick={(event) => { event.currentTarget.href = feedbackUrl(where); }}
          aria-label="Send feedback or a question (opens GitHub)" title="Send feedback or a question (opens GitHub, free account needed)"
          className="nav-tab shrink-0">
          <Icon name="feedback" className="h-[18px] w-[18px]" />
        </a>
      </nav>
      {hasChips && (
        <div ref={modesRef} className="no-scrollbar relative mx-auto mt-2 flex max-w-7xl items-center gap-1.5 overflow-x-auto px-1 pb-1">
          {instrumentModes.length > 1 && <ChipRow label="Mode" items={instrumentModes} value={mode} onChange={onModeChange} />}
          {showDifficulty && (
            <>
              <span className="mx-1 h-5 w-px shrink-0 bg-white/15" aria-hidden="true" />
              <ChipRow label="Difficulty" items={difficulties} value={difficulty} onChange={onDifficultyChange} />
            </>
          )}
          {showExercise && (
            <>
              <span className="mx-1 h-5 w-px shrink-0 bg-white/15" aria-hidden="true" />
              <ChipRow label="Exercise" items={exercises} value={exercise} onChange={onExerciseChange} />
            </>
          )}
        </div>
      )}
    </header>
  );
}
