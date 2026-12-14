// Builds the <head> tags written into the HTML at build time.
import { company, seo } from '../content/site.js'

const escape = (value) =>
  String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** Tags that are the same on every page: site name, theme, structured data. */
export function siteHeadTags() {
  const sameAs = Object.values(company.socials).filter(Boolean)
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: company.url,
    logo: `${company.url}/icon-512.png`,
    email: company.email,
    telephone: company.phone,
    address: company.address,
    description: company.tagline,
    ...(sameAs.length && { sameAs }),
  }

  return `
    <meta name="theme-color" content="${seo.themeColor}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escape(company.name)}" />
    <meta property="og:image" content="${company.url}${seo.ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${company.url}${seo.ogImage}" />
    <script type="application/ld+json">${JSON.stringify(organization).replace(/</g, '\\u003c')}</script>`
}

/** Tags that change per page. Wrapped in markers so the build can swap them. */
export function pageHeadTags(meta) {
  return `<!-- page-tags -->
    <title>${escape(meta.title)}</title>
    <meta name="description" content="${escape(meta.description)}" />
    <link rel="canonical" href="${meta.url}" />
    <meta property="og:title" content="${escape(meta.title)}" />
    <meta property="og:description" content="${escape(meta.description)}" />
    <meta property="og:url" content="${meta.url}" />
    <meta name="twitter:title" content="${escape(meta.title)}" />
    <meta name="twitter:description" content="${escape(meta.description)}" />${
      meta.noindex ? '\n    <meta name="robots" content="noindex" />' : ''
    }
    <!-- /page-tags -->`
}
