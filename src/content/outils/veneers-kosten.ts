import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'veneers-kosten', group: 'zahnarzt', order: 23, mini: 'veneers-kosten',
  related: ['zahnkrone-kosten', 'gebuehrenordnung-zahnaerzte', 'zahnfuellungen-kosten'], sources: ['goz5', 'gozanl', 'sgb5_55'],
  de: {
    slug: 'veneers-kosten', nav: 'Veneers', card: 'GOZ 2220 und 2197 je Veneer plus Labor: der Preis Ihrer Veneers.',
    title: 'Veneers Kosten 2026: Preis je Veneer nach GOZ und Labor',
    description: 'Was kosten Veneers 2026? Honorar je Veneer nach GOZ 2220 und 2197, Ihr Laborpreis laut Angebot, Faktor 1,0 bis 3,5: Gesamtpreis und Preis je Zahn, sofort.',
    h1: 'Veneers: was eine Verblendschale kostet',
    intro: 'Veneers Kosten 2026, nachgerechnet: Zahl der Veneers, Faktor und Laborpreis aus dem Angebot: der Rechner zeigt Gesamt- und Stückpreis.',
    resume: (h) => `Ein Veneer ist eine dünne Keramikschale, die auf die Vorderseite eines Zahns geklebt wird. Die Gebührenordnung für Zahnärzte berechnet es wie eine Teilkrone: Nummer 2220 (${h.num(h.P.goz.nr['2220'])} Punkte) für die Versorgung des Zahns, dazu 2197 (${h.num(h.P.goz.nr['2197'])} Punkte) für die adhäsive Befestigung. Beim 2,3-fachen Satz ergibt das ${h.eur2(h.M.goz('2220', 2.3) + h.M.goz('2197', 2.3))} Honorar je Veneer, beim Höchstsatz 3,5 ${h.eur2(h.M.goz('2220', 3.5) + h.M.goz('2197', 3.5))}. Hinzu kommt die Laborarbeit, die frei kalkuliert ist und im Angebot getrennt steht; sie ist oft der größte Posten. Veneers aus ästhetischen Gründen sind keine Kassenleistung, die gesetzliche Kasse zahlt nichts. Ist ein Zahn so zerstört, dass er eine Krone bräuchte, und wählen Sie ein Veneer, bleibt der Festzuschuss dieses Befunds bestehen. Vergleichen Sie zwei Angebote immer bei gleichem Faktor und gleicher Zahl von Veneers; der Rechner macht das in einem Schritt.`,
    faqs: (h) => [
      { q: 'Was kosten sechs Veneers für die Oberkieferfront?', a: `Honorar beim 2,3-fachen Satz ${h.eur2(h.M.goz('2220', 2.3, 6) + h.M.goz('2197', 2.3, 6))}, plus sechsmal der Laborpreis Ihres Angebots. Der Laborpreis je Veneer steht im Angebot getrennt und ist oft der größte Posten. Tragen Sie ihn im Rechner ein, um den Gesamtpreis und den Preis je Zahn zu sehen.` },
      { q: 'Gibt es einen Zuschuss der Krankenkasse für Veneers?', a: 'Aus ästhetischen Gründen nicht. Nur wenn ein Befund für Zahnersatz vorliegt, gibt es den Festzuschuss dieses Befunds. Ob ein solcher Befund vorliegt, stellt die Praxis fest und trägt ihn in den Heil- und Kostenplan ein. Für rein ästhetische Wünsche bleibt der Kassenanteil bei null.' },
      { q: 'Kann ich Veneers steuerlich absetzen?', a: 'Diese Seite rechnet keine Steuer. Ob Kosten als Krankheitskosten zählen, hängt von der medizinischen Notwendigkeit ab; das klärt Ihr Steuerberater. Bewahren Sie Rechnung und Zahlungsnachweis auf, falls Sie die Frage später mit Ihrem Berater klären. Der Rechner zeigt den Gesamtbetrag, den Sie dafür brauchen.' },
    ],
    body: (h) => `<h2>Veneers Kosten: Honorar je Zahl der Veneers</h2>
${h.table(['Veneers', '2,3-fach', '3,5-fach'], [1, 2, 4, 6, 8].map((n) => [n, h.eur2(h.M.goz('2220', 2.3, n) + h.M.goz('2197', 2.3, n)), h.eur2(h.M.goz('2220', 3.5, n) + h.M.goz('2197', 3.5, n))]), 'GOZ 2220 + 2197, ohne Labor', ['r', 'r', 'r'])}
<h2>Was im Angebot stehen sollte</h2>
<p>GOZ-Nummern mit Faktor, das Laborhonorar je Veneer und das Material. Vorbereitende Leistungen wie Abformung oder provisorische Versorgung stehen mit eigener Nummer. Fragen Sie nach dem Laborpreis je Einheit: er macht Angebote vergleichbar.</p>
<h2>Faktor über 2,3</h2>
<p>Nur mit schriftlicher Begründung; eine höhere Gebühr darüber hinaus nur nach Vereinbarung vor der Behandlung. Mehr dazu: ${h.a('gebuehrenordnung-zahnaerzte', 'Gebührenordnung für Zahnärzte')}.</p>`,
  },
  en: {
    slug: 'veneers-cost', nav: 'Veneers', card: 'GOZ 2220 and 2197 per veneer plus lab: the price of your veneers.',
    title: 'Veneers cost in Germany 2026: price per veneer under GOZ',
    description: 'What do veneers cost in Germany in 2026? The fee per veneer under GOZ 2220 and 2197, your lab price, multiplier 1.0 to 3.5: total and per-tooth price.',
    h1: 'Veneers in Germany: what one shell costs',
    intro: 'Veneers cost in Germany 2026, worked out: number of veneers, multiplier and lab price from your quote: the calculator shows the total and per-veneer price.',
    resume: (h) => `A veneer is a thin ceramic shell bonded to the front of a tooth. The German dental fee scale (GOZ) bills it like a partial crown: item 2220 (${h.num(h.P.goz.nr['2220'])} points) for restoring the tooth plus 2197 (${h.num(h.P.goz.nr['2197'])} points) for adhesive bonding. At the usual 2.3 multiplier that is ${h.eur2(h.M.goz('2220', 2.3) + h.M.goz('2197', 2.3))} in fees per veneer, ${h.eur2(h.M.goz('2220', 3.5) + h.M.goz('2197', 3.5))} at the 3.5 maximum. Lab work comes on top; it is priced freely, listed separately on the quote and often the largest item. Veneers for looks are not a statutory benefit, so the insurer pays nothing. If a tooth is so damaged that it would need a crown and you choose a veneer instead, the fixed subsidy for that finding still applies. Always compare two quotes at the same multiplier and the same number of veneers; the calculator does that in one step.`,
    faqs: (h) => [
      { q: 'What do six veneers for the upper front teeth cost?', a: `Fees at 2.3 times ${h.eur2(h.M.goz('2220', 2.3, 6) + h.M.goz('2197', 2.3, 6))}, plus six times the lab price on your quote. The lab price per veneer is listed separately on the quote and is often the largest item. Enter it in the calculator to see the total and the price per tooth.` },
      { q: 'Does German health insurance contribute to veneers?', a: 'Not for looks. Only where a denture finding exists is the fixed subsidy for that finding paid. Whether such a finding exists is established by the practice and entered on the treatment and cost plan. For purely cosmetic wishes the insurer’s share stays at zero.' },
      { q: 'Can I deduct veneers from tax?', a: 'This page does not calculate tax. Whether costs count as medical expenses depends on medical necessity; ask a tax adviser. Keep the bill and proof of payment in case you clarify the question with your adviser later. The calculator shows the total amount you need for that.' },
    ],
    body: (h) => `<h2>Veneers cost in Germany: fees by number of veneers</h2>
${h.table(['Veneers', '2.3 ×', '3.5 ×'], [1, 2, 4, 6, 8].map((n) => [n, h.eur2(h.M.goz('2220', 2.3, n) + h.M.goz('2197', 2.3, n)), h.eur2(h.M.goz('2220', 3.5, n) + h.M.goz('2197', 3.5, n))]), 'GOZ 2220 + 2197, excluding lab', ['r', 'r', 'r'])}
<h2>What the quote should show</h2>
<p>GOZ items with their multiplier, the lab fee per veneer and the material. Preparatory work such as impressions or temporaries appears under its own item. Ask for the lab price per unit: it makes quotes comparable.</p>
<h2>Multiplier above 2.3</h2>
<p>Only with a written reason; a higher fee beyond that only by agreement before treatment. More: ${h.a('gebuehrenordnung-zahnaerzte', 'dental fee scale')}.</p>`,
  },
});
