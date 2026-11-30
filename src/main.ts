import { ViteSSG } from 'vite-ssg'
import type { RouteRecordRaw } from 'vue-router'
import '@fontsource-variable/archivo/wght.css'
import App from './App.vue'
import { servicePages } from './data/servicePages'
import './styles/main.css'

/**
 * Jede Route wird beim Build als eigene HTML-Datei vorgerendert (/fenster-peiting/index.html …).
 * Eigene URLs pro Leistung = eigene Chance auf ein Google-Ranking für „Fenster Peiting“, „Türen Peiting“ usw.
 */
export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('./pages/HomePage.vue') },
  ...servicePages.map((p) => ({
    path: `/${p.slug}/`,
    name: p.slug,
    component: () => import('./pages/ServicePage.vue'),
    props: { slug: p.slug },
  })),
  { path: '/impressum/', name: 'impressum', component: () => import('./pages/ImpressumPage.vue'), meta: { legal: true } },
  { path: '/datenschutz/', name: 'datenschutz', component: () => import('./pages/DatenschutzPage.vue'), meta: { legal: true } },
]

export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 84, behavior: 'smooth' }
    return { top: 0 }
  },
})
