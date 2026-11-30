import { useHead } from '@unhead/vue'

/** Kanonische Domain – ohne abschließenden Slash */
export const SITE_URL = 'https://wohnform-bp.de'
export const BUSINESS_ID = `${SITE_URL}/#business`

/**
 * Orte im Einzugsgebiet. Erscheinen auf allen Leistungsseiten und im Schema "areaServed".
 * Nur Orte eintragen, die tatsächlich angefahren werden.
 */
export const serviceArea = [
  'Peiting', 'Schongau', 'Altenstadt', 'Hohenpeißenberg', 'Peißenberg', 'Rottenbuch',
  'Steingaden', 'Wildsteig', 'Burggen', 'Bernbeuren', 'Weilheim',
] as const

/**
 * Offizielle Profile des Betriebs (Google-Unternehmensprofil, Facebook, Instagram …).
 * Sobald die Links feststehen, hier eintragen → landen automatisch im Schema als "sameAs".
 */
export const sameAs: string[] = []

interface PageSeo {
  title: string
  description: string
  /** Pfad mit führendem und abschließendem Slash, z. B. "/fenster-peiting/" */
  path: string
  schema?: object[]
  noindex?: boolean
}

/** Setzt Title, Description, Canonical, Open Graph und JSON-LD für eine Seite */
export function usePageSeo(o: PageSeo) {
  const url = SITE_URL + o.path
  useHead({
    title: o.title,
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: o.description },
      { name: 'robots', content: o.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1' },
      { property: 'og:url', content: url },
      { property: 'og:title', content: o.title },
      { property: 'og:description', content: o.description },
      { name: 'twitter:title', content: o.title },
      { name: 'twitter:description', content: o.description },
    ],
    script: (o.schema ?? []).map((s) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(s) })),
  })
}

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name, item: SITE_URL + it.path,
  })),
})

export const faqSchema = (faq: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})
