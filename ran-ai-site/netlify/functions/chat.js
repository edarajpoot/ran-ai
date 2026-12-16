
import { handleChat } from '../../server/chat.js'

export default async function handler(request) {
  if (request.method !== 'POST') {
    return Response.json(
      { error: 'Use POST' },
      { status: 405 }
    )
  }

  try {
    const body = await request.json()

    const visitor =
      request.headers.get('x-nf-client-connection-ip') ||
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown'

    const { status, data } = await handleChat(body, {
      apiKey: process.env.GEMINI_API_KEY,
      model: process.env.GEMINI_MODEL || undefined,
      visitor,
    })

    return Response.json(data, { status })
  } catch (error) {
    console.error('Chat function error:', error)

    return Response.json(
      { error: 'The assistant is unavailable right now. Please try again later.' },
      { status: 500 }
    )
  }
}
