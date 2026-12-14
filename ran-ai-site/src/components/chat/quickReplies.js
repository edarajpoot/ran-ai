// Ready-made answers for the chat's quick-reply buttons.
// They are built from the content files and answered instantly in the browser:
// no Gemini call, no quota used. Edit the content files and these update too.
// `action: 'book'` adds a "Book free consultation" button under the answer.

import { company } from '../../content/site'
import { services } from '../../content/services'
import { projects } from '../../content/projects'
import { launchpad } from '../../content/launchpad'

export const QUICK_REPLIES = [
  {
    label: 'Services',
    question: 'What services do you offer?',
    answer: () =>
      `We offer ${services.length} AI services:\n${services
        .map((s) => `- **${s.title}**: ${s.tagline}`)
        .join('\n')}\n\nSee the details on ${company.url}/services`,
  },
  {
    label: 'Pricing',
    question: 'How much does a project cost?',
    answer: () =>
      "Every project is different, so we don't use a fixed price list. After a **free consultation** we send you a clear scope, timeline and **fixed price**, so you know the full cost before any work starts.",
    action: 'book',
  },
  {
    label: 'Contact',
    question: 'How can I contact you?',
    answer: () =>
      `You can reach us here:\n- **Email:** ${company.email}\n- **Phone / WhatsApp:** ${company.phone}\n- **Contact form:** ${company.url}/contact\n\nOr book a free call with our team.`,
    action: 'book',
  },
  {
    label: 'Location',
    question: 'Where are you located?',
    answer: () =>
      `We're based in **${company.address}**. Consultations are online, so you can book a call with us from anywhere.`,
    action: 'book',
  },
  {
    label: 'Projects',
    question: 'What projects have you built?',
    answer: () =>
      `Some of our recent work:\n${projects
        .map((p) => `- **${p.title}**: ${p.category}`)
        .join('\n')}\n\nSee them all on ${company.url}/portfolio`,
  },
  {
    label: 'Startup Launchpad',
    question: 'What is the Startup Launchpad?',
    answer: () => `${launchpad.text}\n\nLearn more on ${company.url}/startup-launchpad`,
  },

  {
    label: 'Process',
    question: 'How does your development process work?',
    answer: () =>
      "Our process starts with understanding your business goals and requirements. We then plan the solution, design the experience, develop the product, test it, and finally deploy it. We keep you involved throughout the process.",
    action: 'book',
  },
  {
    label: 'Technologies',
    question: 'What technologies do you use?',
    answer: () =>
      "We work with modern technologies including React, Next.js, Node.js, Flutter, Firebase, and AI-powered tools. The technology stack depends on your project's requirements.",
  },
  {
    label: 'Timeline',
    question: 'How long does it take to complete a project?',
    answer: () =>
      "Project timelines depend on the complexity, features, and requirements. During our free consultation, we'll discuss your goals and provide an estimated timeline.",
    action: 'book',
  },
  {
    label: 'Consultation',
    question: 'Is the initial consultation free?',
    answer: () =>
      "Yes! We offer a free initial consultation to understand your business, discuss your ideas, and explore how we can help. There's no obligation to proceed.",
    action: 'book',
  },
  {
    label: 'Custom Solutions',
    question: 'Can you build a custom solution for my business?',
    answer: () =>
      "Absolutely! We build tailored digital solutions based on your business needs, whether it's a web application, mobile app, SaaS platform, or AI-powered system. Book a free consultation to discuss your idea.",
    action: 'book',
  },
  {
    label: 'Industries',
    question: 'Which industries do you work with?',
    answer: () =>
      "We work with businesses across different industries, helping them build digital products, automate workflows, and integrate AI into their operations. Contact us to discuss your industry and requirements.",
    action: 'book',
  },
  {
    label: 'Maintenance',
    question: 'Do you provide ongoing support and maintenance?',
    answer: () =>
      "We can help with ongoing maintenance, bug fixes, updates, and improvements after deployment. Support arrangements can be discussed based on your project requirements.",
    action: 'book',
  },
  {
    label: 'Remote Work',
    question: 'Do you work with international clients?',
    answer: () =>
      "Yes! We can collaborate remotely with clients from different countries. Our online consultation process makes it easy to discuss requirements and manage projects from anywhere.",
    action: 'book',
  },
  {
    label: 'AI Integration',
    question: 'Can you integrate AI into my existing website or application?',
    answer: () =>
      "Yes! We can integrate AI capabilities into existing websites and applications, including intelligent chatbots, workflow automation, AI assistants, and other custom AI features. Let's discuss your requirements.",
    action: 'book',
  },
  {
    label: 'Get Started',
    question: 'How can I start a project with you?',
    answer: () =>
      "Getting started is simple! Book a free consultation, tell us about your idea and goals, and our team will discuss the next steps with you.",
    action: 'book',
  },

]