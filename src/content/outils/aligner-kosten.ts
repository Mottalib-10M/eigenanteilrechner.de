import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'aligner-kosten', group: 'zahnspange', order: 33, mini: 'aligner-kosten',
  related: ['zahnspange-erwachsene-kosten', 'zahnspange-kinder-kosten', 'zahnspange-kosten'], sources: ['sgb5_29', 'sgb5_28'],
  de: {
    slug: 'aligner-kosten', nav: 'Aligner', card: 'Angebot minus Kassenanteil, verteilt auf die Monate: was Aligner Sie kosten.',
    title: 'Aligner Kosten 2026: was nach der Krankenkasse bleibt',
    description: 'Was kosten Aligner 2026 wirklich? Preis laut Angebot minus Kassenleistung bei Kindern, bei Erwachsenen meist null: Ihr Anteil gesamt und pro Monat, sofort.',
    h1: 'Aligner: was Sie nach der Kasse selbst zahlen',
    intro: 'Aligner Kosten 2026, nachgerechnet: Preis laut Angebot, Kassenleistung laut Plan und Dauer: der Rechner zeigt Ihren Anteil gesamt und pro Monat.',
    resume: () => `Aligner sind durchsichtige Kunststoffschienen, die Zähne schrittweise bewegen. Ihr Preis hat keine amtliche Tabelle: Labor, Schienen und Honorar stehen im Angebot der Praxis, und diesen Betrag tippen Sie ein. Wer etwas dazugibt, hängt vom Alter ab. Bei Kindern und Jugendlichen unter 18 mit einer behandlungsbedürftigen Fehlstellung zahlt die gesetzliche Kasse die vergleichbare Kassenleistung, etwa eine feste Spange; die Aligner gelten dann als Mehrleistung, deren Mehrkosten die Eltern selbst tragen. Den Betrag der Kassenleistung nennt der Behandlungsplan. Bei Erwachsenen zahlt die Kasse nur bei schweren Kieferanomalien, die eine kombinierte kieferchirurgische und kieferorthopädische Behandlung erfordern; sonst ist der Kassenanteil null. Der Rechner zieht den Kassenanteil vom Angebot ab und verteilt den Rest auf die Dauer der Behandlung, damit Sie Angebote mit Ratenzahlung vergleichen können. Eine Empfehlung, ob Aligner für Sie passen, gibt diese Seite nicht.`,
    faqs: () => [
      { q: 'Zahlt die Krankenkasse Aligner für Kinder?', a: 'Sie zahlt die vergleichbare Kassenleistung. Die Mehrkosten der Aligner tragen die Eltern; sie werden nicht zurückerstattet. Die Kasse rechnet dabei die vergleichbare Kassenleistung ab; der Anteil von 20 oder 10 Prozent darauf wird nach Abschluss erstattet. Den Betrag der Kassenleistung nennt der Behandlungsplan.' },
      { q: 'Zahlt die Kasse Aligner für Erwachsene?', a: 'Nein, außer bei schweren Kieferanomalien, die eine kombinierte kieferchirurgische und kieferorthopädische Behandlung erfordern. Für alle anderen Erwachsenen ist der Kassenanteil im Rechner deshalb null, und der volle Angebotspreis bleibt bei Ihnen. Eine Zusatzversicherung kann nach ihren Bedingungen etwas erstatten. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.' },
      { q: 'Wie vergleiche ich zwei Aligner-Angebote?', a: 'Gesamtpreis, Dauer, ob Retention, Nachkorrekturen und Kontrollen enthalten sind. Der Rechner zeigt den Monatsbetrag für die gleiche Dauer. Achten Sie auch darauf, ob Retainer nach der Behandlung im Preis enthalten sind. Ein günstiges Angebot ohne Nachkorrekturen kann am Ende teurer werden.' },
    ],
    body: () => `<h2>Aligner Kosten: Mehrleistung bei Kindern</h2>
<p>Wählen Versicherte eine kieferorthopädische Leistung, die einer Kassenleistung vergleichbar ist und sich nur in der Durchführungsart oder den Behandlungsmitteln unterscheidet, tragen sie die Mehrkosten selbst. Die Praxis rechnet die vergleichbare Leistung mit der Kasse ab; auf diesen Teil gilt der Anteil von 20 oder 10 %, der nach Abschluss zurückgezahlt wird. Die Mehrkosten bleiben endgültig bei Ihnen.</p>
<h2>Was im Angebot stehen sollte</h2>
<p>Zahl der Schienen oder Dauer, Kontrolltermine, Nachkorrekturen (Refinements), Retainer nach der Behandlung und ob Diagnostik enthalten ist. Fehlt eine Position, kommt sie später extra.</p>
<h2>Feste Spange als Vergleich</h2>
<p>Was eine feste Spange als Erwachsener nach GOZ kostet, zeigt die Seite zur Zahnspange für Erwachsene. So sehen Sie, ob der Preisunterschied zu den Schienen in Ihrem Fall groß ist.</p>`,
  },
  en: {
    slug: 'aligners-cost', nav: 'Aligners', card: 'Quote minus the insurer’s share, spread over the months: what aligners cost you.',
    title: 'Aligners cost in Germany 2026: what is left after insurance',
    description: 'What do aligners cost in Germany in 2026? Your quote minus the covered share for children, usually zero for adults: your share in total and per month.',
    h1: 'Aligners in Germany: what you pay after the insurer',
    intro: 'Aligners cost in Germany 2026, worked out: quoted price, covered share from the plan and duration: the calculator shows your share in total and per month.',
    resume: () => `Aligners are clear plastic trays that move teeth step by step. Their price follows no official table: lab, trays and fees appear on the practice’s quote, and you type that figure in. Who contributes depends on age. For children and teenagers under 18 with a misalignment that needs treatment, German statutory insurance pays the comparable covered service, such as fixed braces; aligners then count as an extra, and parents bear the extra cost themselves. The treatment plan states the covered amount. For adults, the insurer pays only for severe jaw anomalies that require combined jaw surgery and orthodontic treatment; otherwise its share is zero. The calculator deducts the covered share from the quote and spreads the rest over the treatment period, so you can compare quotes with instalments. This page does not say whether aligners are right for you.`,
    faqs: () => [
      { q: 'Does German insurance pay for aligners for children?', a: 'It pays the comparable covered service. Parents bear the extra cost of aligners; it is not refunded. The insurer bills the comparable covered service; the 20 or 10 per cent share on it is refunded on completion. The treatment plan states the covered amount.' },
      { q: 'Does it pay for adult aligners?', a: 'No, except for severe jaw anomalies that require combined jaw surgery and orthodontic treatment. For all other adults the insurer’s share in the calculator is therefore zero, and the full quoted price stays with you. Supplementary insurance may refund something under its terms.' },
      { q: 'How do I compare two aligner quotes?', a: 'Total price, duration, and whether retention, refinements and check-ups are included. The calculator shows the monthly amount over the same period. Also check whether retainers after treatment are included in the price. A cheap quote without refinements can end up costing more.' },
    ],
    body: () => `<h2>Aligners cost in Germany: extras for children</h2>
<p>If patients choose an orthodontic service that is comparable to a covered one and differs only in method or materials, they bear the extra cost themselves. The practice bills the comparable service to the insurer; the 20 or 10% share applies to that part and is refunded on completion. The extra cost stays with you for good.</p>
<h2>What the quote should show</h2>
<p>Number of trays or duration, check-ups, refinements, retainers after treatment and whether diagnostics are included. A missing item comes later as an extra.</p>
<h2>Fixed braces for comparison</h2>
<p>What fixed braces cost an adult under GOZ is shown on the adult braces page. That tells you whether the price gap to aligners is large in your case.</p>`,
  },
});
