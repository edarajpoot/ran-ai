// Text for the About page. TODO: replace with your real story and team.

export const about = {
  intro:
    "We're on a mission to democratize enterprise AI—making sophisticated artificial intelligence accessible, practical, and transformative for businesses of all sizes.",
  story: [
    'We started Ran-AI with a simple belief: AI should solve real business problems, not just look impressive in a demo. Too many companies were sold expensive experiments that never reached their customers.',
    'So we work differently. Every project starts with a clear goal you can measure, and we ship working software early so you can see progress every week. Our engineers, designers and AI specialists sit on one team, which means fewer hand-offs and faster results.',
    'Today we build AI assistants, web platforms and mobile apps for companies across finance, healthcare, logistics and retail.',
  ],
}

// Mission and vision blocks with a photo collage. `images`: two small photos then one tall photo.
// TODO: swap the placeholder photos in /public/about for full-size originals.
export const mission = {
  eyebrow: 'Our mission',
  title: 'Intelligent AI systems for',
  highlight: 'real impact.',
  text: 'To empower organizations with intelligent AI systems that augment human capabilities, automate complex workflows, and unlock new opportunities for growth and innovation. We believe AI should be accessible, ethical, and deliver tangible business value.',
  images: [
    { src: '/about/mission-1.jpg', alt: 'Target symbol held up against office towers' },
    { src: '/about/mission-2.jpg', alt: 'Dart in the centre of a dartboard' },
    { src: '/about/mission-3.jpg', alt: 'Team members giving each other a high five' },
  ],
}

export const vision = {
  eyebrow: 'Our vision',
  title: 'AI transforming every industry',
  highlight: 'worldwide.',
  text: 'A world where every organization, from startups to enterprises, can harness the full power of AI to solve their most challenging problems, make better decisions, and create exceptional experiences for their customers.',
  images: [
    { src: '/about/vision-1.jpg', alt: 'Close-up of an eye with a digital scanning overlay' },
    { src: '/about/vision-2.jpg', alt: 'Woman reaching towards a bright screen' },
    { src: '/about/vision-3.jpg', alt: 'Two colleagues testing a VR headset in front of a data wall' },
  ],
}

export const valuesHead = {
  eyebrow: 'Our values',
  title: 'Our core',
  highlight: 'values.',
  text: 'The principles that guide how we build, partner, and deliver exceptional AI solutions.',
}

// "Explore how AI transforms modern businesses" cards. Add as many as you like.
export const explore = [
  {
    title: 'AI in Customer Operations',
    text: 'Assistants and chatbots that answer customers instantly, day and night, and hand complex cases to your team.',
    image: '/about/explore-1.jpg',
  },
  {
    title: 'AI for Decision Intelligence',
    text: 'Dashboards and forecasts that turn your data into clear, confident business decisions.',
    image: '/about/explore-2.jpg',
  },
  {
    title: 'AI-Powered Workflow Automation',
    text: 'Repetitive tasks handled automatically, so your people can focus on the work that matters.',
    image: '/about/explore-3.jpg',
  },
]

export const stats = [
  { value: '120+', label: 'Projects delivered' },
  { value: '40+', label: 'Happy clients' },
  { value: '6', label: 'Industries served' },
  { value: '24/7', label: 'Support' },
]

export const values = [
  {
    icon: 'Lightbulb',
    title: 'Innovation First',
    text: "We push the boundaries of what's possible with AI, constantly exploring new technologies and methodologies.",
  },
  {
    icon: 'ShieldCheck',
    title: 'Trust & Security',
    text: 'Enterprise-grade security and ethical AI practices are at the core of everything we build.',
  },
  {
    icon: 'Trophy',
    title: 'Customer Success',
    text: "Your success is our success. We're committed to delivering measurable business outcomes.",
  },
  {
    icon: 'Rocket',
    title: 'Speed to Value',
    text: 'We believe in rapid iteration and deployment to get you results faster, without compromising quality.',
  },
]

export const reasons = [
  'One team for AI, web, mobile and design',
  'Fixed-price estimates before work starts',
  'Weekly demos so you always see progress',
  'You own all code and designs',
  'Support and improvements after launch',
  'Working hours that overlap with the Gulf, Europe and the US',
]

// TODO: your real team. `photo` is optional: put an image in /public and write e.g. '/team/ali.jpg'
export const team = [
  { name: 'Ali Raza', role: 'Founder & CEO', photo: '/team/team1.jpg' },
  { name: 'Sara Khan', role: 'Head of AI', photo: '/team/team2.jpg' },
  { name: 'Usman Tariq', role: 'Lead Engineer', photo: '/team/team3.jpg' },
  { name: 'Hina Malik', role: 'Design Lead', photo: '/team/team4.jpg' },
]
