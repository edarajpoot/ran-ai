# Ran-AI — Company Website

Multi-page React + JavaScript website for Ran-AI, built with Vite. The home page opens with a scroll-driven animation: the animated Ran-AI logo moves to the centre, then code cards, dashboards, a phone app and tech badges burst out of it.

**Stack:** React 19 · Vite · React Router · Framer Motion · Lenis (smooth scroll) · lucide-react (icons) · Prettier · oxlint

## Pages

| Address               | Page                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------- |
| `/`                   | Home: scroll animation, services preview, featured work, process, testimonials                                |
| `/services`           | Every service in detail: description, what's included, technologies, process, FAQ                             |
| `/portfolio`          | All projects, with filters (All / AI / Web / Mobile)                                                          |
| `/portfolio/:project` | Case study for each project: challenge, solution, results, next project (one page per project, automatically) |
| `/about`              | Story, mission and vision, values, why choose us, team                                                        |
| `/contact`            | Contact details, what happens next, contact form, FAQ                                                         |
| anything else         | 404 page                                                                                                      |

## Getting started

Requires [Node.js](https://nodejs.org) 20+.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command                | What it does                                                              |
| ---------------------- | ------------------------------------------------------------------------- |
| `npm run dev`          | Development server with hot reload                                        |
| `npm run build`        | Production build in `dist/`: every page prerendered, plus sitemap and 404 |
| `npm run preview`      | Serve the production build locally                                        |
| `npm run lint`         | Check code with oxlint                                                    |
| `npm run format`       | Format code with Prettier                                                 |
| `npm run build:single` | Whole site as one HTML file (for quick previews)                          |

## Editing content

All text lives in **`src/content/`**. Lines marked `TODO` are placeholders: replace them before launch.

| File          | What's in it                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------ |
| `site.js`     | Company name, contact details, domain, social links, Formspree ID, menu, section on/off switches |
| `home.js`     | Home page headline, intro, stats, "Have an idea?" band                                           |
| `services.js` | Every service (short + full description, features, technologies) and the FAQ                     |
| `projects.js` | Portfolio projects and their case studies                                                        |
| `about.js`    | Story, mission, vision, values, reasons to choose you, team                                      |
| `shared.js`   | Process steps and testimonials (used on several pages)                                           |

Page titles and descriptions for Google are in **`src/seo/pages.js`**.

**Adding a project:** add an entry to `projects.js`. Its case study page, portfolio card, filter and sitemap entry are created automatically. For a screenshot, put an image in `public/` and set `image: '/my-project.jpg'`.

**Adding a service:** add an entry to `services.js`. The icon must be one of those listed in `src/components/ui/Icon.jsx` (add more from [lucide.dev](https://lucide.dev/icons)).

**Team photos:** put images in `public/team/` and set `photo: '/team/name.jpg'`.

**Before going live:** replace placeholder stats, projects, testimonials and team, or switch them off in `show` in `site.js`.

## Contact form

1. Create a free form at [formspree.io](https://formspree.io).
2. Copy its ID (the part after `/f/`) into `formspreeId` in `src/content/site.js`.

Messages then arrive in your inbox, with a built-in spam trap. While `formspreeId` is empty, the form opens the visitor's email app instead.

## SEO

- `npm run build` **prerenders every page** into its own HTML file (`dist/services/index.html`, `dist/portfolio/docuai/index.html` …), so search engines and link previews get the full content of each page without running JavaScript.
- Each page has its own title, description, canonical URL and Open Graph / Twitter tags. When visitors move between pages, the browser tab title updates too.
- Organization structured data (JSON-LD), `sitemap.xml` (all pages), `robots.txt` and a `404.html` are generated at build time from `company.url`.
- `public/og-image.jpg` (1200×630) is the image shown when a link is shared on WhatsApp, LinkedIn and similar apps.

## Accessibility

- Visitors who turn off animations in their device settings get a static home hero and no smooth scrolling.
- Skip-to-content link, visible keyboard focus, labelled menu button (closes with Esc), current page marked in the menu.
- Keyboard focus moves to the new page after navigating.
- Portfolio filters announce how many projects are shown. The FAQ uses native, keyboard-friendly disclosure widgets.
- Decorative animation is hidden from screen readers; text colours meet WCAG AA contrast.

## Project structure

```
src/
├─ content/                   all site text (see "Editing content")
├─ seo/
│  ├─ pages.js                title + description of every page
│  └─ head.js                 builds the <head> tags at build time
├─ pages/                     one file per page (+ its CSS)
├─ components/
│  ├─ layout/                 Layout, Navbar, Footer, PageMeta, ScrollManager
│  ├─ hero/                   home scroll animation, Logo, burst items
│  ├─ sections/               ServicesPreview, FeaturedWork, Process, Testimonials, Contact, ContactForm
│  ├─ portfolio/              ProjectCard, ProjectVisual
│  └─ ui/                     PageHeader, CtaBand, Faq, Reveal, SectionHead, Pill, Icon, spotlight
├─ hooks/                     useViewport, usePrefersReducedMotion, useSmoothScroll
├─ lib/sendMessage.js         contact form delivery
├─ styles/global.css          design tokens, buttons, cards, shared layout
├─ App.jsx                    routes
├─ main.jsx                   browser entry
└─ entry-server.jsx           build-time entry used by scripts/prerender.js
scripts/prerender.js          renders every page to static HTML after the build
public/                       favicon, app icons, og-image, manifest, original logo
```

Each component keeps its styles in a `.css` file next to it.

## Logo

The logo is redrawn as SVG in `components/hero/Logo.jsx` (original image kept at `public/logo-original.png`).

- `variant="hero"`: animated. The mesh draws in, signals run along the lines, nodes pulse, electrons orbit and the orbits sway.
- `variant="small"`: static and thicker, for the navbar and footer.

Logo colours are in `components/hero/Logo.css`.

## Deploying

Set `company.url` in `src/content/site.js` to your real domain, then run `npm run build` and upload the contents of `dist/`:

- **Vercel / Netlify:** connect the GitHub repo. Build command `npm run build`, output folder `dist`. Both serve `404.html` for unknown addresses automatically.
- **Hostinger / cPanel:** upload everything inside `dist/` to `public_html`. To use the custom 404 page, add `ErrorDocument 404 /404.html` to `.htaccess`.
