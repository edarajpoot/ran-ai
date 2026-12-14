// Vercel: this file becomes https://your-site.com/api/chat
// Add GEMINI_API_KEY in Vercel → Project → Settings → Environment Variables.
import { handleChat } from '../server/chat.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' })
  const visitor =
    String(req.headers['x-forwarded-for'] || '')
      .split(',')[0]
      .trim() || 'unknown'
  const { status, data } = await handleChat(req.body, {
    apiKey: process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL || undefined,
    visitor,
  })
  return res.status(status).json(data)
}