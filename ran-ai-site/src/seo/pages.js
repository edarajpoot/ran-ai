// Title and description of every page, for Google and link previews.
// Used by the browser (components/layout/PageMeta.jsx) and at build time
// (scripts/prerender.js), so both always agree.
import { company } from '../content/site.js'
import { projects, findProject } from '../content/projects.js'

const STATIC_PAGES = {
  '/': {
    title: `${company.name} — Enterprise AI Solutions & Software House`,
    description:
      'Ran-AI designs, builds and deploys custom AI systems that help businesses automate operations, improve decision-making and scale efficiently.',
  },
  '/services': {
    title: `AI Services — Strategy, Development & Automation | ${company.name}`,
    description:
      'AI strategy and consulting, custom AI development, intelligent automation, enterprise integration, predictive analytics and conversational AI.',
  },
  '/portfolio': {
    title: `Portfolio — Case Studies | ${company.name}`,
    description: 'AI, web and mobile products we have designed and built, with the results they delivered.',
  },
  '/about': {
    title: `About Us | ${company.name}`,
    description: 'Who we are, how we work and why companies choose Ran-AI to build their AI and software products.',
  },
  '/contact': {
    title: `Contact — Start a Project | ${company.name}`,
    description: 'Tell us about your project. We reply within one business day with next steps and a rough estimate.',
  },
  '/industries': {
    title: `Industries — AI for Healthcare, Finance, Logistics & More | ${company.name}`,
    description:
      'AI and software built for healthcare, finance, logistics, customer service, retail and sports — fitted to how each industry really works.',
  },
  '/startup-launchpad': {
    title: `Startup Launchpad — From Idea to MVP | ${company.name}`,
    description:
      'A program for founders: validate your idea, design and build an AI-powered MVP, launch and scale, with one team and a fixed plan.',
  },
}

export const NOT_FOUND = {
  title: `Page not found | ${company.name}`,
  description: 'This page does not exist.',
  noindex: true,
}

/** Every page address, for prerendering and the sitemap. */
export const allPaths = [...Object.keys(STATIC_PAGES), ...projects.map((p) => `/portfolio/${p.slug}`)]

/** Title, description and canonical URL for a page address. */
export function getPageMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const url = `${company.url}${path === '/' ? '/' : path}`

  if (STATIC_PAGES[path]) return { ...STATIC_PAGES[path], url }

  const slug = path.match(/^\/portfolio\/([^/]+)$/)?.[1]
  const project = slug && findProject(slug)
  if (project) {
    return {
      title: `${project.title} — ${project.type} | ${company.name}`,
      description: project.summary,
      url,
    }
  }
  return { ...NOT_FOUND, url }
}