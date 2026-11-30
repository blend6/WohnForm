<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue'
import TrustBar from '../components/TrustBar.vue'
import ServicesSection from '../components/ServicesSection.vue'
import InteriorBand from '../components/InteriorBand.vue'
import ExplodeSection from '../components/ExplodeSection.vue'
import WhySection from '../components/WhySection.vue'
import StepsSection from '../components/StepsSection.vue'
import ReferencesSection from '../components/ReferencesSection.vue'
import QuoteSection from '../components/QuoteSection.vue'
import AreaSection from '../components/AreaSection.vue'
import ContactSection from '../components/ContactSection.vue'
import { useScrollMotion } from '../composables/useScrollMotion'
import { usePageSeo } from '../data/seo'

usePageSeo({
  title: 'Fenster, Türen & Rollläden in Peiting | WOHNFORM-BP',
  description: 'WOHNFORM-BP aus Peiting: Fenster, Haustüren, Rollläden, Insektenschutz, Garagentore und Sonnenschutz. Kostenlose Beratung, Aufmaß und Montage im Pfaffenwinkel.',
  path: '/',
})
useScrollMotion()
</script>

<template>
  <main id="top">
    <HeroSection />
    <TrustBar />
    <ServicesSection />
    <InteriorBand />
    <ExplodeSection />
    <WhySection />
    <StepsSection />
    <ReferencesSection />
    <QuoteSection />
    <AreaSection />
    <ContactSection />
  </main>
</template>
