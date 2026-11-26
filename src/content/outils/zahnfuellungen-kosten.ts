import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnfuellungen-kosten', group: 'zahnarzt', order: 21, mini: 'zahnfuellungen-kosten',
  related: ['zahnreinigung-kosten', 'wurzelkanalbehandlung-kosten', 'gebuehrenordnung-zahnaerzte'], sources: ['sgb5_28', 'goz5', 'gozanl'],
  de: {
    slug: 'zahnfuellungen-kosten', nav: 'Füllung', card: 'Kompositfüllung nach GOZ 2060 bis 2120 je Flächenzahl und Faktor.',
    title: 'Zahnfüllung Kosten 2026: Kunststofffüllung nach GOZ',
    description: 'Was kostet eine Zahnfüllung aus Kunststoff 2026? Honorar nach GOZ 2060 bis 2120 je Flächenzahl und Faktor, was die Kasse zahlt und welche Mehrkosten Sie tragen.',
    h1: 'Zahnfüllung: was die Kunststofffüllung kostet',
    intro: 'Zahnfüllung Kosten 2026, nachgerechnet: Flächen der Füllung und Steigerungsfaktor: der Rechner zeigt das Honorar je Zahn nach GOZ.',
    resume: (h) => `Für gesetzlich Versicherte ist eine plastische Füllung Kassenleistung. Wählen Sie eine darüber hinausgehende Versorgung, etwa eine Kompositfüllung in Mehrschichttechnik, zahlt die Kasse die vergleichbare preisgünstigste plastische Füllung, und Sie tragen die Mehrkosten. Dafür muss vor der Behandlung eine schriftliche Vereinbarung geschlossen werden. Die Mehrkosten werden nach GOZ berechnet: Nummer 2060 für eine Fläche (${h.eur2(h.M.goz('2060', 2.3))} beim 2,3-fachen Satz), 2080 für zwei (${h.eur2(h.M.goz('2080', 2.3))}), 2100 für drei (${h.eur2(h.M.goz('2100', 2.3))}) und 2120 für mehr als drei Flächen (${h.eur2(h.M.goz('2120', 2.3))}). Von diesem Honorar zieht die Praxis ab, was die Kasse für die einfache Füllung zahlt; der Kassenbetrag stammt aus dem Bewertungsmaßstab der Zahnärzte und steht auf Ihrer Vereinbarung. Material und Betäubung kommen gegebenenfalls hinzu. Der Rechner zeigt das Honorar je Zahn für die gewählte Flächenzahl beim eingetragenen Faktor.`,
    faqs: (h) => [
      { q: 'Muss ich bei einer Kunststofffüllung zuzahlen?', a: 'Nur wenn Sie eine Versorgung über die Kassenleistung hinaus wählen. Dann zahlt die Kasse die vergleichbare einfache Füllung, Sie den Unterschied, nach schriftlicher Vereinbarung vor der Behandlung. Die Vereinbarung nennt die gewählte Füllung, ihre Kosten nach GOZ und den Betrag, den die Kasse übernimmt. Ohne sie darf die Praxis die Mehrkosten nicht verlangen.' },
      { q: 'Was kostet eine dreiflächige Kompositfüllung privat?', a: `GOZ 2100 hat ${h.num(h.P.goz.nr['2100'])} Punkte: ${h.eur2(h.M.goz('2100', 2.3))} beim 2,3-fachen, ${h.eur2(h.M.goz('2100', 3.5))} beim 3,5-fachen Satz. Von diesem Honorar zieht die Praxis für gesetzlich Versicherte ab, was die Kasse für die einfache Füllung zahlt. Material und Betäubung können hinzukommen. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.` },
      { q: 'Wann ist eine Füllung zuzahlungsfrei?', a: 'Wenn Sie die Kassenleistung wählen und keine Mehrkostenvereinbarung unterschreiben. Fragen Sie vor der Behandlung, welche Füllung als Kassenleistung vorgesehen ist. Sie entscheiden, ob Sie mehr wählen; eine Pflicht zur Zuzahlung gibt es nicht. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: (h) => `<h2>Zahnfüllung Kosten: Honorar nach Flächenzahl</h2>
${h.table(['GOZ', 'Flächen', 'Punkte', '2,3-fach', '3,5-fach'], [['2060', '1', h.P.goz.nr['2060']], ['2080', '2', h.P.goz.nr['2080']], ['2100', '3', h.P.goz.nr['2100']], ['2120', 'mehr als 3', h.P.goz.nr['2120']]].map(([n, f, p]) => [n, f, p, h.eur2(h.M.goz(String(n), 2.3)), h.eur2(h.M.goz(String(n), 3.5))]), 'Kompositfüllung in Adhäsivtechnik, je Zahn', ['l', 'l', 'r', 'r', 'r'])}
<h2>So liest man die Mehrkostenvereinbarung</h2>
<p>Sie nennt die gewählte Füllung mit GOZ-Nummer und Faktor, das daraus folgende Honorar und den Betrag, den die Kasse für die einfache Füllung übernimmt. Ihre Zuzahlung ist der Unterschied. Fehlt die Vereinbarung, darf die Praxis die Mehrkosten nicht verlangen.</p>
<h2>Faktor</h2>
<p>Über 2,3 braucht es eine schriftliche Begründung. Einen Vergleich mehrerer Leistungen zeigt die Seite ${h.a('gebuehrenordnung-zahnaerzte', 'GOZ')}.</p>`,
  },
  en: {
    slug: 'dental-filling-cost', nav: 'Filling', card: 'Composite filling under GOZ 2060 to 2120 by surfaces and multiplier.',
    title: 'Dental filling cost in Germany 2026: composite under GOZ',
    description: 'What does a composite filling cost in Germany in 2026? The GOZ 2060 to 2120 fee by surfaces and multiplier, what the insurer pays and the extra you bear.',
    h1: 'Dental fillings in Germany: what a composite filling costs',
    intro: 'Dental filling cost in Germany 2026, worked out: surfaces filled and multiplier: the calculator shows the fee per tooth under GOZ.',
    resume: (h) => `For statutory patients in Germany, a plastic filling is a covered benefit. If you choose more than that, such as a layered composite filling, the insurer pays the comparable cheapest plastic filling and you bear the extra cost. A written agreement must be signed before treatment. The extra is billed under the dental fee scale (GOZ): item 2060 for one surface (${h.eur2(h.M.goz('2060', 2.3))} at 2.3 times), 2080 for two (${h.eur2(h.M.goz('2080', 2.3))}), 2100 for three (${h.eur2(h.M.goz('2100', 2.3))}) and 2120 for more than three surfaces (${h.eur2(h.M.goz('2120', 2.3))}). From that fee the practice deducts what the insurer pays for the plain filling; the insurer’s amount comes from the dentists’ statutory fee schedule and appears on your agreement. Material and anaesthesia may be added. The calculator shows the fee per tooth for the chosen number of surfaces at the multiplier you enter.`,
    faqs: (h) => [
      { q: 'Do I have to pay extra for a composite filling?', a: 'Only if you choose more than the covered benefit. Then the insurer pays the comparable plain filling and you pay the difference, under a written agreement before treatment. The agreement names the chosen filling, its cost under GOZ and the amount the insurer covers. Without it, the practice may not charge the extra cost.' },
      { q: 'What does a three-surface composite filling cost privately?', a: `GOZ 2100 carries ${h.num(h.P.goz.nr['2100'])} points: ${h.eur2(h.M.goz('2100', 2.3))} at 2.3 times, ${h.eur2(h.M.goz('2100', 3.5))} at 3.5 times. For statutory patients the practice deducts what the insurer pays for the plain filling from this fee. Material and anaesthesia may be added. In the end, what binds is your insurer’s decision or the practice’s bill.` },
      { q: 'When is a filling free of charge?', a: 'When you choose the covered benefit and sign no extra-cost agreement. Ask before treatment which filling is planned as the covered benefit. You decide whether to choose more; there is no duty to pay extra. The sources for every amount are linked at the bottom of this page.' },
    ],
    body: (h) => `<h2>Dental filling cost in Germany: fee by number of surfaces</h2>
${h.table(['GOZ', 'Surfaces', 'Points', '2.3 ×', '3.5 ×'], [['2060', '1', h.P.goz.nr['2060']], ['2080', '2', h.P.goz.nr['2080']], ['2100', '3', h.P.goz.nr['2100']], ['2120', 'more than 3', h.P.goz.nr['2120']]].map(([n, f, p]) => [n, f, p, h.eur2(h.M.goz(String(n), 2.3)), h.eur2(h.M.goz(String(n), 3.5))]), 'Adhesive composite filling, per tooth', ['l', 'l', 'r', 'r', 'r'])}
<h2>Reading the extra-cost agreement</h2>
<p>It names the chosen filling with its GOZ item and multiplier, the resulting fee and the amount the insurer covers for the plain filling. Your payment is the difference. Without the agreement, the practice may not charge the extra.</p>
<h2>Multiplier</h2>
<p>Above 2.3 a written reason is needed. A comparison of several items is on the ${h.a('gebuehrenordnung-zahnaerzte', 'GOZ')} page.</p>`,
  },
});
