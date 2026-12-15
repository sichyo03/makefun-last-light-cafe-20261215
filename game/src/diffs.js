// LAST LIGHT CAFÉ — the difference sets. Each entry names one change the
// AFTER panel makes to the shared café scene, where it sits in the
// 520x420 scene space, and how generous its click target is.

export const DIFFS = {
  cloud:     { x: 118, y: 56,  r: 44, label: 'a cloud drifted away' },
  birds:     { x: 322, y: 40,  r: 32, label: 'one more bird joined the sky' },
  sign:      { x: 260, y: 130, r: 62, label: 'the sign now reads LAST NIGHT' },
  awning:    { x: 164, y: 168, r: 32, label: 'an awning stripe changed colour' },
  bulb:      { x: 208, y: 114, r: 26, label: 'a string-light bulb went out' },
  clock:     { x: 252, y: 220, r: 28, label: 'the wall clock jumped an hour' },
  antenna:   { x: 305, y: 194, r: 26, label: "Pip's antenna star is gone" },
  bowtie:    { x: 305, y: 274, r: 26, label: "Pip's bowtie changed colour" },
  jar:       { x: 92,  y: 250, r: 26, label: 'a shelf jar changed colour' },
  lamp:      { x: 162, y: 230, r: 28, label: 'a hanging lamp went dark' },
  cat:       { x: 182, y: 320, r: 32, label: 'the cat grew a cream patch' },
  cup:       { x: 108, y: 336, r: 28, label: 'the left cup changed colour' },
  croissant: { x: 424, y: 342, r: 30, label: 'a croissant vanished from the plate' },
  flower:    { x: 42,  y: 354, r: 28, label: 'a flower lost its petals' },
  parasol:   { x: 424, y: 268, r: 36, label: 'the parasol flag changed colour' },
  curtain:   { x: 62,  y: 266, r: 30, label: 'the curtain was tied shorter' },
  rug:       { x: 262, y: 396, r: 32, label: 'a rug diamond went missing' },
  open:      { x: 434, y: 318, r: 30, label: 'the door sign flipped to CLOSED' },
};

// Three rounds, harder every time the sun drops: 7 fair changes, then 10
// sneakier ones, then 12 at dusk with less time on the sun-track.
export const ROUNDS = [
  {
    name: 'Golden Hour',
    seconds: 90,
    ids: ['cloud', 'awning', 'lamp', 'cat', 'cup', 'flower', 'open'],
  },
  {
    name: 'Amber Rush',
    seconds: 75,
    ids: ['birds', 'sign', 'bulb', 'clock', 'antenna', 'jar', 'croissant', 'parasol', 'curtain', 'bowtie'],
  },
  {
    name: 'Last Light',
    seconds: 60,
    ids: ['cloud', 'sign', 'bulb', 'clock', 'antenna', 'bowtie', 'jar', 'lamp', 'cat', 'croissant', 'parasol', 'rug'],
  },
];

export function quadrantOf(diff) {
  const side = diff.x < 260 ? 'left' : 'right';
  const level = diff.y < 210 ? 'top' : 'bottom';
  return { side, level, x: side === 'left' ? 0 : 260, y: level === 'top' ? 0 : 210 };
}
