// One colour language for every exercise:
//   cyan = the question, or what the player has picked; green = right; red = wrong; yellow = missed.

// Colour of a feedback line. Feedback starts with "Correct" or "Not quite"; anything else is a hint.
export function messageTone(message) {
  if (message.startsWith('Correct')) return 'text-emerald-300';
  if (message.startsWith('Not quite')) return 'text-red-300';
  return 'text-cyan-200';
}

// Extra classes for an answer button once the answer is submitted: the right one turns green,
// a wrong pick turns red.
export function choiceTone(submitted, picked, right) {
  if (!submitted) return '';
  if (right) return '!border-emerald-200 !bg-none !bg-emerald-300 !text-slate-950';
  if (picked) return '!border-red-200 !bg-none !bg-red-400 !text-slate-950';
  return '';
}
