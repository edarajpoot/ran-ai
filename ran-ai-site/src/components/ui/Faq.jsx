import { ChevronDown } from 'lucide-react'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
import { faqs } from '../../content/services'
import './Faq.css'

/**
 * Frequently asked questions as native, keyboard-friendly <details> elements.
 * Shows the services FAQ unless other `items` are passed in.
 */
export default function Faq({ items = faqs, title = 'Questions we', highlight = 'often get.' }) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <SectionHead id="faq-title" eyebrow="FAQ" title={title} highlight={highlight} />
      <Reveal className="faq">
        {items.map((faq) => (
          <details key={faq.question} className="faq-item">
            <summary>
              {faq.question}
              <ChevronDown size={20} aria-hidden="true" />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  )
}