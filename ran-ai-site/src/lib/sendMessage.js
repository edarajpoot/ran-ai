import { company, formspreeId } from '../content/site'

/**
 * Sends the contact form.
 * - With a Formspree ID: posts to Formspree, which emails you the message.
 * - Without one: opens the visitor's email app with the message filled in.
 * Resolves to 'sent' or 'opened-email', rejects with an Error on failure.
 */
export async function sendMessage({ name, email, message, website }) {
  if (!formspreeId) {
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
    const subject = encodeURIComponent(`New project enquiry from ${name}`)
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${encodeURIComponent(body)}`
    return 'opened-email'
  }

  const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    // `_gotcha` is Formspree's spam trap: real visitors never fill it in
    body: JSON.stringify({ name, email, message, _gotcha: website, _subject: `New project enquiry from ${name}` }),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.errors?.[0]?.message ?? 'The message could not be sent.')
  }
  return 'sent'
}
