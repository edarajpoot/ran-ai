// Every project here gets a card on /portfolio and its own page at /portfolio/<slug>.
// The first four also appear on the home page, so keep your best work at the top.
//
// Required: slug, title, category, type, summary
// image:    cover in /public/projects/, e.g. '/projects/smart-mail-ai.jpg' (1600 × 1040 px)
// gradient: background used while there is no image
// Optional, shown on the case study page only when filled in:
//   client, year, services, tags, challenge, solution,
//   results: [{ value: '80%', label: 'less time on email' }]

export const projects = [
  {
    slug: 'smart-mail-ai',
    title: 'Smart Mail AI',
    category: 'AI',
    type: 'AI email assistant',
    summary:
      'An AI-powered inbox that sorts incoming email, summarises long threads and drafts replies, so teams spend less time on email and more on real work.',
    image: '/Portfolio/smart-mail-ai.jpg',
    gradient: 'linear-gradient(135deg,#6366f1,#22d3ee)',
  },
  {
    slug: 'ran-voice',
    title: 'RAN Voice',
    category: 'AI',
    type: 'AI voice agents',
    summary:
      'RAN Voice automates customer conversations with AI, handling calls, qualifying leads and delivering 24/7 support through natural, human-like interactions.',
    image: '/Portfolio/ran-voice.jpg',
    gradient: 'linear-gradient(135deg,#2563eb,#a855f7)',
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    category: 'Mobile',
    type: 'Care management app',
    summary:
      'Healthcare is a real-time care management app connecting patients and providers, enabling monitoring, alerts and coordination to improve outcomes and timely interventions.',
    image: '/Portfolio/synaptix-healthcare.jpg',
    gradient: 'linear-gradient(135deg,#0ea5e9,#2563eb)',
  },
  {
    slug: 'see-vitals',
    title: 'See Vitals',
    category: 'Web',
    type: 'Remote patient monitoring',
    summary:
      'SeeVitals is a remote patient monitoring solution integrating hardware and software to track, analyse and generate early alerts, improving patient outcomes and care efficiency.',
    image: '/Portfolio/see-vitals.jpg',
    gradient: 'linear-gradient(135deg,#0f172a,#2563eb)',
  },
  {
    slug: 'crickit-app',
    title: 'Crickit App',
    category: 'Mobile',
    type: 'Cricket community platform',
    summary:
      'Crickit is a unified cricket platform connecting players, clubs and admins, streamlining management, match tracking and performance insights.',
    image: '/Portfolio/crickit-app.jpg',
    gradient: 'linear-gradient(135deg,#84cc16,#16a34a)',
  },
  {
    slug: 'shuttle-management',
    title: 'Shuttle Management',
    category: 'Mobile',
    type: 'School transport tracking',
    summary:
      "ShuttleOps Parent App provides real-time tracking, pickup updates, notifications and attendance insights, keeping parents informed and confident about their child's transport.",
    image: '/Portfolio/shuttle-management.jpg',
    gradient: 'linear-gradient(135deg,#14b8a6,#0f766e)',
  },
]

export const categories = ['All', ...new Set(projects.map((p) => p.category))]

export const findProject = (slug) => projects.find((p) => p.slug === slug)
