// Fixed spread, so the prerendered page and the browser draw the same flakes.
const flakes = Array.from({ length: 24 }, (_, i) => {
  const duration = 11 + ((i * 7) % 9)
  return {
    left: `${(i * 37 + 5) % 100}%`,
    '--flake-size': `${3 + ((i * 5) % 4)}px`,
    '--flake-drift': `${((i * 13) % 50) - 25}px`,
    animationDuration: `${duration}s`,
    animationDelay: `-${((i * 3.7) % duration).toFixed(1)}s`,
  }
})

const Snow = () => (
  <div className='snow' aria-hidden='true'>
    {flakes.map((style, i) => (
      <span key={i} style={style} />
    ))}
  </div>
)

export default Snow
