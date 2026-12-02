import { useEffect, useRef } from 'react';
import { TRUMPET_HIGH_MIDI, TRUMPET_LOW_MIDI } from '../utils/trumpetTheory';

const BLACK_PITCH_CLASSES = new Set([1, 3, 6, 8, 10]);

// Keyboard of the trumpet range with the target key lit and, optionally, a dot at the sounding pitch.
export default function TrumpetPiano({ targetMidi, producedMidi, showProducedNote, bbNotation, result }) {
  const scrollRef = useRef(null);
  const notationOffset = bbNotation ? 2 : 0;
  const firstMidi = TRUMPET_LOW_MIDI + notationOffset - 1;
  const lastMidi = TRUMPET_HIGH_MIDI + notationOffset + 1;
  const midiNotes = Array.from({ length: lastMidi - firstMidi + 1 }, (_, index) => firstMidi + index);
  const whiteNotes = midiNotes.filter((midi) => !BLACK_PITCH_CLASSES.has(midi % 12));
  const targetDisplayMidi = targetMidi + notationOffset;
  const targetIsInRange = targetDisplayMidi >= firstMidi && targetDisplayMidi <= lastMidi;

  // Keep the target key on screen when a new question appears on a narrow display.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    const whiteIndex = whiteNotes.filter((midi) => midi < targetDisplayMidi).length;
    container.scrollTo({ left: Math.max(0, whiteIndex * 32 - container.clientWidth / 2), behavior: 'smooth' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetDisplayMidi]);

  const getPitchPosition = (midi) => {
    const lowerWhiteIndex = whiteNotes.reduce((index, whiteMidi, whiteIndex) =>
      whiteMidi <= midi ? whiteIndex : index, 0);
    const lowerMidi = whiteNotes[lowerWhiteIndex];
    const upperMidi = whiteNotes[lowerWhiteIndex + 1] ?? lowerMidi;
    const fraction = upperMidi === lowerMidi ? 0 : (midi - lowerMidi) / (upperMidi - lowerMidi);
    return Math.max(4, Math.min(whiteNotes.length * 32 - 4, (lowerWhiteIndex + fraction) * 32 + 16));
  };

  return (
    <div ref={scrollRef} className="mb-5 overflow-x-auto overscroll-x-contain glass p-3">
      <div className="relative mx-auto h-24 min-w-fit" style={{ width: `${whiteNotes.length * 32}px` }}>
        <div className="absolute inset-x-0 bottom-0 flex h-20">
          {whiteNotes.map((midi) => (
            <div
              key={midi}
              className={[
                'relative h-full w-8 shrink-0 border-r border-slate-500/70',
                midi === targetDisplayMidi && targetIsInRange
                  ? 'z-[2] border-2 border-emerald-200 bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]'
                  : 'bg-slate-100',
              ].join(' ')}
            >
              {midi % 12 === 0 && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] text-slate-600">C{Math.floor(midi / 12) - 1}</span>
              )}
            </div>
          ))}
        </div>
        {midiNotes.filter((midi) => BLACK_PITCH_CLASSES.has(midi % 12)).map((midi) => {
          const whiteIndex = whiteNotes.filter((whiteMidi) => whiteMidi < midi).length;
          return (
            <div
              key={midi}
              className={[
                'absolute top-0 z-10 h-12 w-5 -translate-x-1/2 rounded-b border border-slate-950',
                midi === targetDisplayMidi
                  ? 'z-20 border-2 border-emerald-200 bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]'
                  : 'bg-slate-900',
              ].join(' ')}
              style={{ left: `${whiteIndex * 32}px` }}
            />
          );
        })}
        {showProducedNote && (
          <span
            className={[
              'absolute bottom-[-3px] z-20 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-slate-950',
              'transition-[left] duration-300 ease-out',
              result ? result.quality === 'wrong' ? 'bg-red-400' : 'bg-amber-300' : 'bg-cyan-300',
            ].join(' ')}
            style={{ left: `${getPitchPosition(producedMidi)}px` }}
            title="Produced pitch"
          />
        )}
      </div>
    </div>
  );
}
