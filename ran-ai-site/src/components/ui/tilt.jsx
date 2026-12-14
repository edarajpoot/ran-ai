/**
 * Mouse handlers that tilt a `.tilt` card towards the cursor in 3D.
 * Usage: <div className="tilt" onMouseMove={tilt} onMouseLeave={resetTilt}>
 */
export function tilt(event) {
  const card = event.currentTarget
  const box = card.getBoundingClientRect()
  const x = (event.clientX - box.left) / box.width - 0.5 // -0.5 … 0.5
  const y = (event.clientY - box.top) / box.height - 0.5
  card.style.setProperty('--ry', `${x * 12}deg`)
  card.style.setProperty('--rx', `${-y * 12}deg`)
  // also feed the spotlight glow
  card.style.setProperty('--mx', `${event.clientX - box.left}px`)
  card.style.setProperty('--my', `${event.clientY - box.top}px`)
}

export function resetTilt(event) {
  event.currentTarget.style.setProperty('--rx', '0deg')
  event.currentTarget.style.setProperty('--ry', '0deg')
}
