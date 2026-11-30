<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import ThePreloader from './components/ThePreloader.vue'
import SiteNav from './components/SiteNav.vue'
import SiteFooter from './components/SiteFooter.vue'

/* Preloader nur beim Einstieg über die Startseite – Besucher aus Google landen auf Leistungsseiten sofort im Inhalt */
const route = useRoute()
const showPre = route.path === '/'
const preDone = ref(false)
onMounted(() => {
  if (!showPre) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const hide = () => { preDone.value = true }
  const onLoad = () => setTimeout(hide, reduced ? 0 : 1500)
  if (document.readyState === 'complete') onLoad()
  else addEventListener('load', onLoad, { once: true })
  setTimeout(hide, 3200)
})
</script>

<template>
  <ThePreloader v-if="showPre" :done="preDone" />
  <SiteNav />
  <RouterView />
  <SiteFooter />
</template>
