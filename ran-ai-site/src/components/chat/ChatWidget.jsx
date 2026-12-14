import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import {
  ArrowUp,
  MessageCircle,
  X,
  BriefcaseBusiness,
  CircleDollarSign,
  FolderOpen,
  Code2,
  Clock3,
  CalendarDays,
  Wrench,
  Globe2,
  Sparkles,
  Rocket,
  MapPin,
  Workflow,
} from 'lucide-react'
import Logo from '../hero/Logo'
import BookCallButton from '../ui/BookCallButton'
import { company } from '../../content/site'
import { QUICK_REPLIES } from './quickReplies'
import './ChatWidget.css'

const GREETING = {
  role: 'assistant',
  text: `Hi! I'm the ${company.name} assistant. Tap a topic below or type your own question about our services, projects or the Startup Launchpad.`,
  local: true, // shown only, never sent to the server
}

const MAX_LENGTH = 600

const QUICK_REPLY_ICONS = {
  Services: BriefcaseBusiness,
  Pricing: CircleDollarSign,
  Contact: MessageCircle,
  Location: MapPin,
  Projects: FolderOpen,
  'Startup Launchpad': Rocket,
  Process: Workflow,
  Technologies: Code2,
  Timeline: Clock3,
  Consultation: CalendarDays,
  'Custom Solutions': Sparkles,
  Industries: BriefcaseBusiness,
  Maintenance: Wrench,
  'Remote Work': Globe2,
  'AI Integration': Sparkles,
  'Get Started': Rocket,
}

const FIRST_TOPICS = 4 // topic cards shown before "Explore all topics"

/** Floating chat bubble in the bottom corner. Talks to /api/chat (see server/chat.js). */
export default function ChatWidget() {
  const [showAllReplies, setShowAllReplies] = useState(false)
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  const started = messages.some((msg) => msg.role === 'user')

  // keep the newest message in view; before the first question, start at the greeting
  // (or show the extra topic cards when "Explore all topics" is opened)
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const toBottom = started || showAllReplies
    list.scrollTo({ top: toBottom ? list.scrollHeight : 0, behavior: 'smooth' })
  }, [messages, loading, open, started, showAllReplies])

  // focus the text box when opening; Escape closes
  useEffect(() => {
    if (!open) return undefined
    inputRef.current?.focus()
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Quick-reply buttons: answered instantly from the content files, without Gemini.
  // Both messages are marked `local`, so they are never sent to the server.
  function askQuick(reply) {
    if (loading) return
    setMessages((current) => [...current, { role: 'user', text: reply.question, local: true }])
    setLoading(true)
    // a short pause so the answer feels natural
    setTimeout(() => {
      setMessages((current) => [
        ...current,
        { role: 'assistant', text: reply.answer(), action: reply.action, local: true },
      ])
      setLoading(false)
    }, 450)
  }

  async function send(text) {
    const question = text.trim().slice(0, MAX_LENGTH)
    if (!question || loading) return
    const next = [...messages, { role: 'user', text: question }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: next.filter((msg) => !msg.local && !msg.error).map(({ role, text: t }) => ({ role, text: t })),
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.reply) throw new Error(data.error || 'The assistant is unavailable right now.')
      setMessages((current) => [...current, { role: 'assistant', text: data.reply }])
    } catch (error) {
      const text =
        error instanceof TypeError ? `I can't connect right now. You can email us at ${company.email}.` : error.message
      setMessages((current) => [...current, { role: 'assistant', text, error: true }])
    } finally {
      setLoading(false)
    }
  }

  function onKeyDown(event) {
    // Enter sends, Shift + Enter makes a new line
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      send(input)
    }
  }

  const topics = showAllReplies ? QUICK_REPLIES : QUICK_REPLIES.slice(0, FIRST_TOPICS)

  return (
    <div className="chat">
      <AnimatePresence>
        {open && (
          <m.section
            className="chat-panel"
            role="dialog"
            aria-label={`Chat with the ${company.name} assistant`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="chat-head">
              <span className="chat-avatar">
                <Logo variant="small" size={30} />
              </span>
              <div className="chat-title">
                <strong>{company.name} Assistant</strong>
                <span>
                  <i aria-hidden="true" /> Online · answers about {company.name}
                </span>
              </div>
              <button type="button" className="chat-icon-btn" onClick={() => setOpen(false)} aria-label="Close chat">
                <X size={18} />
              </button>
            </header>

            <div className="chat-body" ref={listRef} data-lenis-prevent aria-live="polite">
              {messages.map((msg, i) => (
                <div key={i} className={`chat-msg chat-${msg.role}${msg.error ? ' chat-error' : ''}`}>
                  {msg.role === 'assistant' ? <RichText text={msg.text} /> : msg.text}
                  {msg.action === 'book' && (
                    <BookCallButton className="btn btn-sm chat-msg-btn" icon={false}>
                      Book free consultation
                    </BookCallButton>
                  )}
                </div>
              ))}
              {loading && (
                <div className="chat-msg chat-assistant chat-typing" aria-label="Typing">
                  <span />
                  <span />
                  <span />
                </div>
              )}

              {/* before the first question: topic cards under the greeting */}
              {!started && (
                <div className="chat-topics">
                  <p className="chat-topics-title">Explore what we can help with</p>
                  <div className="chat-quick-grid">
                    {topics.map((reply) => {
                      const Icon = QUICK_REPLY_ICONS[reply.label] || MessageCircle
                      return (
                        <button
                          key={reply.label}
                          type="button"
                          className="chat-quick-card"
                          onClick={() => askQuick(reply)}
                          disabled={loading}
                        >
                          <span className="chat-quick-icon">
                            <Icon size={17} strokeWidth={1.8} />
                          </span>
                          <span className="chat-quick-label">{reply.label}</span>
                        </button>
                      )
                    })}
                  </div>
                  {QUICK_REPLIES.length > FIRST_TOPICS && (
                    <button
                      type="button"
                      className="chat-quick-more"
                      onClick={() => setShowAllReplies((value) => !value)}
                      aria-expanded={showAllReplies}
                    >
                      {showAllReplies ? 'Show less' : 'Explore all topics'}
                      <span aria-hidden="true">{showAllReplies ? '−' : '+'}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* after the first question: one slim, scrollable row of topics */}
            {started && (
              <div className="chat-quick-row" role="group" aria-label="More topics" data-lenis-prevent>
                {QUICK_REPLIES.map((reply) => {
                  const Icon = QUICK_REPLY_ICONS[reply.label] || MessageCircle
                  return (
                    <button key={reply.label} type="button" onClick={() => askQuick(reply)} disabled={loading}>
                      <Icon size={14} strokeWidth={2} aria-hidden="true" />
                      {reply.label}
                    </button>
                  )
                })}
              </div>
            )}

            <form
              className="chat-form"
              onSubmit={(event) => {
                event.preventDefault()
                send(input)
              }}
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MAX_LENGTH}
                placeholder="Ask about our services…"
                aria-label="Your message"
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
              />
              <button type="submit" className="chat-send" disabled={!input.trim() || loading} aria-label="Send">
                <ArrowUp size={18} strokeWidth={2.5} />
              </button>
            </form>
            <div className="chat-foot">
              Prefer a person?{' '}
              <BookCallButton className="chat-link" icon={false}>
                Book a free consultation
              </BookCallButton>
            </div>
          </m.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`chat-launcher${open ? ' is-open' : ''}`}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close chat' : `Chat with the ${company.name} assistant`}
        aria-expanded={open}
      >
        <span className="chat-launcher-icon">{open ? <X size={24} /> : <MessageCircle size={24} />}</span>
      </button>
    </div>
  )
}

/**
 * Shows the assistant's reply: **bold**, bullet lists and clickable links.
 * Built from plain React elements, so nothing in a reply can inject HTML.
 */
function RichText({ text }) {
  const blocks = []
  let bullets = []
  const flush = () => {
    if (bullets.length) blocks.push(<ul key={`ul${blocks.length}`}>{bullets}</ul>)
    bullets = []
  }
  text.split('\n').forEach((line, i) => {
    const bullet = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)/)
    if (bullet) bullets.push(<li key={i}>{inline(bullet[1])}</li>)
    else {
      flush()
      if (line.trim()) blocks.push(<p key={i}>{inline(line.replace(/^#+\s*/, ''))}</p>)
    }
  })
  flush()
  return blocks
}

function inline(text) {
  // split into **bold** parts and links
  return text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (/^https?:\/\//.test(part)) {
      const url = part.replace(/[.,]$/, '')
      const sameSite = url.startsWith(company.url)
      return (
        <a
          key={i}
          href={sameSite ? url.slice(company.url.length) || '/' : url}
          {...(!sameSite && { target: '_blank', rel: 'noreferrer' })}
        >
          {url.replace(/^https?:\/\//, '')}
        </a>
      )
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) {
      const email = part.replace(/\.$/, '')
      return (
        <a key={i} href={`mailto:${email}`}>
          {email}
        </a>
      )
    }
    return part.replace(/\*/g, '')
  })
}