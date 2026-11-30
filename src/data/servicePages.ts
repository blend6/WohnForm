/**
 * Inhalte der Leistungsseiten (je eine Landingpage pro Leistung + Ort).
 * Jede Seite zielt auf eine Suchanfrage wie „Fenster Peiting“ oder „Türen Peiting“.
 * Texte hier ändern – Title (≤ 60 Zeichen) und Description (≤ 155 Zeichen) möglichst kurz halten.
 */
import type { ServiceIcon } from '../types'
import detail from '../assets/img/detail.webp'
import refTuer from '../assets/img/ref-tuer.webp'
import refRollladen from '../assets/img/ref-rollladen.webp'
import refTerrasse from '../assets/img/ref-terrasse.webp'
import interior from '../assets/img/interior.webp'
import montage from '../assets/img/montage.webp'

export interface ServicePage {
  slug: string
  icon: ServiceIcon
  /** Kurzname, z. B. für Breadcrumb und Kontaktformular */
  name: string
  /** Thema im Kontaktformular (muss in `topics` aus site.ts vorkommen) */
  topic: string
  title: string
  description: string
  h1: string
  lead: string
  image: string
  imageAlt: string
  intro: string[]
  offersTitle: string
  offers: { title: string; text: string }[]
  deepTitle: string
  deep: string[]
  benefits: string[]
  faq: { q: string; a: string }[]
}

export const servicePages: ServicePage[] = [
  {
    slug: 'fenster-peiting',
    icon: 'window',
    name: 'Fenster',
    topic: 'Fenster',
    title: 'Fenster in Peiting – Beratung & Montage | WOHNFORM-BP',
    description: 'Neue Fenster in Peiting und Umgebung: Kunststoff-, Alu- und Holzfenster von VEKA, GEALAN und SCHÜCO. Kostenlose Beratung, Aufmaß vor Ort, Montage nach RAL.',
    h1: 'Fenster in Peiting – Beratung, Austausch und Montage',
    lead: 'Neue Fenster für Neubau und Altbau: Wir beraten bei Ihnen zu Hause, messen selbst auf und bauen fachgerecht ein. Ihr Fensterbauer aus Peiting im Pfaffenwinkel.',
    image: detail,
    imageAlt: 'Detail eines modernen Fensters mit Dreifachverglasung – Fenstermontage in Peiting',
    intro: [
      'Fenster entscheiden darüber, wie hell, ruhig, warm und sicher sich ein Zuhause anfühlt. Alte Fenster mit Zweifach- oder sogar Einfachverglasung lassen im Winter viel Wärme entweichen, ziehen an den Fugen und bieten Einbrechern wenig Widerstand. WOHNFORM-BP aus Peiting tauscht Ihre Fenster gegen moderne, energieeffiziente Markenfenster aus – sauber, termintreu und mit eigenen Monteuren.',
      'Wir arbeiten mit Profilsystemen von VEKA, GEALAN und SCHÜCO. So bekommen Sie geprüfte Markenqualität statt Billigimport und für jede Bausituation das passende Fenster: vom kleinen Kellerfenster bis zur bodentiefen Terrassenfront.',
    ],
    offersTitle: 'Unsere Fenster für Peiting und Umgebung',
    offers: [
      { title: 'Kunststofffenster', text: 'Pflegeleicht, sehr gut dämmend und preislich attraktiv. Mehrkammerprofile mit 3-fach-Verglasung erreichen Uw-Werte ab 0,73 W/m²K. In Weiß, Anthrazit oder Holzdekor.' },
      { title: 'Aluminiumfenster', text: 'Schlanke Ansichtsbreiten, große Glasflächen und eine sehr lange Lebensdauer – ideal für moderne Architektur und große Fensterfronten.' },
      { title: 'Holz- und Holz-Alu-Fenster', text: 'Natürliche Optik innen, auf Wunsch mit witterungsbeständiger Aluminium-Schale außen. Passend für Bestandsgebäude und den ländlichen Baustil im Pfaffenwinkel.' },
      { title: 'Bodentiefe Elemente & Schiebetüren', text: 'Terrassentüren, Hebe-Schiebe-Türen und Festverglasungen für viel Tageslicht und einen fließenden Übergang in den Garten.' },
      { title: 'Sicherheitsfenster RC2', text: 'Pilzkopfverriegelung rundum, abschließbare Griffe und Sicherheitsglas – geprüfter Einbruchschutz für Erdgeschoss und Souterrain.' },
      { title: 'Fenstertausch im Altbau', text: 'Ausbau der alten Fenster, Einbau der neuen und Abdichtung nach RAL-Richtlinie. Auf Wunsch zusammen mit neuen Rollläden und Fensterbänken.' },
    ],
    deepTitle: 'Fenster austauschen in Peiting: Wann lohnt es sich?',
    deep: [
      'Ein Fenstertausch lohnt sich meist dann, wenn die Fenster älter als 20 bis 25 Jahre sind, die Scheiben beschlagen, kalte Luft an den Rahmen spürbar ist oder Beschläge nicht mehr richtig schließen. Moderne Fenster mit Dreifach-Wärmeschutzglas senken den Wärmeverlust über die Fensterfläche deutlich, verbessern den Schallschutz an Straßen und erhöhen den Wohnkomfort spürbar.',
      'Entscheidend ist nicht nur das Fenster selbst, sondern der Einbau. Wir montieren nach RAL-Richtlinie: innen luftdicht, außen schlagregendicht, dazwischen gedämmt. So vermeiden Sie Feuchteschäden und Schimmel am Anschluss. Für energetische Sanierungen gibt es unter bestimmten Voraussetzungen staatliche Förderprogramme – wir besprechen gerne mit Ihnen, was in Ihrem Fall möglich ist.',
      'Der Ablauf ist einfach: kostenlose Beratung bei Ihnen vor Ort in Peiting oder Umgebung, millimetergenaues Aufmaß durch uns, ein transparentes Festpreisangebot – und anschließend eine saubere, staubarme Montage mit Endreinigung.',
    ],
    benefits: [
      'Markenprofile von VEKA, GEALAN und SCHÜCO',
      'Aufmaß und Montage durch eigene Fachkräfte',
      'Einbau und Abdichtung nach RAL-Richtlinie',
      'Transparentes Festpreisangebot',
      'Kurze Wege: Betrieb direkt in Peiting',
    ],
    faq: [
      { q: 'Was kosten neue Fenster in Peiting?', a: 'Der Preis hängt von Größe, Material, Verglasung, Sicherheitsausstattung und Einbausituation ab. Nach einem kostenlosen Aufmaß vor Ort erhalten Sie von uns ein transparentes Festpreisangebot ohne versteckte Kosten.' },
      { q: 'Wie lange dauert ein Fenstertausch?', a: 'Ein einzelnes Fenster ist in der Regel in wenigen Stunden getauscht. Bei einem Einfamilienhaus planen wir je nach Anzahl der Fenster meist ein bis wenige Tage ein. Den genauen Zeitplan stimmen wir vorab mit Ihnen ab.' },
      { q: 'Kunststoff oder Aluminium – welches Fenster ist besser?', a: 'Kunststofffenster bieten sehr gute Dämmwerte zu einem günstigen Preis und sind pflegeleicht. Aluminiumfenster sind besonders stabil, langlebig und ermöglichen schlanke Rahmen bei großen Glasflächen. Wir beraten Sie ehrlich, welches Material zu Ihrem Haus passt.' },
      { q: 'Kommen Sie auch außerhalb von Peiting?', a: 'Ja. Wir montieren Fenster in Peiting, Schongau, Altenstadt, Hohenpeißenberg, Peißenberg, Rottenbuch, Steingaden, Weilheim und im gesamten Pfaffenwinkel.' },
      { q: 'Ist die Beratung kostenlos?', a: 'Ja. Das Erstgespräch und das Aufmaß bei Ihnen vor Ort sind kostenlos und unverbindlich.' },
    ],
  },

  {
    slug: 'tueren-peiting',
    icon: 'door',
    name: 'Türen',
    topic: 'Türen',
    title: 'Türen in Peiting – Haustüren & Innentüren | WOHNFORM-BP',
    description: 'Haustüren, Innentüren und Nebeneingangstüren in Peiting: sicher, wärmedämmend und individuell. Beratung, Aufmaß und Montage aus einer Hand – WOHNFORM-BP.',
    h1: 'Türen in Peiting – Haustüren, Innentüren und Nebeneingangstüren',
    lead: 'Sichere, energieeffiziente und schöne Türen für Ihr Zuhause. Wir beraten in Peiting und im Pfaffenwinkel, messen auf und montieren mit eigenen Fachkräften.',
    image: refTuer,
    imageAlt: 'Anthrazitfarbene Aluminium-Haustür mit Griffstange – Haustür-Montage in Peiting',
    intro: [
      'Die Haustür ist die Visitenkarte Ihres Hauses – und gleichzeitig die wichtigste Barriere gegen Kälte, Lärm und Einbrecher. Eine alte, verzogene Haustür kostet Heizenergie und schließt oft nicht mehr zuverlässig. WOHNFORM-BP aus Peiting liefert und montiert neue Haustüren, Innentüren und Nebeneingangstüren, die genau zu Ihrem Haus passen.',
      'Von der klassischen Kunststoff-Haustür bis zur modernen Aluminium-Haustür mit Griffstange und Fingerprint: Wir zeigen Ihnen die Möglichkeiten, messen millimetergenau auf und bauen die neue Tür sauber und fachgerecht ein.',
    ],
    offersTitle: 'Unsere Türen für Peiting und Umgebung',
    offers: [
      { title: 'Aluminium-Haustüren', text: 'Formstabil, langlebig und in vielen Designs und Farben erhältlich. Mit hochdämmender Füllung und flächenbündiger Optik.' },
      { title: 'Kunststoff-Haustüren', text: 'Gute Wärmedämmung zu einem fairen Preis – eine solide Lösung für Neubau und Sanierung.' },
      { title: 'Sicherheitsausstattung', text: 'Mehrfachverriegelung, Sicherheitszylinder und geprüfter Einbruchschutz bis RC2. Auf Wunsch mit elektronischem Zugang, z. B. per Fingerprint.' },
      { title: 'Nebeneingangstüren', text: 'Robuste Türen für Keller, Garage und Hauswirtschaftsraum – passend zur Haustür und zu den Fenstern.' },
      { title: 'Innentüren', text: 'Zimmertüren in vielen Oberflächen, inklusive Zargen und Beschläge. Für ein stimmiges Gesamtbild im ganzen Haus.' },
      { title: 'Austausch im Bestand', text: 'Wir entfernen die alte Tür, setzen die neue ein und schließen sie sauber und dicht an das Mauerwerk an.' },
    ],
    deepTitle: 'Haustür austauschen in Peiting: darauf kommt es an',
    deep: [
      'Bei einer neuen Haustür zählen drei Dinge: Sicherheit, Wärmedämmung und Optik. Moderne Haustüren mit gedämmter Füllung und umlaufenden Dichtungen halten die Wärme im Haus. Eine Mehrfachverriegelung und ein hochwertiger Zylinder machen es Einbrechern deutlich schwerer als eine alte Tür mit einfachem Schloss.',
      'Genauso wichtig ist die Montage. Eine Haustür muss exakt ausgerichtet, sicher im Mauerwerk befestigt und dauerhaft dicht angeschlossen werden. Nur dann schließt sie leicht, bleibt formstabil und hält auch Wind und Schlagregen stand. Darum übernehmen bei WOHNFORM-BP unsere eigenen Fachkräfte Aufmaß und Einbau.',
      'Sie möchten Haustür, Nebeneingang und Fenster aufeinander abstimmen? Wir planen das gerne als Gesamtpaket – mit einem Ansprechpartner von der Beratung bis zur Übergabe.',
    ],
    benefits: [
      'Haustüren, Innentüren und Nebeneingang aus einer Hand',
      'Einbruchschutz bis RC2, auf Wunsch mit Fingerprint',
      'Aufmaß und Montage durch eigene Fachkräfte',
      'Transparentes Festpreisangebot',
      'Persönliche Beratung direkt in Peiting',
    ],
    faq: [
      { q: 'Was kostet eine neue Haustür?', a: 'Das hängt von Material, Größe, Design, Seitenteilen und Sicherheitsausstattung ab. Nach dem kostenlosen Aufmaß erhalten Sie ein transparentes Festpreisangebot inklusive Montage.' },
      { q: 'Wie lange dauert der Einbau einer Haustür?', a: 'Der Austausch einer Haustür ist in der Regel an einem Tag erledigt. Sie sind also nicht lange ohne verschließbare Tür.' },
      { q: 'Welche Haustür ist am sichersten?', a: 'Eine Tür mit geprüfter Widerstandsklasse RC2, Mehrfachverriegelung, Sicherheitszylinder und fachgerechter Montage bietet guten Einbruchschutz für Einfamilienhäuser. Wir beraten Sie zu den passenden Optionen.' },
      { q: 'Montieren Sie auch Innentüren?', a: 'Ja. Wir liefern und montieren Innentüren samt Zarge und Beschlägen – einzeln oder für das ganze Haus.' },
      { q: 'In welchen Orten bauen Sie Türen ein?', a: 'In Peiting, Schongau, Altenstadt, Hohenpeißenberg, Peißenberg, Rottenbuch, Steingaden, Weilheim und im gesamten Pfaffenwinkel.' },
    ],
  },

  {
    slug: 'rolllaeden-peiting',
    icon: 'shutter',
    name: 'Rollläden',
    topic: 'Rollläden',
    title: 'Rollläden in Peiting – elektrisch & Nachrüstung | WOHNFORM-BP',
    description: 'Rollläden in Peiting: Vorbau- und Aufsatzrollläden, elektrisch oder manuell, Nachrüstung im Bestand und Smart Home. Beratung und Montage von WOHNFORM-BP.',
    h1: 'Rollläden in Peiting – elektrisch, manuell und zum Nachrüsten',
    lead: 'Mehr Komfort, Sichtschutz und Wärmeschutz: Wir montieren neue Rollläden und rüsten bestehende Fenster nach – in Peiting und im ganzen Pfaffenwinkel.',
    image: refRollladen,
    imageAlt: 'Hausfassade mit neuen Fenstern und Vorbaurollläden – Rollladen-Nachrüstung',
    intro: [
      'Rollläden schützen im Sommer vor Hitze, im Winter vor Wärmeverlust und rund um die Uhr vor neugierigen Blicken. Moderne Rollläden mit Motor lassen sich per Schalter, Funk-Fernbedienung oder App steuern – auf Wunsch auch automatisch nach Uhrzeit.',
      'WOHNFORM-BP aus Peiting montiert Rollläden beim Fenstertausch und rüstet sie an bestehenden Fenstern nach. Auch den Umbau von Gurtwicklern auf elektrische Antriebe übernehmen wir.',
    ],
    offersTitle: 'Unsere Rollläden für Peiting und Umgebung',
    offers: [
      { title: 'Vorbaurollläden', text: 'Der Rollladenkasten sitzt außen vor dem Fenster – die ideale Lösung zum Nachrüsten im Bestand, ohne Eingriff ins Mauerwerk.' },
      { title: 'Aufsatzrollläden', text: 'Werden direkt auf das neue Fenster gesetzt und zusammen montiert. Optimal beim Fenstertausch oder im Neubau.' },
      { title: 'Elektrische Rollläden', text: 'Motorantrieb mit Schalter, Funk oder Zeitschaltuhr. Kein Gurtziehen mehr – besonders bei großen Fenstern ein echter Komfortgewinn.' },
      { title: 'Smart-Home-Steuerung', text: 'Rollläden per App oder Sprachsteuerung bedienen und automatisch nach Zeitplan oder Sonnenstand fahren lassen.' },
      { title: 'Umrüstung auf Motor', text: 'Vorhandene Rollläden mit Gurt lassen sich in vielen Fällen auf einen elektrischen Antrieb umrüsten.' },
      { title: 'Kombination mit Insektenschutz', text: 'Auf Wunsch mit integriertem Insektenschutz für frische Luft ohne Mücken.' },
    ],
    deepTitle: 'Rollläden nachrüsten in Peiting: so funktioniert es',
    deep: [
      'Auch wenn beim Hausbau keine Rollläden eingeplant wurden, lassen sie sich fast immer nachrüsten. Am häufigsten setzen wir dafür Vorbaurollläden ein: Der Kasten wird außen über dem Fenster montiert, Führungsschienen kommen seitlich an die Laibung. Die Fassade bleibt dabei weitgehend unberührt.',
      'Für elektrische Rollläden wird ein Stromanschluss benötigt. Funkantriebe reduzieren den Aufwand, weil keine Leitung zum Wandschalter gezogen werden muss. Gemeinsam mit Ihnen klären wir vor Ort, welche Lösung am besten zu Ihrem Haus passt.',
      'Ein Beispiel aus unserer Praxis: An einem Bestandsgebäude in Weilheim haben wir 14 Vorbaurollläden mit Funksteuerung nachgerüstet – sauber montiert und alle bequem zentral bedienbar.',
    ],
    benefits: [
      'Nachrüstung an bestehenden Fenstern',
      'Elektrisch, mit Funk oder Smart Home',
      'Zusätzlicher Wärme-, Hitze- und Sichtschutz',
      'Aufmaß und Montage durch eigene Fachkräfte',
      'Betrieb direkt in Peiting – kurze Wege',
    ],
    faq: [
      { q: 'Kann man Rollläden nachträglich einbauen?', a: 'Ja. Mit Vorbaurollläden lassen sich fast alle Fenster nachrüsten, ohne in das Mauerwerk einzugreifen. Wir prüfen die Situation bei einem kostenlosen Termin vor Ort.' },
      { q: 'Was kostet ein elektrischer Rollladen?', a: 'Der Preis hängt von Fenstergröße, Rollladentyp, Antrieb und Steuerung ab. Nach dem Aufmaß erhalten Sie von uns ein transparentes Festpreisangebot.' },
      { q: 'Kann ich meine Rollläden mit Gurt auf Motor umrüsten?', a: 'In vielen Fällen ja. Der Gurtwickler wird durch einen Rohrmotor ersetzt. Ob das bei Ihren Rollläden möglich ist, klären wir vor Ort.' },
      { q: 'Lassen sich Rollläden per App steuern?', a: 'Ja. Mit Funk- oder Smart-Home-Antrieben können Sie Ihre Rollläden per App, Zeitplan oder Sprachassistent steuern.' },
      { q: 'In welchen Orten montieren Sie Rollläden?', a: 'In Peiting, Schongau, Altenstadt, Hohenpeißenberg, Peißenberg, Rottenbuch, Steingaden, Weilheim und im gesamten Pfaffenwinkel.' },
    ],
  },

  {
    slug: 'insektenschutz-peiting',
    icon: 'mesh',
    name: 'Insektenschutz',
    topic: 'Insektenschutz',
    title: 'Insektenschutz in Peiting nach Maß | WOHNFORM-BP',
    description: 'Insektenschutz nach Maß in Peiting: Spannrahmen, Plissee und Drehtüren für Fenster und Türen. Aufmaß vor Ort und Montage durch WOHNFORM-BP.',
    h1: 'Insektenschutz in Peiting – nach Maß für Fenster und Türen',
    lead: 'Frische Luft ohne Mücken, Fliegen und Wespen: Wir messen Ihre Fenster und Türen auf und montieren passgenauen Insektenschutz in Peiting und Umgebung.',
    image: interior,
    imageAlt: 'Heller Wohnraum mit großen Fenstern – Insektenschutz nach Maß',
    intro: [
      'Gerade im Pfaffenwinkel mit seinen Wiesen, Wäldern und Gewässern sind Mücken und Fliegen im Sommer allgegenwärtig. Mit einem passgenauen Insektenschutz können Sie Fenster und Türen offen lassen – ohne ungebetene Gäste im Schlafzimmer.',
      'WOHNFORM-BP fertigt Insektenschutz nach Maß und montiert ihn fachgerecht. Für jede Situation gibt es die passende Lösung: unauffällig, stabil und leicht zu bedienen.',
    ],
    offersTitle: 'Unser Insektenschutz für Peiting und Umgebung',
    offers: [
      { title: 'Spannrahmen', text: 'Der Klassiker für Fenster: Ein stabiler Rahmen mit Gewebe wird passgenau eingesetzt, meist ganz ohne Bohren.' },
      { title: 'Plissee', text: 'Faltbares Gewebe, das sich seitlich zusammenschiebt – platzsparend und ideal für Terrassen- und Balkontüren.' },
      { title: 'Drehtüren', text: 'Insektenschutztür mit Scharnieren, die sich wie eine normale Tür öffnet und von selbst schließt.' },
      { title: 'Nach Maß gefertigt', text: 'Jedes Element wird nach unserem Aufmaß gefertigt und passt exakt in Ihr Fenster oder Ihre Tür.' },
    ],
    deepTitle: 'Welcher Insektenschutz passt zu Ihrem Fenster?',
    deep: [
      'Für normale Dreh-Kipp-Fenster ist ein Spannrahmen fast immer die einfachste und günstigste Lösung. Er sitzt fest im Fensterrahmen und lässt sich bei Bedarf für den Winter herausnehmen.',
      'Bei Türen, die häufig benutzt werden, empfehlen wir eine Drehtür oder ein Plissee. Plissees sind besonders platzsparend und eignen sich auch für breite Öffnungen. Wir zeigen Ihnen die Varianten vor Ort und finden die passende Lösung.',
    ],
    benefits: [
      'Passgenau nach Aufmaß gefertigt',
      'Spannrahmen, Plissee oder Drehtür',
      'Saubere Montage durch eigene Fachkräfte',
      'Auch in Kombination mit neuen Fenstern und Rollläden',
    ],
    faq: [
      { q: 'Muss für den Insektenschutz gebohrt werden?', a: 'Spannrahmen für Fenster kommen meist ohne Bohren aus. Bei Drehtüren und Plissees ist eine Befestigung am Rahmen oder in der Laibung nötig. Wir montieren sauber und fachgerecht.' },
      { q: 'Was kostet Insektenschutz nach Maß?', a: 'Das hängt von Größe und Ausführung ab. Wir messen kostenlos auf und erstellen Ihnen ein transparentes Angebot.' },
      { q: 'Kann man Insektenschutz im Winter abnehmen?', a: 'Ja, Spannrahmen lassen sich mit wenigen Handgriffen herausnehmen und einlagern.' },
      { q: 'In welchen Orten montieren Sie Insektenschutz?', a: 'In Peiting, Schongau, Altenstadt, Hohenpeißenberg, Peißenberg, Rottenbuch, Steingaden, Weilheim und im gesamten Pfaffenwinkel.' },
    ],
  },

  {
    slug: 'garagentore-peiting',
    icon: 'garage',
    name: 'Garagentore',
    topic: 'Garagentore',
    title: 'Garagentore in Peiting – Sektional- & Rolltore | WOHNFORM-BP',
    description: 'Garagentore in Peiting: Sektionaltore und Rolltore mit Funkantrieb oder App-Steuerung. Austausch alter Schwingtore, Beratung und Montage – WOHNFORM-BP.',
    h1: 'Garagentore in Peiting – Sektionaltore, Rolltore und Antriebe',
    lead: 'Sicher, leise und bequem per Knopfdruck: Wir tauschen Ihr altes Garagentor gegen ein modernes Tor mit Antrieb – in Peiting und im Pfaffenwinkel.',
    image: montage,
    imageAlt: 'Fachgerechte Montage durch WOHNFORM-BP',
    intro: [
      'Ein altes Schwingtor ist schwer, laut und oft schlecht gedämmt. Moderne Garagentore öffnen senkrecht nach oben, brauchen keinen Platz vor der Garage und lassen sich bequem per Funk oder App bedienen.',
      'WOHNFORM-BP aus Peiting berät Sie zu Sektionaltoren und Rolltoren, misst Ihre Garage auf und montiert das neue Tor inklusive Antrieb.',
    ],
    offersTitle: 'Unsere Garagentore für Peiting und Umgebung',
    offers: [
      { title: 'Sektionaltore', text: 'Das Tor läuft senkrecht nach oben unter die Decke. Gut gedämmt, platzsparend und in vielen Designs erhältlich.' },
      { title: 'Rolltore', text: 'Der Torbehang wickelt sich platzsparend über der Öffnung auf – ideal, wenn unter der Garagendecke wenig Platz ist.' },
      { title: 'Antriebe & Steuerung', text: 'Funk-Handsender, Wandtaster oder App-Steuerung. Auf Wunsch nachrüstbar an vorhandene Tore.' },
      { title: 'Austausch alter Tore', text: 'Wir demontieren Ihr altes Schwingtor, montieren das neue Tor und entsorgen das alte fachgerecht.' },
    ],
    deepTitle: 'Sektionaltor oder Rolltor – was passt zu Ihrer Garage?',
    deep: [
      'Sektionaltore sind die beliebteste Wahl für Einzel- und Doppelgaragen. Sie bieten eine gute Wärmedämmung, laufen leise und öffnen senkrecht – so können Sie direkt vor der Garage parken.',
      'Rolltore sind die Lösung, wenn die Garage wenig Deckenhöhe oder Einbauten wie Leitungen unter der Decke hat. Welche Variante für Sie sinnvoll ist, klären wir beim kostenlosen Termin vor Ort.',
    ],
    benefits: [
      'Sektionaltore und Rolltore mit Antrieb',
      'Bequem per Funk oder App',
      'Demontage und Entsorgung des alten Tors',
      'Aufmaß und Montage durch eigene Fachkräfte',
    ],
    faq: [
      { q: 'Was kostet ein neues Garagentor mit Antrieb?', a: 'Der Preis hängt von Torart, Größe, Design und Antrieb ab. Nach dem kostenlosen Aufmaß erhalten Sie ein Festpreisangebot inklusive Montage.' },
      { q: 'Kann ich mein altes Garagentor nachträglich mit Antrieb ausstatten?', a: 'Bei vielen Toren ist das möglich. Wir prüfen vor Ort, ob sich Ihr Tor für einen Antrieb eignet.' },
      { q: 'Wie lange dauert der Einbau eines Garagentors?', a: 'Der Austausch eines Garagentors ist in der Regel an einem Tag erledigt.' },
      { q: 'In welchen Orten montieren Sie Garagentore?', a: 'In Peiting, Schongau, Altenstadt, Hohenpeißenberg, Peißenberg, Rottenbuch, Steingaden, Weilheim und im gesamten Pfaffenwinkel.' },
    ],
  },

  {
    slug: 'sonnenschutz-peiting',
    icon: 'sun',
    name: 'Sonnenschutz',
    topic: 'Sonnenschutz',
    title: 'Sonnenschutz in Peiting – Markisen & Raffstores | WOHNFORM-BP',
    description: 'Sonnenschutz in Peiting: Markisen, Raffstores und Screens für Terrasse und Fenster – elektrisch und mit Sensoren. Beratung und Montage von WOHNFORM-BP.',
    h1: 'Sonnenschutz in Peiting – Markisen, Raffstores und Screens',
    lead: 'Angenehm kühle Räume im Sommer und Schatten auf der Terrasse: Wir planen und montieren Sonnenschutz in Peiting und im ganzen Pfaffenwinkel.',
    image: refTerrasse,
    imageAlt: 'Terrassenfront mit Raffstore-Sonnenschutz und Markise',
    intro: [
      'Große Glasflächen bringen viel Licht ins Haus – im Sommer aber auch viel Wärme. Außenliegender Sonnenschutz hält die Hitze ab, bevor sie durch die Scheibe kommt, und sorgt für ein angenehmes Raumklima ohne Klimaanlage.',
      'WOHNFORM-BP aus Peiting berät Sie zu Markisen, Raffstores und Screens und plant den Sonnenschutz passend zu Ihren Fenstern und Ihrer Terrasse.',
    ],
    offersTitle: 'Unser Sonnenschutz für Peiting und Umgebung',
    offers: [
      { title: 'Markisen', text: 'Schatten für Terrasse und Balkon – als Kassettenmarkise geschützt vor Wind und Wetter, elektrisch ausfahrbar.' },
      { title: 'Raffstores', text: 'Außenjalousien mit verstellbaren Lamellen: Licht lenken, Sonne abschirmen und Sichtschutz in einem.' },
      { title: 'Screens', text: 'Senkrechte Textilbehänge vor dem Fenster, die Hitze abhalten und den Blick nach draußen erhalten.' },
      { title: 'Automatik & Sensoren', text: 'Steuerung per Funk, App oder automatisch mit Sonnen- und Windwächter.' },
    ],
    deepTitle: 'Sonnenschutz als Gesamtkonzept',
    deep: [
      'Am besten wirkt Sonnenschutz, wenn er zusammen mit den Fenstern geplant wird. Bei einem Umbau im Pfaffenwinkel haben wir zum Beispiel eine bodentiefe Terrassenfront mit Screens und Markise als Gesamtkonzept umgesetzt – mit einheitlicher Optik und gemeinsamer Steuerung.',
      'Ob Sie nur eine Markise für die Terrasse oder Raffstores für die ganze Südseite möchten: Wir beraten Sie vor Ort und erstellen ein transparentes Angebot.',
    ],
    benefits: [
      'Markisen, Raffstores und Screens',
      'Elektrisch, per App oder mit Sensoren',
      'Planung zusammen mit Fenstern und Türen',
      'Aufmaß und Montage durch eigene Fachkräfte',
    ],
    faq: [
      { q: 'Raffstore oder Rollladen – was ist besser?', a: 'Rollläden dunkeln komplett ab und dämmen zusätzlich. Raffstores lenken mit ihren Lamellen das Tageslicht und schützen trotzdem vor Hitze. Wir beraten Sie, was zu Ihren Räumen passt.' },
      { q: 'Kann man Markisen automatisch steuern?', a: 'Ja. Mit Sonnen- und Windsensoren fährt die Markise automatisch aus und bei starkem Wind sicher ein.' },
      { q: 'Was kostet Sonnenschutz?', a: 'Das hängt von Art, Größe und Steuerung ab. Nach dem kostenlosen Aufmaß erhalten Sie ein transparentes Festpreisangebot.' },
      { q: 'In welchen Orten montieren Sie Sonnenschutz?', a: 'In Peiting, Schongau, Altenstadt, Hohenpeißenberg, Peißenberg, Rottenbuch, Steingaden, Weilheim und im gesamten Pfaffenwinkel.' },
    ],
  },
]

export const servicePageBySlug = (slug: string) => servicePages.find((p) => p.slug === slug)
