<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import BrandMark from './BrandMark.vue'
import { navLinks, contact } from '../data/site'

const open = ref(false)
const solid = ref(false)

const route = useRoute()
const isHome = computed(() => route.path === '/')
/* Kontakt-Button springt auf Leistungsseiten zum eigenen Formular, auf Rechtsseiten zur Startseite */
const contactTo = computed(() => (route.meta.legal ? '/#kontakt' : { hash: '#kontakt' }))

const onScroll = () => { solid.value = window.scrollY > (isHome.value ? window.innerHeight * 0.82 : 60) }
watch(() => route.path, () => { open.value = false; requestAnimationFrame(onScroll) })
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav" :class="{ open, solid }">
    <RouterLink to="/" class="nav-brand" aria-label="WOHNFORM-BP Startseite">
      <BrandMark />
      <span class="brand-text">
        <b>WOHNFORM-BP</b>
        <i>Fenster · Türen · Rollläden</i>
      </span>
    </RouterLink>

    <nav class="nav-links">
      <RouterLink v-for="l in navLinks" :key="l.href" :to="l.href" @click="open = false">{{ l.label }}</RouterLink>
    </nav>

    <div class="nav-right">
      <a :href="contact.whatsappHref" target="_blank" rel="noopener" class="nav-phone">{{ contact.phone }}</a>
      <RouterLink :to="contactTo" class="btn btn-solid nav-cta">Kontakt</RouterLink>
      <button
        class="burger"
        :aria-label="open ? 'Menü schließen' : 'Menü öffnen'"
        :aria-expanded="open"
        @click="open = !open"
      ><span /><span /></button>
    </div>
  </header>
</template>
