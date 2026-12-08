// Width for the auto-growing inputs on the sheet. The "ch" unit is the width
// of one character in the input's own font, and --char-spacing (set in
// app.css) mirrors the letter-spacing, so the text always fits exactly.
export default function inputWidth(value = "") {
  return `calc(${value.length + 1} * (1ch + var(--char-spacing, 0px)))`;
}
