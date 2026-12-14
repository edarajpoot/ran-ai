/**
 * Mouse-move handler that lets a `.spot` card glow where the cursor is.
 * Usage: <div className="card spot" onMouseMove={spotlight}>
 */
export function spotlight(event) {
  const card = event.currentTarget
  const box = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${event.clientX - box.left}px`)
  card.style.setProperty('--my', `${event.clientY - box.top}px`)
}
