import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import './PuzzleCube.css'

/*
  A glass 3×3 puzzle cube. It scrambles itself, then solves move by move.
  When solved, the front reads "RAN" and the right side reads "AI".

  Every small cube ("cubie") keeps its position and its orientation (a 3×3
  rotation matrix). A move turns one layer 90° around the x, y or z axis.
*/

const SIZE = 62 // px, one small cube
const STEP = SIZE + 5 // distance between small cubes
const HALF = SIZE / 2

// letters on the solved cube: "x,y,z:face" (y points down, z towards you)
const LETTERS = {
  '-1,0,1:front': 'R',
  '0,0,1:front': 'A',
  '1,0,1:front': 'N',
  '1,0,1:right': 'A',
  '1,0,0:right': 'I',
}

const FACES = [
  ['front', `translateZ(${HALF}px)`, (p) => p[2] === 1],
  ['back', `rotateY(180deg) translateZ(${HALF}px)`, (p) => p[2] === -1],
  ['right', `rotateY(90deg) translateZ(${HALF}px)`, (p) => p[0] === 1],
  ['left', `rotateY(-90deg) translateZ(${HALF}px)`, (p) => p[0] === -1],
  ['top', `rotateX(90deg) translateZ(${HALF}px)`, (p) => p[1] === -1],
  ['bottom', `rotateX(-90deg) translateZ(${HALF}px)`, (p) => p[1] === 1],
]

// all 26 visible cubies of a 3×3×3 cube (the hidden centre one is skipped)
const SOLVED = []
for (const x of [-1, 0, 1])
  for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (x || y || z) SOLVED.push([x, y, z])

const IDENTITY = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]
const AXES = ['x', 'y', 'z']

// rotation matrices that match CSS rotateX / rotateY / rotateZ
function rotation(axis, angle) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  if (axis === 'x')
    return [
      [1, 0, 0],
      [0, c, -s],
      [0, s, c],
    ]
  if (axis === 'y')
    return [
      [c, 0, s],
      [0, 1, 0],
      [-s, 0, c],
    ]
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1],
  ]
}
const multiply = (a, b) => a.map((row) => [0, 1, 2].map((j) => row[0] * b[0][j] + row[1] * b[1][j] + row[2] * b[2][j]))
const apply = (m, v) => m.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2])

// CSS matrix3d is written column by column
const toCss = (r, p) =>
  `matrix3d(${r[0][0]},${r[1][0]},${r[2][0]},0,${r[0][1]},${r[1][1]},${r[2][1]},0,${r[0][2]},${r[1][2]},${r[2][2]},0,${
    p[0] * STEP
  },${p[1] * STEP},${p[2] * STEP},1)`

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

function randomMoves(count) {
  const moves = []
  while (moves.length < count) {
    const move = {
      axis: AXES[Math.floor(Math.random() * 3)],
      layer: Math.floor(Math.random() * 3) - 1,
      dir: Math.random() < 0.5 ? 1 : -1,
    }
    const prev = moves[moves.length - 1]
    // never undo the move just made
    if (prev && prev.axis === move.axis && prev.layer === move.layer) continue
    moves.push(move)
  }
  return moves
}

export default function PuzzleCube() {
  const reduceMotion = usePrefersReducedMotion()
  const rootRef = useRef(null)
  const cubieEls = useRef([])
  const [phase, setPhase] = useState('solved') // 'solved' | 'scrambling' | 'solving'

  useEffect(() => {
    if (reduceMotion) return undefined
    let alive = true
    let visible = false
    const state = SOLVED.map((p, i) => ({ p: [...p], r: IDENTITY, el: cubieEls.current[i] }))

    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    observer.observe(rootRef.current)

    // wait, and also hold while the cube is scrolled out of view
    const wait = (ms) =>
      new Promise((resolve) => {
        const end = performance.now() + ms
        const tick = () => {
          if (!alive) return
          if (performance.now() >= end && visible) resolve()
          else setTimeout(tick, 100)
        }
        tick()
      })

    const turn = ({ axis, layer, dir }, duration) =>
      new Promise((resolve) => {
        const index = AXES.indexOf(axis)
        const layerCubies = state.filter((c) => c.p[index] === layer)
        const start = performance.now()
        const frame = (now) => {
          if (!alive) return
          const t = Math.min(1, (now - start) / duration)
          const turnMatrix = rotation(axis, (dir * Math.PI * easeInOut(t)) / 2)
          for (const c of layerCubies) {
            c.el.style.transform = toCss(multiply(turnMatrix, c.r), apply(turnMatrix, c.p))
          }
          if (t < 1) return requestAnimationFrame(frame)
          // lock the cubies into their new places (rounded to whole numbers)
          for (const c of layerCubies) {
            c.r = multiply(turnMatrix, c.r).map((row) => row.map(Math.round))
            c.p = apply(turnMatrix, c.p).map(Math.round)
            c.el.style.transform = toCss(c.r, c.p)
          }
          resolve()
        }
        requestAnimationFrame(frame)
      })

    async function loop() {
      while (alive) {
        await wait(2600)
        setPhase('scrambling')
        const moves = randomMoves(10)
        for (const move of moves) {
          if (!alive) return
          await turn(move, 230)
        }
        await wait(900)
        setPhase('solving')
        for (const move of [...moves].reverse()) {
          if (!alive) return
          await turn({ ...move, dir: -move.dir }, 380)
        }
        setPhase('solved')
      }
    }
    loop()

    return () => {
      alive = false
      observer.disconnect()
    }
  }, [reduceMotion])

  return (
    <div ref={rootRef} className={`pcube pcube-${phase}`} aria-hidden="true">
      <div className="pcube-glow" />
      <div className="pcube-stage">
        <div className="pcube-body">
          {SOLVED.map((p, i) => (
            <div
              key={p.join()}
              ref={(el) => (cubieEls.current[i] = el)}
              className="pcube-cubie"
              style={{ transform: toCss(IDENTITY, p) }}
            >
              {FACES.map(([face, transform, isOuter]) => (
                <div key={face} className={isOuter(p) ? 'pcube-face' : 'pcube-face pcube-inner'} style={{ transform }}>
                  {LETTERS[`${p.join()}:${face}`]}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}