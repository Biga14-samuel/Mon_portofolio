const EMOJI_RANGES: Array<[number, number]> = [
  [0x1f300, 0x1faff],
  [0x2600, 0x27bf],
  [0xfe00, 0xfe0f],
  [0x1f1e0, 0x1f1ff],
];

function isEmojiCode(code: number | undefined): boolean {
  if (!code) return false;
  if (code === 0x200d) return true;
  return EMOJI_RANGES.some(([min, max]) => code >= min && code <= max);
}

export function stripEmojis(input: unknown): string {
  if (!input && input !== 0) return '';
  return Array.from(String(input))
    .filter((char) => !isEmojiCode(char.codePointAt(0)))
    .join('')
    .trim();
}
