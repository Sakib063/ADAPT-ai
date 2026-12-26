// A rough picture of how text is cut into tokens: short words stay whole, longer ones are
// split, punctuation stands alone. Real tokenizers use learned lists of pieces.
const graphemes = (word) =>
  // Keeps Bangla letters and their vowel signs together.
  globalThis.Intl?.Segmenter
    ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(word), (s) => s.segment)
    : Array.from(word)

export function splitTokens(text) {
  return (text.match(/[\p{L}\p{M}\p{N}\u200c\u200d]+|[^\s\p{L}\p{M}\p{N}]/gu) ?? []).flatMap((word) => {
    const letters = graphemes(word)
    if (letters.length <= 6) return [word]
    const parts = Math.ceil(letters.length / 5)
    const size = Math.ceil(letters.length / parts)
    return Array.from({ length: parts }, (_, i) => letters.slice(i * size, (i + 1) * size).join('')).filter(Boolean)
  })
}
