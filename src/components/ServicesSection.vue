<script setup lang="ts">
import { RouterLink } from 'vue-router'
import ServiceIcon from './ServiceIcon.vue'
import { services } from '../data/site'
import detail from '../assets/img/detail.webp'
</script>

<template>
  <section id="leistungen" class="section">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow reveal">Unsere Leistungen</p>
        <h2 class="reveal">Fenster, Türen &amp; Rollläden in Peiting.</h2>
        <p class="lead reveal">Beratung, Aufmaß und fachgerechte Montage — WOHNFORM-BP ist Ihr Ansprechpartner für Fenster, Türen und weitere Leistungen in Peiting und Umgebung.</p>
      </header>

      <div class="cards">
        <article v-for="s in services" :key="s.title" class="card reveal" tabindex="0">
          <div class="card-art"><ServiceIcon :name="s.icon" /></div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
          <ul class="chips"><li v-for="c in s.chips" :key="c">{{ c }}</li></ul>
          <RouterLink :to="`/${s.slug}/`" class="card-link">{{ s.title }} in Peiting <span aria-hidden="true">→</span></RouterLink>
        </article>
      </div>

      <figure class="ph ph-detail reveal">
        <img
          :src="detail"
          alt="Detailaufnahme einer Aluminium-Fensterecke mit Dichtung und Dreifachverglasung"
          loading="lazy" data-parallax="0.16" data-zoom="0.06"
        >
        <figcaption>Gehrungsstoß, Dichtungsebene und Randverbund — hier entscheidet sich, was ein Fenster wirklich kann.</figcaption>
      </figure>
    </div>
  </section>
</template>
