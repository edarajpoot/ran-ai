// Text for the Startup Launchpad page.
// TODO: check the timelines, what each program includes and the perks match what you really offer.

export const launchpad = {
  eyebrow: 'Startup Launchpad',
  title: 'Building the Future of Intelligent',
  highlight: 'Enterprise.',
  text: 'Ran AI Launchpad helps startups design, build, and scale AI-powered products with speed and clarity.',
}

// The journey: a rocket travels along these steps as the visitor scrolls.
export const journey = {
  eyebrow: 'How it works',
  title: 'Your launch',
  highlight: 'journey.',
  text: 'Five clear stages, each with something real you can show users and investors.',
  steps: [
    {
      icon: 'Lightbulb',
      when: 'Week 1–2',
      title: 'Validate',
      text: 'We test the idea with real users and the market before any code is written.',
    },
    {
      icon: 'PenTool',
      when: 'Week 2–4',
      title: 'Design',
      text: 'User flows, a clickable prototype and a clean, modern interface.',
    },
    {
      icon: 'Code',
      when: 'Week 4–10',
      title: 'Build the MVP',
      text: 'The core features, with AI built in where it adds real value. Weekly demos.',
    },
    {
      icon: 'Rocket',
      when: 'Week 10–12',
      title: 'Launch',
      text: 'App stores, cloud hosting, analytics and a smooth go-live with your first users.',
    },
    {
      icon: 'ChartNoAxesCombined',
      when: 'After launch',
      title: 'Scale',
      text: 'We improve the product from real data and grow the team and tech with you.',
    },
  ],
}

// Programs. `featured: true` highlights one card.
export const programs = {
  eyebrow: 'Programs',
  title: 'Pick where you',
  highlight: 'start.',
  text: 'Join at the stage that fits you. Every program ends with something you own completely.',
  items: [
    {
      icon: 'Target',
      name: 'Validation Sprint',
      duration: '2 weeks',
      for: 'You have an idea and want to know if it is worth building.',
      includes: [
        'Market and competitor research',
        'User interviews and problem check',
        'Feature list and MVP scope',
        'Clickable prototype',
        'Cost and timeline estimate',
      ],
    },
    {
      icon: 'Rocket',
      name: 'MVP Launch',
      duration: '8–12 weeks',
      featured: true,
      badge: 'Most popular',
      for: 'You are ready to build and put a real product in front of users.',
      includes: [
        'Everything in Validation Sprint',
        'UI/UX design for web or mobile',
        'MVP development with AI features',
        'Cloud setup, testing and launch',
        'Analytics and investor-ready demo',
      ],
    },
    {
      icon: 'ChartNoAxesCombined',
      name: 'Growth Partner',
      duration: 'Ongoing',
      for: 'You have launched and need a tech team to grow with you.',
      includes: [
        'Dedicated developers and designer',
        'New features every sprint',
        'Scaling, performance and security',
        'AI automation of operations',
        'Monthly product and data review',
      ],
    },
  ],
}

export const perks = {
  eyebrow: 'Why founders choose us',
  title: 'Built for',
  highlight: 'startups.',
  items: [
    {
      icon: 'Target',
      title: 'Fixed scope and price',
      text: 'You know the cost and timeline before we start. No surprises.',
    },
    { icon: 'ShieldCheck', title: 'You own everything', text: 'All code, designs and data are yours from day one.' },
    {
      icon: 'Sparkles',
      title: 'AI built in',
      text: 'Chatbots, smart search and automation that make your product stand out.',
    },
    {
      icon: 'Trophy',
      title: 'Investor-ready',
      text: 'A polished demo and clear tech story for your pitch and due diligence.',
    },
    {
      icon: 'Workflow',
      title: 'Ready to scale',
      text: 'Modern cloud architecture that grows from 10 users to 100,000.',
    },
    {
      icon: 'MessageCircle',
      title: 'A real partner',
      text: 'Weekly demos, a shared board and a team that answers fast.',
    },
  ],
}

export const apply = {
  eyebrow: 'Apply',
  title: 'Ready to launch',
  highlight: 'your idea?',
  text: 'Tell us about your idea. We reply within two business days, and the first call is free.',
  whoTitle: 'Who should apply',
  who: [
    'Founders with an idea or an early prototype',
    'Startups preparing for a pre-seed or seed round',
    'Businesses launching a new digital product',
    'Teams that want AI at the core of their product',
  ],
  steps: [
    { title: 'Share your idea', text: 'Fill in a short form or book a call.' },
    { title: 'Free strategy call', text: 'We talk through your goals, users and budget.' },
    { title: 'Get your plan', text: 'A clear scope, timeline and fixed price.' },
  ],
}

// FAQ, shown next to the puzzle cube. The first question starts open.
export const launchpadFaq = {
  eyebrow: 'FAQ',
  title: 'Questions founders',
  highlight: 'ask us.',
  text: 'Everything you need to know about the Startup Launchpad.',
  helpTitle: 'Still have a question?',
  helpText: 'Talk to our team. The first call is free.',
  items: [
    {
      question: 'Who can apply to the Startup Launchpad?',
      answer:
        'Any early-stage startup founder or team with a validated idea can apply. We welcome applicants from all industries and backgrounds.',
    },
    {
      question: 'What is the duration of the program?',
      answer: 'The Startup Launchpad runs for 12 weeks, with access to mentors, workshops and networking events.',
    },
    {
      question: 'Is there any cost to join the program?',
      answer: 'The program is completely free to join. We believe in removing financial barriers.',
    },
    {
      question: 'How do I submit my application?',
      answer: 'Fill out the online application form on our website with your startup idea and current stage.',
    },
    {
      // TODO: Q2 2026 has passed — update to your next real start date
      question: 'When does the next cohort start?',
      answer: 'Our next cohort begins in Q2 2026. Apply early to secure your spot.',
    },
  ],
}