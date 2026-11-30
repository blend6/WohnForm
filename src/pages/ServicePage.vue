<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ServiceIcon from '../components/ServiceIcon.vue'
import StepsSection from '../components/StepsSection.vue'
import AreaSection from '../components/AreaSection.vue'
import ContactSection from '../components/ContactSection.vue'
import { servicePages, servicePageBySlug } from '../data/servicePages'
import { contact } from '../data/site'
import { usePageSeo, breadcrumb, faqSchema, BUSINESS_ID, SITE_URL, serviceArea } from '../data/seo'
import { useScrollMotion } from '../composables/useScrollMotion'

const props = defineProps<{ slug: string }>()
const page = servicePageBySlug(props.slug)!
const others = servicePages.filter((p) => p.slug !== page.slug)
const path = `/${page.slug}/`

usePageSeo({
  title: page.title,
  description: page.description,
  path,
  schema: [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: `${page.name} in Peiting`,
      serviceType: page.name,
      description: page.description,
      url: SITE_URL + path,
      provider: { '@id': BUSINESS_ID },
      areaServed: serviceArea.map((name) => ({ '@type': 'City', name })),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: page.offersTitle,
        itemListElement: page.offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.title, description: o.text } })),
      },
    },
    breadcrumb([{ name: 'Startseite', path: '/' }, { name: `${page.name} in Peiting`, path }]),
    faqSchema(page.faq),
  ],
})
useScrollMotion()
</script>

<template>
  <main id="top">
    <!-- Kopfbereich -->
    <section class="page-hero">
      <div class="wrap">
        <nav class="crumbs" aria-label="Brotkrumen">
          <RouterLink to="/">Startseite</RouterLink><span aria-hidden="true">/</span><span aria-current="page">{{ page.name }} in Peiting</span>
        </nav>
        <p class="eyebrow">WOHNFORM-BP · Peiting im Pfaffenwinkel</p>
        <h1 class="page-title">{{ page.h1 }}</h1>
        <p class="hero-sub">{{ page.lead }}</p>
        <div class="hero-cta">
          <a href="#kontakt" class="btn btn-solid btn-lg">Kostenlose Beratung anfordern</a>
          <a :href="contact.whatsappHref" target="_blank" rel="noopener" class="btn btn-ghost btn-lg">WhatsApp: {{ contact.phone }}</a>
        </div>
      </div>
    </section>

    <!-- Einleitung -->
    <section class="section">
      <div class="wrap sp-intro">
        <div class="prose">
          <p v-for="(t, i) in page.intro" :key="i" class="reveal">{{ t }}</p>
          <ul class="check">
            <li v-for="b in page.benefits" :key="b" class="reveal"><i /><b>{{ b }}</b></li>
          </ul>
        </div>
        <figure class="sp-figure reveal">
          <img :src="page.image" :alt="page.imageAlt" width="900" height="1100" loading="eager" fetchpriority="high">
        </figure>
      </div>
    </section>

    <!-- Angebot -->
    <section class="section pt-0!">
      <div class="wrap">
        <header class="sec-head">
          <p class="eyebrow reveal">Leistungen</p>
          <h2 class="reveal">{{ page.offersTitle }}</h2>
        </header>
        <div class="cards">
          <article v-for="o in page.offers" :key="o.title" class="card reveal">
            <div class="card-art"><ServiceIcon :name="page.icon" /></div>
            <h3>{{ o.title }}</h3>
            <p>{{ o.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Ratgeber-Text -->
    <section class="section why">
      <div class="wrap prose prose-narrow">
        <h2 class="reveal">{{ page.deepTitle }}</h2>
        <p v-for="(t, i) in page.deep" :key="i" class="reveal">{{ t }}</p>
      </div>
    </section>

    <StepsSection heading="So läuft Ihr Auftrag ab – in vier Schritten." />

    <!-- FAQ -->
    <section class="section why">
      <div class="wrap prose-narrow">
        <header class="sec-head">
          <p class="eyebrow reveal">Häufige Fragen</p>
          <h2 class="reveal">Fragen zu {{ page.name }} in Peiting</h2>
        </header>
        <div class="faq">
          <details v-for="(f, i) in page.faq" :key="f.q" class="reveal" :open="i === 0">
            <summary>{{ f.q }}</summary>
            <p>{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <AreaSection :service="page.name" />

    <!-- Weitere Leistungen (interne Verlinkung) -->
    <section class="section pt-0!">
      <div class="wrap">
        <header class="sec-head">
          <p class="eyebrow reveal">Weitere Leistungen</p>
          <h2 class="reveal">Alles rund um Fenster und Türen aus einer Hand.</h2>
        </header>
        <ul class="sp-links">
          <li v-for="o in others" :key="o.slug" class="reveal">
            <RouterLink :to="`/${o.slug}/`"><ServiceIcon :name="o.icon" /><span>{{ o.name }} in Peiting</span></RouterLink>
          </li>
        </ul>
      </div>
    </section>

    <ContactSection :topic="page.topic" />
  </main>
</template>
