import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHead from '../ui/SectionHead'
import { process } from '../../content/shared'
import './Process.css'

export default function Process() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <SectionHead id="process-title" eyebrow="How we work" title="A clear path from idea to" highlight="launch." />
      <ol className="process">
        {process.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 0.12} className="step">
            <div className="step-dot">
              <Icon name={step.icon} size={22} />
            </div>
            <p className="step-num">Step {i + 1}</p>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
