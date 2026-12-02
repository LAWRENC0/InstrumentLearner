// Melodies and licks for the trumpet Melodies mode, in written B-flat trumpet pitch (MIDI numbers).
// Public-domain and traditional tunes were converted from the engraved scores named in `source`
// (note order only; rhythm is left out on purpose). Practice patterns were written for this app.
// level is computed from range, leap size, length, chromatic notes and height.
export const TRUMPET_MELODIES = [
  {
    title: "Symphony No. 5, opening (Beethoven)", kind: 'Melody', level: 'Easy', tonic: 0, mode: 'minor',
    source: "Wikipedia: Symphony No. 5 (Beethoven)", url: "https://en.wikipedia.org/wiki/Symphony_No._5_(Beethoven)",
    notes: [67, 67, 67, 63, 65, 65, 65, 62],
  },
  {
    title: "Symphony No. 40, opening (Mozart)", kind: 'Melody', level: 'Easy', tonic: 7, mode: 'minor',
    source: "Wikipedia: Symphony No. 40 (Mozart)", url: "https://en.wikipedia.org/wiki/Symphony_No._40_(Mozart)",
    notes: [63, 62, 62, 63, 62, 62, 63, 62, 62, 70, 70, 69, 67, 67, 65, 63, 63, 62, 60, 60],
  },
  {
    title: "Aura Lea", kind: 'Melody', level: 'Easy', tonic: 7, mode: 'major',
    source: "Wikipedia: Aura Lea", url: "https://en.wikipedia.org/wiki/Aura_Lea",
    notes: [62, 67, 66, 67, 69, 64, 69, 67, 66, 64, 66, 67, 62, 67, 66, 67, 69, 64, 69, 67, 66, 64, 66, 67],
  },
  {
    title: "Twinkle, Twinkle, Little Star", kind: 'Melody', level: 'Easy', tonic: 0, mode: 'major',
    source: "Wikipedia: Twinkle, Twinkle, Little Star", url: "https://en.wikipedia.org/wiki/Twinkle,_Twinkle,_Little_Star",
    notes: [60, 60, 67, 67, 69, 69, 67, 65, 65, 64, 64, 62, 62, 60, 67, 67, 65, 65, 64, 64, 62, 67, 67, 65, 65, 64, 64, 62, 60, 60, 67, 67, 69, 69, 67, 65, 65, 64, 64, 62, 62, 60],
  },
  {
    title: "Symphony No. 7, first theme (Beethoven)", kind: 'Melody', level: 'Easy', tonic: 9, mode: 'major',
    source: "Wikipedia: Symphony No. 7 (Beethoven)", url: "https://en.wikipedia.org/wiki/Symphony_No._7_(Beethoven)",
    notes: [76, 74, 73, 74, 66, 68, 69, 69, 69, 71, 73, 73, 71, 71, 73, 74, 76, 74, 73, 74, 66, 68, 69, 69, 69, 69, 73, 71, 69],
  },
  {
    title: "When the Saints Go Marching In", kind: 'Melody', level: 'Easy', tonic: 7, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [67, 71, 72, 74, 67, 71, 72, 74, 67, 71, 72, 74, 71, 67, 71, 69, 71, 69, 67, 67, 71, 74, 74, 72, 71, 72, 74, 71, 67, 69, 67],
  },
  {
    title: "Dies irae (chant)", kind: 'Melody', level: 'Easy', tonic: 2, mode: 'minor',
    source: "Wikipedia: Dies irae", url: "https://en.wikipedia.org/wiki/Dies_irae",
    notes: [65, 64, 65, 62, 64, 60, 62, 62, 65, 65, 67, 65, 64, 62, 60, 64, 65, 64, 62, 57, 60, 62, 62, 62, 60, 64, 65, 64, 62],
  },
  {
    title: "Hava Nagila", kind: 'Melody', level: 'Easy', tonic: 2, mode: 'phrygian dominant',
    source: "Wikipedia: Hava Nagila", url: "https://en.wikipedia.org/wiki/Hava_Nagila",
    notes: [62, 62, 66, 63, 62, 66, 66, 69, 67, 66, 67, 67, 70, 69, 67, 66, 63, 62, 63, 62, 66, 66, 63, 62, 62, 62, 63, 63, 62, 60, 60, 60, 60, 63, 62, 60, 60, 67, 66, 63, 62, 63, 62],
  },
  {
    title: "Oh! Susanna", kind: 'Melody', level: 'Easy', tonic: 7, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [67, 69, 71, 74, 74, 76, 74, 71, 67, 69, 71, 71, 69, 67, 69, 67, 69, 71, 74, 74, 76, 74, 71, 67, 69, 71, 71, 69, 69, 67, 72, 72, 76, 76, 76, 76, 74, 74, 71, 67, 69, 67, 69, 71, 74, 74, 76, 74, 71, 67, 69, 71, 71, 69, 69, 67],
  },
  {
    title: "Ode to Joy (Beethoven)", kind: 'Melody', level: 'Easy', tonic: 7, mode: 'major',
    source: "Wikipedia: Ode to Joy", url: "https://en.wikipedia.org/wiki/Ode_to_Joy",
    notes: [71, 71, 72, 74, 74, 72, 71, 69, 67, 67, 69, 71, 71, 69, 69, 71, 71, 72, 74, 74, 72, 71, 69, 67, 67, 69, 71, 69, 67, 67, 69, 69, 71, 67, 69, 71, 72, 71, 67, 69, 71, 72, 71, 69, 67, 69, 62, 71, 71, 72, 74, 74, 72, 71, 69, 67, 67, 69, 71, 69, 67, 67],
  },
  {
    title: "John Brown's Body", kind: 'Melody', level: 'Easy', tonic: 2, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [66, 67, 69, 69, 69, 67, 66, 69, 74, 76, 78, 78, 78, 76, 74, 74, 69, 71, 69, 71, 73, 74, 76, 74, 71, 69, 71, 69, 67, 66, 66, 67, 69, 69, 69, 67, 66, 69, 74, 76, 78, 78, 78, 76, 74, 74, 74, 76, 76, 74, 73, 74, 74, 74, 74, 74],
  },
  {
    title: "Frère Jacques", kind: 'Melody', level: 'Easy', tonic: 5, mode: 'major',
    source: "Wikipedia: Frère Jacques", url: "https://en.wikipedia.org/wiki/Fr%C3%A8re_Jacques",
    notes: [65, 67, 69, 65, 65, 67, 69, 65, 69, 70, 72, 69, 70, 72, 72, 74, 72, 70, 69, 65, 72, 74, 72, 70, 69, 65, 65, 60, 65, 65, 60, 65],
  },
  {
    title: "Amazing Grace", kind: 'Melody', level: 'Easy', tonic: 7, mode: 'major',
    source: "Wikipedia: Amazing Grace", url: "https://en.wikipedia.org/wiki/Amazing_Grace",
    notes: [62, 67, 71, 67, 71, 69, 67, 64, 62, 62, 67, 71, 67, 71, 69, 74, 71, 74, 71, 74, 71, 67, 62, 64, 67, 67, 64, 62, 62, 67, 71, 67, 71, 69, 67],
  },
  {
    title: "1-2-3-5 cell", kind: 'Lick', level: 'Easy', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [60, 62, 64, 67, 64, 62, 60],
  },
  {
    title: "The Lick", kind: 'Lick', level: 'Easy', tonic: 2, mode: 'minor',
    source: "Wikipedia: The Lick", url: "https://en.wikipedia.org/wiki/The_Lick",
    notes: [62, 64, 65, 67, 64, 60, 62],
  },
  {
    title: "ii-V-I arpeggio and scale (Dm7 G7 Cmaj7)", kind: 'Lick', level: 'Easy', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [62, 65, 69, 72, 71, 69, 67, 65, 64],
  },
  {
    title: "Major pentatonic run", kind: 'Lick', level: 'Easy', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [60, 62, 64, 67, 69, 72, 69, 67, 64, 62, 60],
  },
  {
    title: "Minor pentatonic run", kind: 'Lick', level: 'Easy', tonic: 9, mode: 'minor',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [69, 72, 74, 76, 79, 76, 74, 72, 69],
  },
  {
    title: "Thirds through the scale", kind: 'Lick', level: 'Easy', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [60, 64, 62, 65, 64, 67, 65, 69, 67, 71, 69, 72, 71, 74, 72],
  },
  {
    title: "Blues scale descent", kind: 'Lick', level: 'Easy', tonic: 0, mode: 'blues',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [72, 70, 67, 66, 65, 63, 60],
  },
  {
    title: "Eine kleine Nachtmusik, opening (Mozart)", kind: 'Melody', level: 'Medium', tonic: 7, mode: 'major',
    source: "Wikipedia: Eine kleine Nachtmusik", url: "https://en.wikipedia.org/wiki/Eine_kleine_Nachtmusik",
    notes: [67, 62, 67, 62, 67, 62, 67, 71, 74, 72, 69, 72, 69, 72, 69, 66, 69, 62],
  },
  {
    title: "Assembly (bugle call)", kind: 'Melody', level: 'Medium', tonic: 0, mode: 'major',
    source: "Wikipedia: Assembly (bugle call)", url: "https://en.wikipedia.org/wiki/Assembly_(bugle_call)",
    notes: [67, 67, 72, 67, 72, 76, 72, 72, 72, 76, 72, 76, 79, 76, 72, 76, 79, 76, 72, 67, 67, 67, 72, 72, 72, 72],
  },
  {
    title: "Lullaby (Brahms)", kind: 'Melody', level: 'Medium', tonic: 3, mode: 'major',
    source: "Wikipedia: Brahms's Lullaby", url: "https://en.wikipedia.org/wiki/Brahms's_Lullaby",
    notes: [67, 67, 70, 67, 67, 70, 67, 70, 75, 74, 72, 72, 70, 65, 67, 68, 65, 65, 67, 68, 65, 68, 74, 72, 70, 74, 75, 63, 63, 75, 72, 68, 70, 67, 63, 68, 70, 72, 70, 63, 63, 75, 72, 68, 70, 67, 63, 68, 67, 65, 63],
  },
  {
    title: "Cock of the North", kind: 'Melody', level: 'Medium', tonic: 9, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [64, 62, 61, 62, 61, 61, 59, 57, 57, 61, 64, 66, 64, 61, 62, 61, 61, 59, 57, 59, 61, 59, 59, 64, 62, 61, 62, 61, 61, 59, 57, 57, 61, 64, 66, 64, 61, 61, 59, 61, 59, 57, 57, 64, 66, 68, 69, 64, 66, 64, 69, 64, 66, 64, 61, 62, 61, 61, 59, 57, 59, 61, 62, 64, 66, 68, 69, 64, 66, 64, 69, 64, 66, 64, 61, 61, 59, 61, 59, 57, 57],
  },
  {
    title: "Scarborough Fair (Sharp version)", kind: 'Melody', level: 'Medium', tonic: 7, mode: 'minor',
    source: "Wikipedia: Scarborough Fair (ballad)", url: "https://en.wikipedia.org/wiki/Scarborough_Fair_(ballad)",
    notes: [67, 69, 67, 65, 67, 69, 70, 72, 70, 69, 67, 69, 70, 69, 67, 67, 70, 72, 74, 67, 74, 74, 76, 74, 72, 74, 67, 67, 65, 67, 69, 70, 72, 70, 69, 69, 67, 62, 64, 66, 67],
  },
  {
    title: "Auld Lang Syne", kind: 'Melody', level: 'Medium', tonic: 5, mode: 'major',
    source: "Wikipedia: Auld Lang Syne", url: "https://en.wikipedia.org/wiki/Auld_Lang_Syne",
    notes: [60, 65, 65, 65, 69, 67, 65, 67, 69, 65, 65, 69, 72, 74, 74, 72, 69, 69, 65, 67, 65, 67, 69, 65, 62, 62, 60, 65, 74, 72, 69, 69, 65, 67, 65, 67, 74, 72, 69, 69, 72, 74, 74, 72, 69, 69, 65, 67, 65, 67, 69, 65, 62, 62, 60, 65],
  },
  {
    title: "God Rest You Merry, Gentlemen", kind: 'Melody', level: 'Medium', tonic: 4, mode: 'minor',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [64, 64, 71, 71, 69, 67, 66, 64, 62, 64, 66, 67, 69, 71, 64, 64, 71, 71, 69, 67, 66, 64, 62, 64, 66, 67, 69, 71, 71, 72, 69, 71, 72, 74, 76, 71, 69, 67, 64, 66, 67, 69, 67, 69, 71, 72, 71, 71, 69, 67, 66, 64, 67, 66, 64, 69, 67, 69, 71, 72, 74, 76, 71, 69, 67, 66, 64],
  },
  {
    title: "Minuet in G (Petzold)", kind: 'Melody', level: 'Medium', tonic: 7, mode: 'major',
    source: "Wikipedia: Minuets in G major and G minor", url: "https://en.wikipedia.org/wiki/Minuets_in_G_major_and_G_minor",
    notes: [74, 67, 69, 71, 72, 74, 67, 67, 76, 72, 74, 76, 78, 79, 67, 67, 72, 74, 72, 71, 69, 71, 72, 71, 69, 67, 66, 67, 69, 71, 67, 69],
  },
  {
    title: "In the Hall of the Mountain King (Grieg)", kind: 'Melody', level: 'Medium', tonic: 11, mode: 'minor',
    source: "Wikipedia: In the Hall of the Mountain King", url: "https://en.wikipedia.org/wiki/In_the_Hall_of_the_Mountain_King",
    notes: [59, 61, 62, 64, 66, 62, 66, 65, 61, 65, 64, 60, 64, 59, 61, 62, 64, 66, 62, 66, 71, 69, 66, 62, 66, 69],
  },
  {
    title: "La Cucaracha", kind: 'Melody', level: 'Medium', tonic: 5, mode: 'major',
    source: "Wikipedia: La Cucaracha", url: "https://en.wikipedia.org/wiki/La_Cucaracha",
    notes: [60, 60, 60, 65, 69, 60, 60, 60, 65, 69, 65, 65, 64, 64, 62, 62, 60, 60, 60, 60, 64, 67, 60, 60, 60, 64, 67, 72, 74, 72, 70, 69, 67, 65, 60, 60, 65, 65, 69, 69, 72, 69, 72, 74, 72, 70, 69, 72, 70, 67, 60, 60, 64, 64, 67, 67, 70, 67, 72, 74, 72, 70, 69, 67, 69, 65],
  },
  {
    title: "Turkish March, opening (Mozart)", kind: 'Melody', level: 'Medium', tonic: 9, mode: 'minor',
    source: "Wikipedia: Piano Sonata No. 11 (Mozart)", url: "https://en.wikipedia.org/wiki/Piano_Sonata_No._11_(Mozart)",
    notes: [59, 57, 56, 57, 60, 62, 60, 59, 60, 64, 65, 64, 63, 64, 71, 69, 68, 69, 71, 69, 68, 69, 72],
  },
  {
    title: "Taps (bugle call)", kind: 'Melody', level: 'Medium', tonic: 0, mode: 'major',
    source: "Traditional; note set and length as on Wikipedia", url: "https://en.wikipedia.org/wiki/Taps_(bugle_call)",
    notes: [67, 67, 72, 67, 72, 76, 67, 72, 76, 67, 72, 76, 67, 72, 76, 72, 76, 79, 76, 72, 67, 67, 67, 72],
  },
  {
    title: "Korobeiniki", kind: 'Melody', level: 'Medium', tonic: 9, mode: 'minor',
    source: "Wikipedia: Korobeiniki", url: "https://en.wikipedia.org/wiki/Korobeiniki",
    notes: [64, 68, 71, 68, 64, 69, 72, 76, 74, 72, 71, 72, 74, 76, 72, 69, 69, 77, 79, 81, 79, 77, 76, 77, 76, 74, 72, 71, 72, 74, 76, 72, 69, 69],
  },
  {
    title: "Bebop dominant descent (G7)", kind: 'Lick', level: 'Medium', tonic: 7, mode: 'mixolydian',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [79, 78, 77, 76, 74, 72, 71, 69, 67],
  },
  {
    title: "Enclosures around the C triad", kind: 'Lick', level: 'Medium', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [62, 59, 60, 65, 63, 64, 69, 66, 67, 64, 60],
  },
  {
    title: "Guide tones of a ii-V-I (Dm7 G7 Cmaj7)", kind: 'Lick', level: 'Medium', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [65, 72, 65, 71, 64, 71, 72],
  },
  {
    title: "ii-V-I with tritone substitute (Dm7 Db7 Cmaj7)", kind: 'Lick', level: 'Medium', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [62, 65, 69, 72, 71, 68, 65, 61, 60, 64, 67, 71, 72],
  },
  {
    title: "Triad inversions, broken", kind: 'Lick', level: 'Medium', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [60, 64, 67, 64, 67, 72, 67, 72, 76, 72, 67, 64, 60],
  },
  {
    title: "Altered dominant to minor (G7alt Cm)", kind: 'Lick', level: 'Medium', tonic: 0, mode: 'minor',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [71, 68, 67, 63, 61, 59, 61, 63, 65, 67, 68, 67, 72],
  },
  {
    title: "Für Elise, opening (Beethoven)", kind: 'Melody', level: 'Hard', tonic: 9, mode: 'minor',
    source: "Wikipedia: Für Elise", url: "https://en.wikipedia.org/wiki/Für_Elise",
    notes: [76, 75, 76, 75, 76, 71, 74, 72, 69, 60, 64, 69, 71, 64, 68, 71, 72, 64, 76, 75, 76, 75, 76, 71, 74, 72],
  },
  {
    title: "Keel Row", kind: 'Melody', level: 'Hard', tonic: 9, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [76, 74, 73, 69, 73, 74, 71, 74, 73, 69, 73, 71, 68, 64, 74, 73, 69, 73, 74, 71, 74, 73, 69, 71, 68, 69, 69, 71, 73, 76, 76, 81, 78, 76, 74, 73, 69, 73, 71, 68, 64, 74, 73, 76, 76, 81, 78, 76, 74, 73, 69, 71, 68, 69],
  },
  {
    title: "Swallowtail", kind: 'Melody', level: 'Hard', tonic: 4, mode: 'minor',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [64, 66, 67, 64, 64, 71, 64, 64, 67, 64, 64, 71, 69, 67, 66, 62, 62, 69, 62, 62, 74, 73, 74, 69, 67, 66, 67, 64, 64, 71, 64, 64, 67, 64, 64, 71, 73, 74, 73, 74, 69, 67, 66, 67, 64, 64, 64, 71, 71, 73, 74, 76, 78, 76, 78, 76, 74, 71, 71, 73, 74, 76, 78, 76, 74, 71, 74, 71, 73, 74, 76, 78, 76, 78, 76, 74, 71, 74, 73, 74, 69, 67, 66, 67, 64, 64, 64],
  },
  {
    title: "Turkey in the Straw", kind: 'Melody', level: 'Hard', tonic: 7, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [71, 69, 67, 66, 67, 69, 67, 59, 60, 62, 64, 62, 59, 62, 67, 69, 71, 71, 71, 69, 67, 69, 71, 69, 69, 71, 69, 67, 66, 67, 69, 67, 59, 60, 62, 64, 62, 59, 62, 67, 69, 71, 74, 76, 74, 71, 67, 69, 71, 69, 67, 69, 71, 74, 71, 74, 74, 71, 74, 71, 74, 72, 76, 72, 76, 76, 72, 76, 72, 76, 78, 79, 79, 74, 74, 71, 74, 71, 69, 67, 69, 71, 74, 76, 74, 71, 67, 69, 71, 69, 67],
  },
  {
    title: "Londonderry Air (Danny Boy tune)", kind: 'Melody', level: 'Hard', tonic: 3, mode: 'major',
    source: "Wikipedia: Londonderry Air", url: "https://en.wikipedia.org/wiki/Londonderry_Air",
    notes: [62, 63, 65, 67, 65, 67, 72, 70, 67, 65, 63, 60, 63, 67, 68, 70, 72, 70, 67, 63, 67, 65, 62, 63, 65, 67, 65, 67, 72, 70, 67, 65, 63, 60, 59, 60, 62, 63, 65, 67, 68, 67, 65, 63, 65, 63, 70, 72, 74, 75, 74, 74, 72, 70, 67, 70, 67, 63, 70, 72, 74, 75, 74, 74, 72, 70, 67, 65, 70, 70, 70, 79, 77, 77, 75, 72, 75, 70, 67, 63, 62, 63, 65, 67, 72, 70, 67, 65, 63, 60, 62, 63],
  },
  {
    title: "Soldiers' Joy", kind: 'Melody', level: 'Hard', tonic: 2, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [66, 67, 69, 66, 62, 66, 69, 66, 62, 66, 69, 74, 74, 73, 71, 69, 66, 62, 66, 69, 66, 62, 66, 67, 64, 64, 66, 67, 69, 66, 62, 66, 69, 66, 62, 66, 69, 74, 74, 79, 78, 81, 78, 74, 76, 79, 76, 73, 76, 74, 74, 74, 76, 78, 78, 74, 78, 81, 79, 78, 76, 76, 73, 76, 79, 78, 76, 78, 78, 74, 78, 81, 79, 78, 76, 74, 73, 71, 69, 74, 76, 78, 74, 78, 74, 78, 81, 79, 78, 76, 73, 76, 73, 76, 79, 78, 76, 78, 81, 78, 74, 76, 79, 76, 73, 76, 74, 74],
  },
  {
    title: "Morpeth Rant", kind: 'Melody', level: 'Hard', tonic: 2, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [69, 74, 69, 67, 66, 62, 66, 69, 71, 67, 71, 74, 73, 69, 73, 76, 78, 78, 74, 79, 78, 76, 74, 73, 76, 76, 69, 74, 69, 67, 66, 62, 66, 69, 71, 67, 71, 74, 73, 69, 73, 76, 78, 78, 74, 79, 78, 76, 74, 69, 74, 74, 78, 76, 74, 78, 81, 78, 74, 78, 81, 78, 79, 78, 76, 78, 79, 76, 78, 79, 78, 76, 74, 73, 74, 76, 79, 78, 76, 78, 79, 78, 78, 74, 78, 81, 78, 74, 78, 81, 78, 79, 78, 76, 78, 79, 76, 78, 79, 78, 76, 74, 73, 76, 81, 79, 78, 74, 74],
  },
  {
    title: "Fisher's Hornpipe", kind: 'Melody', level: 'Hard', tonic: 2, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [69, 71, 73, 74, 69, 66, 69, 67, 71, 69, 67, 66, 69, 66, 69, 67, 71, 69, 67, 66, 62, 66, 62, 67, 64, 67, 64, 66, 62, 66, 62, 64, 69, 69, 71, 73, 74, 69, 66, 69, 67, 71, 69, 67, 66, 69, 66, 69, 67, 71, 69, 67, 66, 69, 74, 69, 78, 76, 74, 73, 74, 78, 74, 73, 74, 76, 73, 69, 73, 76, 73, 79, 76, 78, 74, 69, 74, 78, 74, 81, 78, 76, 73, 69, 73, 76, 73, 79, 78, 76, 74, 73, 71, 69, 69, 71, 67, 62, 67, 71, 67, 74, 71, 69, 66, 62, 66, 69, 66, 74, 69, 71, 74, 73, 71, 69, 67, 66, 64, 62, 66, 62],
  },
  {
    title: "Irish Washerwoman", kind: 'Melody', level: 'Hard', tonic: 7, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [74, 72, 71, 67, 67, 62, 67, 67, 71, 67, 71, 74, 72, 71, 72, 69, 69, 64, 69, 69, 72, 69, 72, 76, 74, 72, 71, 67, 67, 62, 67, 67, 71, 67, 71, 74, 72, 71, 72, 71, 72, 69, 74, 72, 71, 67, 67, 67, 79, 79, 74, 79, 79, 74, 79, 79, 74, 79, 83, 81, 79, 78, 74, 78, 78, 74, 78, 78, 74, 78, 81, 79, 78, 76, 79, 79, 74, 79, 79, 72, 79, 79, 71, 79, 71, 72, 71, 72, 69, 74, 72, 71, 67, 67, 67],
  },
  {
    title: "Harvest Home", kind: 'Melody', level: 'Hard', tonic: 2, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [69, 66, 62, 69, 66, 69, 62, 69, 66, 69, 74, 76, 78, 76, 74, 73, 71, 69, 76, 69, 78, 69, 79, 69, 78, 69, 76, 74, 73, 71, 69, 67, 66, 64, 62, 69, 66, 69, 62, 69, 66, 69, 74, 76, 78, 76, 74, 73, 71, 69, 76, 69, 78, 69, 79, 76, 73, 76, 74, 78, 74, 73, 74, 76, 69, 69, 69, 69, 78, 69, 69, 69, 69, 79, 69, 69, 69, 69, 78, 69, 69, 69, 69, 76, 69, 78, 69, 79, 69, 78, 69, 76, 78, 76, 74, 73, 71, 69, 71, 69, 67, 66, 64, 62, 69, 66, 69, 62, 69, 66, 69, 74, 76, 78, 76, 74, 73, 71, 69, 76, 69, 78, 69, 79, 76, 73, 76, 74, 78, 74],
  },
  {
    title: "Sailor's Hornpipe", kind: 'Melody', level: 'Hard', tonic: 7, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [79, 78, 79, 67, 67, 74, 72, 71, 74, 79, 79, 83, 81, 79, 81, 69, 69, 69, 67, 66, 69, 74, 74, 76, 78, 79, 78, 76, 74, 76, 74, 72, 71, 72, 71, 69, 67, 67, 66, 64, 62, 64, 67, 66, 69, 67, 71, 69, 72, 71, 67, 67, 74, 72, 71, 74, 79, 74, 71, 74, 79, 74, 76, 72, 72, 76, 74, 73, 76, 81, 76, 73, 76, 81, 76, 78, 74, 74, 71, 72, 76, 76, 74, 72, 71, 72, 71, 69, 67, 67, 66, 64, 62, 64, 67, 66, 69, 67, 71, 69, 72, 71, 67, 67],
  },
  {
    title: "Devil Among the Tailors", kind: 'Melody', level: 'Hard', tonic: 9, mode: 'major',
    source: "Nottingham Music Database (traditional)", url: "https://github.com/jukedeck/nottingham-dataset",
    notes: [76, 80, 81, 76, 80, 81, 76, 80, 81, 76, 81, 78, 76, 74, 73, 74, 78, 71, 78, 74, 78, 71, 78, 74, 78, 83, 81, 80, 76, 78, 80, 81, 76, 80, 81, 76, 80, 81, 76, 81, 78, 76, 74, 73, 74, 76, 78, 74, 76, 73, 71, 69, 64, 68, 69, 76, 74, 73, 76, 69, 76, 73, 76, 69, 76, 73, 76, 81, 80, 78, 76, 74, 73, 74, 78, 71, 78, 74, 78, 71, 78, 74, 78, 83, 81, 80, 78, 76, 74, 73, 76, 69, 76, 73, 76, 69, 76, 73, 76, 81, 80, 78, 76, 74, 73, 74, 76, 78, 74, 76, 73, 71, 69, 64, 68, 69],
  },
  {
    title: "Diminished pattern (whole-half)", kind: 'Lick', level: 'Hard', tonic: 0, mode: 'diminished',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [60, 62, 63, 65, 66, 68, 69, 71, 72, 75, 74, 72, 71, 69, 68, 66, 65, 63, 62, 60],
  },
  {
    title: "ii-V-I with a flat nine (Dm7 G7b9 Cmaj7)", kind: 'Lick', level: 'Hard', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [62, 65, 69, 72, 71, 74, 77, 80, 79, 76, 72],
  },
  {
    title: "Minor ii-V-i (Bm7b5 E7b9 Am)", kind: 'Lick', level: 'Hard', tonic: 9, mode: 'minor',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [71, 74, 77, 81, 80, 77, 74, 71, 72, 69, 64, 69],
  },
  {
    title: "Chromatic approach chain", kind: 'Lick', level: 'Hard', tonic: 0, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [63, 64, 66, 67, 71, 72, 75, 76, 73, 74, 71, 72, 68, 69, 66, 67, 64, 60],
  },
  {
    title: "Blues riff with the flat third to third", kind: 'Lick', level: 'Hard', tonic: 0, mode: 'blues',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [67, 69, 72, 75, 76, 72, 69, 67, 63, 64, 60],
  },
  {
    title: "1-2-3-5 cells in major thirds (B D G Bb Eb)", kind: 'Lick', level: 'Hard', tonic: 11, mode: 'major',
    source: "Practice pattern (standard jazz vocabulary, written for this app)", url: "",
    notes: [59, 61, 63, 66, 62, 64, 66, 69, 67, 69, 71, 74, 70, 72, 74, 77, 75],
  },
];
