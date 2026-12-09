const LINES = [
  ['discover', 'problem understood'],
  ['design', 'architecture agreed'],
  ['build', 'tests passing'],
  ['ship', 'live in production'],
  ['improve', 'listening to real use'],
]

// Decorative, CSS-only; shows the solveX process rather than any real metrics.
export default function BuildLog() {
  return (
    <div className='buildlog' aria-hidden>
      <div className='buildlog-bar'><i /><i /><i /><span>solvex / build</span></div>
      <div className='buildlog-body'>
        {LINES.map(([step, msg]) => (
          <div key={step} className='buildlog-line'><b>$ {step}</b><em>✓</em><span>{msg}</span></div>
        ))}
        <div className='buildlog-cursor' />
      </div>
    </div>
  )
}
