// Where each word sits on the word map. Same order as basics.wordMap.words in the content
// files: four office words, four money, four food, four weather. Hand-placed for illustration.
export const WORD_POSITIONS = [
  [-1.9, 1.1, 0.5], [-1.2, 1.7, -0.3], [-2.3, 1.8, -0.4], [-1.4, 0.5, -0.3],
  [1.2, 1.5, 0.6], [0.5, 0.9, -0.2], [1.9, 0.8, -0.3], [1.3, 2.0, -0.6],
  [-1.8, -1.5, -0.4], [-0.8, -1.9, -0.4], [-1.6, -2.0, 0.4], [-0.7, -1.0, 0.5],
  [1.7, -0.9, 1.0], [2.2, -1.7, 0.2], [1.2, -1.8, 0.9], [1.3, -1.1, -0.2],
].map(([x, y, z]) => [x * 1.4, y * 1.1, z * 1.4])

export function nearest(index, count = 3) {
  const from = WORD_POSITIONS[index]
  return WORD_POSITIONS
    .map((p, i) => [i, Math.hypot(...p.map((v, axis) => v - from[axis]))])
    .filter(([i]) => i !== index)
    .sort((a, b) => a[1] - b[1])
    .slice(0, count)
    .map(([i]) => i)
}
