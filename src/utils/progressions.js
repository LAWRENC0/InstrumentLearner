// Chord progressions for the piano Progressions exercise, written as Roman numerals and turned
// into correctly spelled chords in any key. Pure functions, no audio here.
//
// Tokens: I ii V7 ii° vii°7 I+ #I°7 V7/ii, and ">V" or ">vi", which moves the key to that degree
// (upper case = major, lower case = minor).

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const LETTER_PC = [0, 2, 4, 5, 7, 9, 11];
const STEPS = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10] };
const DEGREES = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii'];

// Keys whose chords stay readable (only a few chords need a double sharp).
export const KEYS = {
  major: ['C', 'G', 'D', 'A', 'E', 'B', 'F', 'Bb', 'Eb', 'Ab', 'Db'],
  minor: ['A', 'E', 'B', 'F#', 'C#', 'D', 'G', 'C', 'F', 'Bb'],
};

// Each tone of a chord: letters above the root, semitones above the root.
const QUALITIES = {
  major: { tones: [[0, 0], [2, 4], [4, 7]], suffix: '', label: 'major' },
  minor: { tones: [[0, 0], [2, 3], [4, 7]], suffix: 'm', label: 'minor' },
  dim: { tones: [[0, 0], [2, 3], [4, 6]], suffix: 'dim', label: 'diminished' },
  aug: { tones: [[0, 0], [2, 4], [4, 8]], suffix: 'aug', label: 'augmented' },
  dom7: { tones: [[0, 0], [2, 4], [4, 7], [6, 10]], suffix: '7', label: 'dominant 7' },
  dim7: { tones: [[0, 0], [2, 3], [4, 6], [6, 9]], suffix: 'dim7', label: 'diminished 7' },
};

export const LEVELS = [
  { value: 'key', label: 'In key' },
  { value: 'dominants', label: 'Dominants' },
  { value: 'links', label: 'Links' },
  { value: 'newKey', label: 'New key' },
];

const DIM_TIP = 'The diminished chord sits a half step below the next chord, so its root leads up into it.';
const AUG_TIP = 'Raising the fifth gives a note that climbs by half step into the next chord.';
const DOM_TIP = 'A secondary dominant is the dominant 7 a fifth above the chord it leads to. Its third pulls up a half step.';
const KEY_TIP = 'One chord belongs to both keys. The dominant 7 of the new key then confirms the change.';
const HOME_TIP = 'V leads home because its third is the note a half step below I.';

export const PROGRESSIONS = {
  key: [
    { type: 'major', chords: 'I V I', tip: HOME_TIP },
    { type: 'major', chords: 'I IV V I', tip: HOME_TIP },
    { type: 'major', chords: 'I ii V I', tip: 'ii and IV share two notes, so either one can prepare V.' },
    { type: 'major', chords: 'I vi IV V', tip: 'From I to vi, and from vi to IV, two notes stay and only one finger moves.' },
    { type: 'major', chords: 'I V vi IV', tip: 'V goes to vi instead of I: a deceptive move that keeps the music going.' },
    { type: 'major', chords: 'iii vi ii V I', tip: 'Every root falls by a fifth: the circle of fifths inside one key.' },
    { type: 'minor', chords: 'i V i', tip: 'In minor, V is major: the raised seventh degree leads home.' },
    { type: 'minor', chords: 'i iv V i', tip: 'In minor, V is major: the raised seventh degree leads home.' },
    { type: 'minor', chords: 'i ii° V i', tip: 'ii° prepares V in minor, as ii does in major.' },
    { type: 'minor', chords: 'i VII VI V', tip: 'The bass walks down the minor scale from i to V.' },
  ],
  dominants: [
    { type: 'major', chords: 'I V7/V V I', tip: DOM_TIP },
    { type: 'major', chords: 'I V7/ii ii V7 I', tip: DOM_TIP },
    { type: 'major', chords: 'I V7/vi vi IV', tip: DOM_TIP },
    { type: 'major', chords: 'I V7/IV IV V7 I', tip: 'I becomes V7/IV by adding one note: the seventh, lowered a half step from the scale.' },
    { type: 'major', chords: 'I V7/iii iii IV', tip: DOM_TIP },
    { type: 'major', chords: 'V7/vi V7/ii V7/V V7 I', tip: 'A chain of dominants: each one leads to the next, a fifth lower.' },
    { type: 'minor', chords: 'i V7/iv iv V7 i', tip: DOM_TIP },
    { type: 'minor', chords: 'i V7/VI VI V7 i', tip: DOM_TIP },
  ],
  links: [
    { type: 'major', chords: 'I #I°7 ii V7', tip: DIM_TIP },
    { type: 'major', chords: 'ii #ii°7 iii vi', tip: DIM_TIP },
    { type: 'major', chords: 'IV #IV°7 V7 I', tip: DIM_TIP },
    { type: 'major', chords: 'I V #V°7 vi', tip: DIM_TIP },
    { type: 'major', chords: 'I I+ IV V7', tip: AUG_TIP },
    { type: 'major', chords: 'I I+ vi IV', tip: AUG_TIP },
    { type: 'major', chords: 'ii V+ I', tip: AUG_TIP },
    { type: 'minor', chords: 'i vii°7 i', tip: DIM_TIP },
    { type: 'minor', chords: 'iv #iv°7 V i', tip: DIM_TIP },
  ],
  newKey: [
    { type: 'major', chords: 'I vi >V V7 I', tip: KEY_TIP },
    { type: 'major', chords: 'I ii >IV V7 I', tip: KEY_TIP },
    { type: 'major', chords: 'I ii >vi V7 i', tip: KEY_TIP },
    { type: 'minor', chords: 'i iv >III V7 I', tip: KEY_TIP },
    { type: 'minor', chords: 'i VI >VI V7 I', tip: KEY_TIP },
  ],
};

const mod = (value, size) => ((value % size) + size) % size;

// A note as { letter: 0-6, pc: 0-11 }; its name uses as many sharps or flats as the letter needs.
function noteName({ letter, pc }) {
  const shift = mod(pc - LETTER_PC[letter] + 6, 12) - 6;
  return LETTERS[letter] + (shift < 0 ? 'b'.repeat(-shift) : '#'.repeat(shift));
}
const parseTonic = (name) => {
  const letter = LETTERS.indexOf(name[0]);
  return { letter, pc: mod(LETTER_PC[letter] + (name[1] === '#' ? 1 : name[1] === 'b' ? -1 : 0), 12) };
};
const above = (note, letters, semitones) => ({ letter: mod(note.letter + letters, 7), pc: mod(note.pc + semitones, 12) });

const isMajorNumeral = (numeral) => numeral === numeral.toUpperCase();
function degreeNote(numeral, key) {
  const degree = DEGREES.indexOf(numeral.toLowerCase());
  return above(key, degree, STEPS[key.type][degree]);
}

function buildChord(token, key) {
  const [, sharp, numeral, mark = '', target] = /^(#?)([iIvV]+)(°7|°|\+|7)?(?:\/([iIvV]+))?$/.exec(token);
  let root;
  if (target) root = above(degreeNote(target, key), 4, 7); // a fifth above the chord it leads to
  else {
    root = degreeNote(numeral, key);
    // In minor, vii° stands on the raised seventh degree.
    const raised = sharp || (key.type === 'minor' && numeral === 'vii' && mark.startsWith('°'));
    if (raised) root = { ...root, pc: mod(root.pc + 1, 12) };
  }
  const quality = { '°7': 'dim7', '°': 'dim', '+': 'aug', 7: 'dom7' }[mark] ?? (isMajorNumeral(numeral) ? 'major' : 'minor');
  const { tones, suffix, label } = QUALITIES[quality];
  const notes = tones.map(([letters, semitones]) => above(root, letters, semitones));
  const scale = STEPS[key.type].map((step, degree) => above(key, degree, step));
  const keyPcs = scale.map((note) => note.pc);
  return {
    numeral: token.replace('#', '♯'),
    name: noteName(root) + suffix,
    hint: target ? `the dominant 7 that leads to ${target}` : label,
    keyName: `${noteName(key)} ${key.type}`,
    pcs: notes.map((note) => note.pc),
    scaleNames: new Map(scale.map((note) => [note.pc, noteName(note)])), // how this key spells its notes
    noteNames: new Map(notes.map((note) => [note.pc, noteName(note)])),
    outside: notes.filter((note) => !keyPcs.includes(note.pc)).map(noteName),
  };
}

// The chords of a progression in a key: [{ numeral, name, hint, keyName, pcs, noteNames, outside }].
export function buildProgression({ type, chords }, tonicName) {
  let key = { ...parseTonic(tonicName), type };
  const steps = [];
  chords.split(' ').forEach((token) => {
    if (token[0] === '>') {
      key = { ...degreeNote(token.slice(1), key), type: isMajorNumeral(token.slice(1)) ? 'major' : 'minor' };
    } else steps.push(buildChord(token, key));
  });
  return steps;
}

const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

export function createProgression(level) {
  const progression = randomItem(PROGRESSIONS[level]);
  return { steps: buildProgression(progression, randomItem(KEYS[progression.type])), tip: progression.tip };
}
