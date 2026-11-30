<script setup lang="ts">
import { RouterLink } from 'vue-router'
import BrandMark from './BrandMark.vue'
import { contact, services, brands } from '../data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="wrap footer-grid">
      <div class="f-brand">
        <BrandMark large />
        <b>WOHNFORM-BP</b><i>Fenster · Türen · Rollläden</i>
        <p class="f-claim">Qualität, die man sieht.<br>Handwerk, dem man vertraut.</p>
        <p class="mt-4 text-xs font-bold tracking-[.22em] text-white/40">{{ brands.join(' · ') }}</p>
      </div>

      <div class="f-col">
        <h4>Leistungen</h4>
        <RouterLink v-for="s in services" :key="s.title" :to="`/${s.slug}/`">{{ s.title }} in Peiting</RouterLink>
      </div>

      <div class="f-col">
        <h4>Unternehmen</h4>
        <RouterLink to="/#ueber-uns">Über uns</RouterLink><RouterLink to="/#referenzen">Referenzen</RouterLink><RouterLink to="/#ablauf">Ablauf</RouterLink><RouterLink to="/#kontakt">Kontakt</RouterLink>
      </div>

      <div class="f-col">
        <h4>Kontakt</h4>
        <span>{{ contact.owner }}</span>
        <a :href="contact.whatsappHref" target="_blank" rel="noopener">{{ contact.phone }}</a>
        <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
        <span>{{ contact.street }}<br>{{ contact.city }}</span>
        <span>{{ contact.hours }}</span>
      </div>
    </div>

    <div class="wrap footer-bar">
      <span>© {{ year }} WOHNFORM-BP · Fenster · Türen · Rollläden</span>
      <span class="f-legal"><RouterLink to="/impressum/">Impressum</RouterLink><RouterLink to="/datenschutz/">Datenschutz</RouterLink></span>
    </div>
  </footer>
</template>
