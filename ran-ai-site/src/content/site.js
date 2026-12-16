// ─────────────────────────────────────────────────────────────────────────────
//  SITE-WIDE SETTINGS
//  Lines marked TODO are placeholders: replace them before going live.
// ─────────────────────────────────────────────────────────────────────────────

export const company = {
  name: 'Ran AI',
  tagline: 'Enterprise AI solutions that deliver real results.',
  email: 'hello@ran-ai.com', // TODO
  phone: '+92 300 0000000', // TODO
  whatsapp: '923000000000', // TODO: digits only, with country code
  address: 'Lahore, Pakistan', // TODO
  url: 'https://ran-ai.com', // TODO: your real domain, no trailing slash
  socials: {
    linkedin: '', // e.g. 'https://www.linkedin.com/company/ran-ai'
    github: '',
    instagram: '',
  },
}

// Defaults for search engines and link previews. Each page sets its own
// title and description in src/seo/pages.js.
export const seo = {
  ogImage: '/og-image.jpg', // 1200×630 image in /public
  themeColor: '#050816',
}

// Contact form: create a free form at https://formspree.io and paste its ID here
// (the part after /f/). While empty, the form opens the visitor's email app.
export const formspreeId = ''

// "Book free consultation" buttons open your Cal.com booking calendar.
// calLink is the part after cal.com/ in your booking link,
// e.g. https://cal.com/ran-ai/strategy-call → 'ran-ai/strategy-call'
export const booking = {
  calLink: 'areeba-iqbal-nhyh4v',
  theme: 'dark',
  brandColor: '#22d3ee',
}

// Turn parts of the site on or off
export const show = {
  heroStats: true, // TODO: set false until you have real numbers
  testimonials: true, // TODO: set false until you have real client quotes
  team: true, // TODO: set false until you add your real team
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Startup Launchpad', to: '/startup-launchpad' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]