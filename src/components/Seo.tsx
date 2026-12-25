import { Head } from 'vite-react-ssg'
import type { Faq } from '../content/pages'

const SITE = 'https://lumenixsourcing.com'
const ORG_ID = `${SITE}/#org`
const FOUNDER_ID = `${SITE}/#founder`

const organisation = {
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: 'Lumenix Global Sourcing Limited',
  alternateName: 'Lumenix',
  url: `${SITE}/`,
  logo: `${SITE}/images/lumenix-master.png`,
  image: `${SITE}/images/og-image.png`,
  email: 'bartek@lumenixsourcing.com',
  telephone: '+8615914302034',
  foundingDate: '2026-06-16',
  founder: { '@id': FOUNDER_ID },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'RM03, 24/F, Ho King Comm Ctr, 2-16 Fayuen St, Mong Kok',
    addressLocality: 'Hong Kong',
    addressCountry: 'HK',
  },
  areaServed: ['US', 'EU', 'GB'],
  knowsAbout: [
    'China sourcing',
    'supplier verification',
    'certificate-to-model matching',
    'quotation comparison',
    'sample coordination',
    'purchase order management',
    'weekly replenishment',
    'multi-SKU reorder management',
    'freight and 3PL coordination',
  ],
}

const founder = {
  '@type': 'Person',
  '@id': FOUNDER_ID,
  name: 'Bartosz Pawlak',
  alternateName: 'Bartek',
  jobTitle: 'Director & CEO',
  worksFor: { '@id': ORG_ID },
  url: `${SITE}/about/`,
}

type SeoProps = {
  path: string
  title: string
  description: string
  kind?: 'website' | 'service' | 'article' | 'about' | 'legal' | 'notfound'
  heading?: string
  faqs?: Faq[]
  noindex?: boolean
}

export default function Seo({
  path,
  title,
  description,
  kind = 'website',
  heading,
  faqs = [],
  noindex = false,
}: SeoProps) {
  const canonical = `${SITE}${path}`
  const pageId = `${canonical}#webpage`
  const graph: Record<string, unknown>[] = [organisation, founder]

  if (kind === 'website') {
    graph.push({
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Lumenix Global Sourcing Limited',
      publisher: { '@id': ORG_ID },
    })
  }

  graph.push({
    '@type': kind === 'about' ? 'AboutPage' : 'WebPage',
    '@id': pageId,
    url: canonical,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': ORG_ID },
  })

  if (kind === 'service') {
    graph.push({
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: heading || title,
      description,
      provider: { '@id': ORG_ID },
      areaServed: ['US', 'EU', 'GB'],
      serviceArea: {
        '@type': 'Place',
        name: 'Mainland China',
      },
      url: canonical,
    })
  }

  if (kind === 'article') {
    graph.push({
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: heading || title,
      description,
      mainEntityOfPage: { '@id': pageId },
      author: { '@id': FOUNDER_ID },
      publisher: { '@id': ORG_ID },
      dateModified: '2026-12-25',
      image: `${SITE}/images/og-image.png`,
      inLanguage: 'en',
    })
  }

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      isPartOf: { '@id': pageId },
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    })
  }

  if (path !== '/') {
    const label = path.includes('case-studies')
      ? 'Case study'
      : path.includes('guides')
        ? 'Guide'
        : path.includes('supplier-verification')
          ? 'Supplier verification'
          : path.includes('weekly-replenishment')
            ? 'Replenishment'
            : path.includes('cost')
              ? 'Sourcing costs'
              : path.includes('about')
                ? 'About'
                : path.includes('privacy')
                  ? 'Privacy'
                  : 'Terms'
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: label, item: canonical },
      ],
    })
  }

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta name="robots" content={noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'} />
      <meta property="og:type" content={kind === 'article' ? 'article' : 'website'} />
      <meta property="og:site_name" content="Lumenix Global Sourcing Limited" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${SITE}/images/og-image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Lumenix Global Sourcing — your sourcing office in China" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${SITE}/images/og-image.png`} />
      <script type="application/ld+json">{JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
    </Head>
  )
}
