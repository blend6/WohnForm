<script setup lang="ts">
import { contact } from '../data/site'
import { usePageSeo } from '../data/seo'

usePageSeo({
  title: 'Datenschutzerklärung | WOHNFORM-BP Peiting',
  description: 'Datenschutzerklärung von WOHNFORM-BP aus Peiting: welche Daten beim Besuch der Website und bei Anfragen verarbeitet werden.',
  path: '/datenschutz/',
  noindex: true,
})
</script>

<template>
  <main id="top">
    <section class="page-hero page-hero-sm">
      <div class="wrap">
        <p class="eyebrow">Rechtliches</p>
        <h1 class="page-title">Datenschutzerklärung</h1>
      </div>
    </section>

    <section class="section">
      <div class="wrap prose prose-narrow legal">
        <h2>1. Verantwortlicher</h2>
        <p>
          WOHNFORM-BP, Inhaber {{ contact.owner }}<br>
          {{ contact.street }}, {{ contact.city }}<br>
          Telefon: {{ contact.phone }} · E-Mail: <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
        </p>

        <h2>2. Allgemeines</h2>
        <p>Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung dieser Website und zur Bearbeitung Ihrer Anfragen erforderlich ist. Diese Website verwendet keine Cookies, keine Analyse- oder Tracking-Dienste und keine Werbenetzwerke. Schriftarten werden lokal von unserem Server geladen; es findet keine Verbindung zu Google Fonts statt.</p>

        <h2>3. Hosting und Server-Logfiles</h2>
        <p>Diese Website wird über Cloudflare Pages der Cloudflare, Inc. (San Francisco, USA) bereitgestellt. Cloudflare betreibt ein weltweites Servernetz und schützt die Website vor Angriffen. Beim Aufruf der Website werden technisch notwendige Daten verarbeitet, insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite, Referrer-URL, Browser und Betriebssystem. Die Verarbeitung erfolgt zur sicheren und stabilen Bereitstellung der Website auf Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO). Eine Übermittlung in die USA ist möglich; sie erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. von Standardvertragsklauseln der EU-Kommission.</p>

        <h2>4. Kontaktformular</h2>
        <p>Wenn Sie uns über das Kontaktformular eine Anfrage senden, verarbeiten wir die von Ihnen eingegebenen Daten (Name, E-Mail-Adresse, optional Telefonnummer, Thema und Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO. Für die Zustellung der Formulardaten per E-Mail nutzen wir den Dienst EmailJS (emailjs.com). Dabei werden die Formulardaten an EmailJS übermittelt und von dort an unser Postfach weitergeleitet. Wir löschen Ihre Anfrage, sobald sie abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>

        <h2>5. Kontakt per E-Mail, Telefon oder WhatsApp</h2>
        <p>Wenn Sie uns per E-Mail, Telefon oder WhatsApp kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung Ihres Anliegens (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Bei Nutzung von WhatsApp gelten zusätzlich die Datenschutzbestimmungen der WhatsApp Ireland Limited bzw. der Meta Platforms, Inc. Wenn Sie dies nicht wünschen, kontaktieren Sie uns bitte per E-Mail oder Telefon.</p>

        <h2>6. Ihre Rechte</h2>
        <p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO). Wenden Sie sich dazu einfach an die oben genannten Kontaktdaten.</p>
        <p>Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig für uns ist das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach.</p>

        <p class="legal-date">Stand: November 2026</p>
      </div>
    </section>
  </main>
</template>
