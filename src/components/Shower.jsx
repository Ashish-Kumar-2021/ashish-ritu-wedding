/* A short burst of flowers or sparkles. Change `key` to replay it. */
const kinds = {
  petals: ['#c21f32', '#f08a1c', '#f5c52b', '#f4a6c0'],
  haldi: ['#f6b81a', '#f39a12', '#ffd54a'],
  mehendi: ['#7f9946', '#b5c97a', '#f2c14e', '#4f6b2f'],
  tilak: ['#c9301f', '#f08a1c', '#fff1c9'],
  rings: ['#e11d74', '#12b5b0', '#f5c542', '#8b5cf6'],
  wedding: ['#a1121f', '#d62839', '#f5c52b'],
  reception: ['#f6e3a1', '#fff7d6', '#ffe9a8'],
}
const rnd = (a, b) => a + Math.random() * (b - a)

export default function Shower({ kind = 'petals', count = 48 }) {
  const colors = kinds[kind] || kinds.petals
  const shape = kind === 'reception' ? 'spark' : kind === 'rings' ? 'confetti' : 'petal'
  return (
    <div className="shower" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} className={shape} style={{
          left: `${rnd(0, 100)}%`, '--z': `${rnd(8, 17)}px`, '--c': colors[i % colors.length],
          '--x': `${rnd(-70, 70)}px`, animationDuration: `${rnd(4, 6)}s`, animationDelay: `${rnd(0, 1.2)}s`,
        }} />
      ))}
    </div>
  )
}