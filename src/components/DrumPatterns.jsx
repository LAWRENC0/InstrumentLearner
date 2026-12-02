import DrumLibrary from './DrumLibrary';
import PatternPlayer from './PatternPlayer';
import { DRUM_GENRES, DRUM_PATTERNS } from '../utils/drumPatterns';

export default function DrumPatterns() {
  return (
    <DrumLibrary key="patterns" items={DRUM_PATTERNS} genres={DRUM_GENRES} firstId="rock1" noun="pattern">
      {(pattern) => <PatternPlayer key={pattern.id} pattern={pattern} />}
    </DrumLibrary>
  );
}
