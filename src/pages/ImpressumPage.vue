<script setup lang="ts">
import { contact } from '../data/site'
import { usePageSeo } from '../data/seo'

usePageSeo({
  title: 'Impressum | WOHNFORM-BP Peiting',
  description: 'Impressum von WOHNFORM-BP, Inhaber Bajram Prvetica, Kohlenstraße 3b, 86971 Peiting – Fenster, Türen und Rollläden.',
  path: '/impressum/',
})
</script>

<template>
  <main id="top">
    <section class="page-hero page-hero-sm">
      <div class="wrap">
        <p class="eyebrow">Rechtliches</p>
        <h1 class="page-title">Impressum</h1>
      </div>
    </section>

    <section class="section">
      <div class="wrap prose prose-narrow legal">
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          WOHNFORM-BP<br>
          Inhaber: {{ contact.owner }}<br>
          {{ contact.street }}<br>
          {{ contact.city }}<br>
          Deutschland
        </p>

        <h2>Kontakt</h2>
        <p>
          Telefon: <a href="tel:+4915755132616">{{ contact.phone }}</a><br>
          E-Mail: <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
        </p>

        <!--
          TODO (vom Inhaber zu ergänzen, falls zutreffend):
          - Umsatzsteuer-ID gemäß § 27a UStG
          - Eintragung in der Handwerksrolle (Handwerkskammer für München und Oberbayern) / Berufsbezeichnung
        -->

        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>{{ contact.owner }}, {{ contact.street }}, {{ contact.city }}</p>

        <h2>Verbraucherstreitbeilegung</h2>
        <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>

        <h2>Haftung für Inhalte und Links</h2>
        <p>Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Für Inhalte externer Websites, auf die wir verlinken, sind ausschließlich deren Betreiber verantwortlich.</p>

        <h2>Urheberrecht</h2>
        <p>Die Inhalte und Werke auf dieser Website unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung und Verbreitung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des Inhabers.</p>
      </div>
    </section>
  </main>
</template>
