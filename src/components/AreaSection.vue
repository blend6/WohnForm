<script setup lang="ts">
import { serviceArea } from '../data/seo'

defineProps<{ service?: string }>()
</script>

<template>
  <section id="einsatzgebiet" class="section area">
    <div class="wrap area-grid">
      <header>
        <p class="eyebrow reveal">Einsatzgebiet</p>
        <h2 class="reveal">{{ service ? `${service} in Peiting` : 'Ihr Fachbetrieb in Peiting' }} und im Pfaffenwinkel.</h2>
        <p class="lead reveal">
          Unser Betrieb sitzt in der Kohlenstraße in Peiting. Von hier sind wir schnell bei Ihnen – für Beratung,
          Aufmaß und Montage{{ service ? ` rund um ${service}` : ' von Fenstern, Türen, Rollläden und mehr' }} im Landkreis Weilheim-Schongau.
        </p>
      </header>
      <ul class="area-list">
        <li v-for="o in serviceArea" :key="o" class="reveal">{{ o }}</li>
        <li class="reveal">und Umgebung</li>
      </ul>
    </div>
  </section>
</template>
