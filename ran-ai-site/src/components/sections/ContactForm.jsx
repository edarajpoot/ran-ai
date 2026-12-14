import { useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { sendMessage } from '../../lib/sendMessage'
import { company } from '../../content/site'

const EMPTY = { name: '', email: '', message: '', website: '' }

export default function ContactForm() {
  const [fields, setFields] = useState(EMPTY)
  const [status, setStatus] = useState('idle') // idle | sending | sent | opened-email | error
  const [error, setError] = useState('')

  const update = (event) => setFields({ ...fields, [event.target.name]: event.target.value })

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const result = await sendMessage(fields)
      setStatus(result)
      if (result === 'sent') setFields(EMPTY)
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="contact-form form-done" role="status">
        <CheckCircle2 size={44} aria-hidden="true" />
        <h3>Message sent</h3>
        <p>Thanks for reaching out. We&apos;ll reply within one business day.</p>
        <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
          Send another
        </button>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" required autoComplete="name" value={fields.name} onChange={update} placeholder="Ali Raza" />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          value={fields.email}
          onChange={update}
          placeholder="you@company.com"
        />
      </label>
      <label>
        About your project
        <textarea
          name="message"
          required
          rows={5}
          value={fields.message}
          onChange={update}
          placeholder="What are you building, and by when?"
        />
      </label>

      {/* spam trap, hidden from people */}
      <label className="visually-hidden" aria-hidden="true">
        Leave this empty
        <input name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={update} />
      </label>

      <button className="btn btn-lg" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <>
            Sending <Loader2 size={18} className="spin" aria-hidden="true" />
          </>
        ) : (
          <>
            Send message <ArrowRight size={18} aria-hidden="true" />
          </>
        )}
      </button>

      <p className="form-status" role="status" aria-live="polite">
        {status === 'error' && (
          <span className="form-error">
            {error} Please email us at {company.email}.
          </span>
        )}
        {status === 'opened-email' &&
          `Your email app should open with the message ready. If not, write to ${company.email}.`}
      </p>
    </form>
  )
}
