import { midiToNote, noteToMidi } from './musicTheory.js';

// Open pedal of a Bb trumpet (about 117 Hz). Partial 2 is concert Bb3, written middle C.
export const TRUMPET_FUNDAMENTAL_MIDI = noteToMidi('Bb2');
export const TRUMPET_LOW_MIDI = TRUMPET_FUNDAMENTAL_MIDI;
export const TRUMPET_HIGH_MIDI = noteToMidi('C6');
export const MAX_TRUMPET_PARTIAL = 8;
export const PUMP_LEVELS = [0, 25, 50, 75, 100];
export const VALVE_SEMITONES = { 1: -2, 2: -1, 3: -3 };

// Grading, in cents: up to IN_TUNE counts as in tune; beyond WRONG it is a different note.
const IN_TUNE_CENTS = 10;
const WRONG_CENTS = 50;
// Below this error a player would not move a slide.
const IGNORE_CENTS = 7;
// Fingerings further out than this, even with the best slide position, are poor alternatives.
const USABLE_CENTS = 20;
// Cents by which a fully extended slide lowers the note. Approximate: real slides differ by model.
const SLIDE_1_CENTS = 40;
const SLIDE_3_CENTS = 50;

// How sharp each valve combination is, because the valve tubes were cut for one valve at a time.
const COMBINATION_CORRECTION = {
  '': 0,
  '1': 0,
  '2': 0,
  '3': 0,
  '1-2': 10,
  '1-3': 30,
  '2-3': 15,
  '1-2-3': 45,
};

const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export function formatTrumpetNote(midi) {
  const normalized = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  return `${FLAT_NAMES[normalized]}${octave}`;
}

export function getValveOffset(valves) {
  return valves.reduce((total, valve) => total + (VALVE_SEMITONES[valve] ?? 0), 0);
}

export function getValveCombinationCorrection(valves) {
  const key = [...valves].sort((a, b) => a - b).join('-');
  return COMBINATION_CORRECTION[key] ?? 0;
}

export function getPumpCorrection(valves, pump1, pump3) {
  const correction1 = valves.includes(1) ? (pump1 / 100) * SLIDE_1_CENTS : 0;
  const correction3 = valves.includes(3) ? (pump3 / 100) * SLIDE_3_CENTS : 0;
  return correction1 + correction3;
}

export function calculateTrumpetPitch({ partial, valves, pump1, pump3 }) {
  const valveOffset = getValveOffset(valves);
  const combinationCorrection = getValveCombinationCorrection(valves);
  const pumpCorrection = getPumpCorrection(valves, pump1, pump3);
  const frequency = 440
    * 2 ** ((TRUMPET_FUNDAMENTAL_MIDI - 69 + valveOffset) / 12)
    * partial
    * 2 ** ((combinationCorrection - pumpCorrection) / 1200);
  const exactMidi = 69 + 12 * Math.log2(frequency / 440);
  const nearestMidi = Math.round(exactMidi);

  return {
    frequency,
    exactMidi,
    nearestMidi,
    note: formatTrumpetNote(nearestMidi),
    centsFromTarget: (exactMidi - nearestMidi) * 100,
    combinationCorrection,
    pumpCorrection,
  };
}

// The slide position that tunes a fingering best. Slides can only lower a note, so a flat note
// keeps them closed. One slide is preferred to two when it gets the note in tune.
export function getBestSlides(partial, valves, targetMidi) {
  const errorOf = (pump1, pump3) => Math.abs(
    (calculateTrumpetPitch({ partial, valves, pump1, pump3 }).exactMidi - targetMidi) * 100,
  );
  if (errorOf(0, 0) <= IGNORE_CENTS) return { pump1: 0, pump3: 0 };
  const options = [];
  for (const pump1 of valves.includes(1) ? PUMP_LEVELS : [0]) {
    for (const pump3 of valves.includes(3) ? PUMP_LEVELS : [0]) {
      options.push({
        pump1, pump3,
        error: errorOf(pump1, pump3),
        slides: Number(pump1 > 0) + Number(pump3 > 0),
      });
    }
  }
  options.sort((x, y) => (
    Number(x.error > IGNORE_CENTS) - Number(y.error > IGNORE_CENTS)
    || (x.error <= IGNORE_CENTS ? x.slides - y.slides : 0)
    // Players use the 3rd slide whenever the 3rd valve is down.
    || (x.error <= IGNORE_CENTS && valves.includes(3) ? Number(x.pump1 > 0) - Number(y.pump1 > 0) : 0)
    || x.error - y.error
    || (x.pump1 + x.pump3) - (y.pump1 + y.pump3)
  ));
  return { pump1: options[0].pump1, pump3: options[0].pump3 };
}

// quality: 'optimal'    in tune, or as close as this fingering can get (within USABLE_CENTS)
//          'outOfTune'  right note, but the slides could bring it closer or the fingering is poor
//          'wrong'      another note
export function evaluateTrumpetConfiguration(configuration, targetMidi) {
  const result = calculateTrumpetPitch(configuration);
  const distanceCents = Math.abs((result.exactMidi - targetMidi) * 100);
  const idleSlides = (configuration.pump1 > 0 && !configuration.valves.includes(1))
    || (configuration.pump3 > 0 && !configuration.valves.includes(3));
  const bestSlides = getBestSlides(configuration.partial, configuration.valves, targetMidi);
  const bestPossibleCents = Math.abs(
    (calculateTrumpetPitch({ ...configuration, ...bestSlides }).exactMidi - targetMidi) * 100,
  );
  const inTune = distanceCents <= IN_TUNE_CENTS
    || (distanceCents <= USABLE_CENTS && distanceCents <= bestPossibleCents + 0.01);

  let quality = 'outOfTune';
  if (distanceCents > WRONG_CENTS) quality = 'wrong';
  else if (inTune && !idleSlides) quality = 'optimal';

  return {
    ...result,
    targetMidi,
    targetNote: formatTrumpetNote(targetMidi),
    distanceCents,
    idleSlides,
    bestSlides,
    bestPossibleCents,
    quality,
  };
}

const VALVE_COMBINATIONS = [
  [], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3],
];

// Standard fingerings first: tunable, not on the flat 7th partial, least valve tubing,
// and 1+2 rather than 3 alone.
function configurationPreference({ configuration, distanceCents }) {
  return [
    Number(distanceCents > USABLE_CENTS),
    Number(configuration.partial === 7),
    Math.abs(getValveOffset(configuration.valves)),
    Number(configuration.valves.length === 1 && configuration.valves[0] === 3),
  ];
}

function comparePreference(left, right) {
  const leftScore = configurationPreference(left);
  const rightScore = configurationPreference(right);
  const index = leftScore.findIndex((value, i) => value !== rightScore[i]);
  return index < 0 ? 0 : leftScore[index] - rightScore[index];
}

// Every distinct fingering of a note (partial and valves), each with its best slide position.
export function getTrumpetConfigurations(targetMidi, minPartial = 1, maxPartial = MAX_TRUMPET_PARTIAL) {
  const candidates = [];
  for (let partial = minPartial; partial <= maxPartial; partial += 1) {
    for (const valves of VALVE_COMBINATIONS) {
      // Compare semitones, not cents, so a sharp combination never counts as the note above.
      const open = calculateTrumpetPitch({ partial, valves: [], pump1: 0, pump3: 0 }).nearestMidi;
      if (open + getValveOffset(valves) !== targetMidi) continue;
      const configuration = { partial, valves, ...getBestSlides(partial, valves, targetMidi) };
      candidates.push({ ...evaluateTrumpetConfiguration(configuration, targetMidi), configuration });
    }
  }
  return candidates.sort(comparePreference);
}

export function getBestTrumpetConfiguration(targetMidi) {
  return getTrumpetConfigurations(targetMidi)[0] ?? null;
}

// Slides in words: "closed", "1st 25%", "1st 25% + 3rd 100%".
export function formatSlides({ pump1, pump3 }) {
  const parts = [pump1 > 0 && `1st ${pump1}%`, pump3 > 0 && `3rd ${pump3}%`].filter(Boolean);
  return parts.length ? parts.join(' + ') : 'closed';
}

export function formatTrumpetConfiguration(configuration) {
  const valves = configuration.valves.length ? configuration.valves.join('+') : 'open';
  const partial = configuration.partial === 1 ? 'pedal' : `partial ${configuration.partial}`;
  return `${partial}, valves ${valves}, slides ${formatSlides(configuration)}`;
}

// Notes that have a fingering on the instrument.
export function getReachableTrumpetTargets() {
  const targets = [];
  for (let midi = TRUMPET_LOW_MIDI; midi <= TRUMPET_HIGH_MIDI; midi += 1) {
    if (getBestTrumpetConfiguration(midi)) targets.push(midi);
  }
  return targets;
}

export function getRandomTrumpetTarget(previousMidi = null, offset = null) {
  const reachable = getReachableTrumpetTargets();
  if (previousMidi !== null && offset !== null) {
    const requested = previousMidi + offset;
    return reachable.includes(requested)
      ? requested
      : reachable.reduce((closest, candidate) =>
          Math.abs(candidate - requested) < Math.abs(closest - requested) ? candidate : closest,
        reachable[0]);
  }
  return reachable[Math.floor(Math.random() * reachable.length)];
}

export function getWrittenBbTrumpetMidi(concertMidi) {
  return concertMidi + 2;
}

export function getTrumpetQuestionText(targetMidi, bbNotation) {
  const displayMidi = bbNotation ? getWrittenBbTrumpetMidi(targetMidi) : targetMidi;
  return formatTrumpetNote(displayMidi);
}
