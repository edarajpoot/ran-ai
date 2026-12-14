import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { pageHeadTags, siteHeadTags } from './src/seo/head.js'
import { getPageMeta } from './src/seo/pages.js'
import { handleChat } from './server/chat.js'

// Fills <!-- head-tags --> in index.html with SEO and link-preview tags.
// The build then swaps the page-specific ones for each page (scripts/prerender.js).
const seoPlugin = {
  name: 'seo-head-tags',
  transformIndexHtml: (html) => html.replace('<!-- head-tags -->', pageHeadTags(getPageMeta('/')) + siteHeadTags()),
}

// Lets the chatbot work in `npm run dev`: answers /api/chat using GEMINI_API_KEY from your .env file.
// On the live site, api/chat.js (Vercel) or netlify/functions/chat.js (Netlify) does this job.
const chatPlugin = (env) => ({
  name: 'local-chat-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
      let raw = ''
      for await (const chunk of req) raw += chunk
      let body = {}
      try {
        body = JSON.parse(raw || '{}')
      } catch {
        // leave body empty; handleChat answers with a friendly error
      }
      const { status, data } = await handleChat(body, {
        apiKey: env.GEMINI_API_KEY,
        model: env.GEMINI_MODEL || undefined,
        visitor: req.socket.remoteAddress,
      })
      res.statusCode = status
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(data))
    })
  },
})

// npm run build          → production site in /dist (every page prerendered)
// npm run build:single   → one self-contained HTML file, for quick previews
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '') // '' = also read keys without the VITE_ prefix (server only)
  return {
    plugins: [react(), seoPlugin, chatPlugin(env), ...(mode === 'single' ? [viteSingleFile()] : [])],
  }
})