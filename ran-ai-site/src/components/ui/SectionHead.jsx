import Pill from './Pill'
import Reveal from './Reveal'

/** Eyebrow pill, heading (last words in gradient) and optional intro text. */
export default function SectionHead({ id, eyebrow, title, highlight, text }) {
  return (
    <Reveal className="section-head">
      <Pill>{eyebrow}</Pill>
      <h2 id={id}>
        {title} <span className="grad">{highlight}</span>
      </h2>
      {text && <p>{text}</p>}
    </Reveal>
  )
}
