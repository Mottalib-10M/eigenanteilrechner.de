import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'gebuehrenordnung-zahnaerzte', group: 'zahnarzt', order: 24, mini: 'gebuehrenordnung-zahnaerzte',
  related: ['zahnreinigung-kosten', 'veneers-kosten', 'zahnimplantate-kosten'], sources: ['goz5', 'gozanl', 'goz2', 'goz6', 'goz10'],
  de: {
    slug: 'gebuehrenordnung-zahnaerzte', nav: 'GOZ-Rechner', card: 'Punkte × Punktwert × Faktor: jede GOZ-Gebühr in Euro, mit Begründungsschwelle.',
    title: 'Gebührenordnung für Zahnärzte 2026: GOZ-Gebühr berechnen',
    description: 'GOZ-Rechner 2026: Punktzahl × Punktwert 5,62421 Cent × Faktor 1,0 bis 3,5 ergibt die Gebühr, mit der Schwelle 2,3, ab der eine Begründung Pflicht ist.',
    h1: 'Gebührenordnung für Zahnärzte: jede Gebühr nachrechnen',
    intro: 'Gebührenordnung für Zahnärzte 2026, nachgerechnet: Punktzahl der Leistung und Faktor eintragen: der Rechner zeigt die Gebühr und die Spanne vom einfachen bis zum Höchstsatz.',
    resume: (h) => `Jede Gebühr nach der Gebührenordnung für Zahnärzte (GOZ) folgt derselben Formel: Punktzahl der Leistung aus dem Gebührenverzeichnis × Punktwert × Steigerungsfaktor. Der Punktwert beträgt ${h.num(h.P.goz.punktwert * 100, 5)} Cent. Der Faktor liegt zwischen 1,0 und 3,5. In der Regel darf die Praxis höchstens das 2,3-fache berechnen; ein höherer Faktor ist nur zulässig, wenn Schwierigkeit, Zeitaufwand oder Umstände der Ausführung es rechtfertigen, und die Rechnung muss das verständlich begründen. Beispiel: die Vollkrone nach Nummer 2210 hat ${h.num(h.P.goz.nr['2210'])} Punkte, also ${h.eur2(h.M.goz('2210', 1))} beim einfachen, ${h.eur2(h.M.goz('2210', 2.3))} beim 2,3-fachen und ${h.eur2(h.M.goz('2210', 3.5))} beim 3,5-fachen Satz. Gerundet wird auf den Cent. Mit dem Rechner prüfen Sie jede Zeile Ihrer Rechnung oder Ihres Kostenvoranschlags. Die Tabelle unten zeigt die häufigsten Nummern mit ihren drei wichtigsten Sätzen, damit Sie eine Rechnung Zeile für Zeile vergleichen können.`,
    faqs: (h) => [
      { q: 'Wie hoch ist der GOZ-Punktwert 2026?', a: `${h.num(h.P.goz.punktwert * 100, 5)} Cent, festgelegt in § 5 GOZ. Gebühr = Punktzahl × Punktwert × Faktor. Mit diesem einen Wert und der Punktzahl aus der Anlage zur GOZ lässt sich jede Position einer Zahnarztrechnung nachrechnen. Der Rechner oben zeigt den Betrag für Ihren eigenen Fall in einem Schritt.` },
      { q: 'Wann darf der Zahnarzt mehr als das 2,3-fache berechnen?', a: 'Wenn Besonderheiten der Schwierigkeit, des Zeitaufwands oder der Umstände es rechtfertigen; die Begründung muss auf der Rechnung stehen und auf Verlangen erläutert werden. Auf Verlangen muss die Praxis die Begründung näher erläutern. Ein Faktor über 3,5 ist nur über eine schriftliche Vereinbarung vor der Behandlung möglich.' },
      { q: 'Gilt die GOZ auch für gesetzlich Versicherte?', a: 'Für Leistungen außerhalb der Kassenleistung, etwa Mehrkosten beim Zahnersatz oder eine professionelle Zahnreinigung, ja. Dann steht die GOZ-Nummer mit Faktor auf der Mehrkostenvereinbarung oder der Rechnung. Mit dem Rechner prüfen Sie, ob der Betrag zur Punktzahl und zum Faktor passt. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: (h) => `<h2>Gebührenordnung für Zahnärzte: Häufige Nummern</h2>
${h.table(['GOZ', 'Punkte', '1,0', '2,3', '3,5'], ['0010', '1040', '2060', '2100', '2210', '2220', '2410', '9010'].map((n) => [n, h.P.goz.nr[n as '1040'], h.eur2(h.M.goz(n, 1)), h.eur2(h.M.goz(n, 2.3)), h.eur2(h.M.goz(n, 3.5))]), 'Gebühren nach GOZ Anlage 1, Punktwert § 5', ['l', 'r', 'r', 'r', 'r'])}
<h2>Was die Formel nicht enthält</h2>
<p>Labor- und Materialkosten werden nicht nach Punkten, sondern zu tatsächlichen Kosten berechnet. Auf der Rechnung stehen sie getrennt. Leistungen, die die GOZ nicht kennt, werden entsprechend einer gleichwertigen Leistung berechnet; die Rechnung nennt dann die herangezogene Nummer.</p>
<h2>Abweichende Vereinbarung</h2>
<p>Eine höhere Gebühr kann vor der Behandlung schriftlich vereinbart werden, aber nur über den Faktor. Eine andere Punktzahl oder ein anderer Punktwert sind unzulässig, und eine Notfall- oder Schmerzbehandlung darf nicht von einer solchen Vereinbarung abhängig gemacht werden.</p>`,
  },
  en: {
    slug: 'dental-fee-scale-goz', nav: 'GOZ calculator', card: 'Points × point value × multiplier: any GOZ fee in euros, with the reason threshold.',
    title: 'Dental fee scale GOZ 2026: work out any German dental fee',
    description: 'GOZ calculator 2026: points × point value of 5.62421 cents × multiplier 1.0 to 3.5 give the fee, with the 2.3 threshold above which reasons are needed.',
    h1: 'German dental fee scale (GOZ): check any fee',
    intro: 'Dental fee scale GOZ 2026, worked out: enter the points of the item and the multiplier: the calculator shows the fee and the range from single to maximum rate.',
    resume: (h) => `Every fee under the German dental fee scale (GOZ) follows the same formula: the item’s points from the fee schedule × point value × multiplier. The point value is ${h.num(h.P.goz.punktwert * 100, 5)} cents. The multiplier runs from 1.0 to 3.5. As a rule the practice may charge at most 2.3 times; a higher multiplier is allowed only when difficulty, time or the circumstances of treatment justify it, and the bill must explain why in understandable terms. Example: a full crown under item 2210 carries ${h.num(h.P.goz.nr['2210'])} points, so ${h.eur2(h.M.goz('2210', 1))} at the single rate, ${h.eur2(h.M.goz('2210', 2.3))} at 2.3 times and ${h.eur2(h.M.goz('2210', 3.5))} at 3.5 times. Fees are rounded to the cent. With the calculator you can check every line of your bill or cost estimate. The table below shows the most common items at their three key rates, so you can compare a bill line by line.`,
    faqs: (h) => [
      { q: 'What is the GOZ point value in 2026?', a: `${h.num(h.P.goz.punktwert * 100, 5)} cents, set in s. 5 GOZ. Fee = points × point value × multiplier. With this one value and the points from the GOZ annex, every line of a dental bill can be checked. The calculator above shows the amount for your own case in one step.` },
      { q: 'When may a dentist charge more than 2.3 times?', a: 'When particular difficulty, time or circumstances justify it; the reason must be on the bill and explained on request. On request, the practice must explain the reason in more detail. A multiplier above 3.5 is possible only through a written agreement before treatment.' },
      { q: 'Does the GOZ apply to statutory patients?', a: 'For services outside the covered benefits, such as extra costs on dentures or professional cleaning, yes. The GOZ item with its multiplier then appears on the extra-cost agreement or the bill. With the calculator you check whether the amount matches the points and the multiplier.' },
    ],
    body: (h) => `<h2>Dental fee scale GOZ: common items</h2>
${h.table(['GOZ', 'Points', '1.0', '2.3', '3.5'], ['0010', '1040', '2060', '2100', '2210', '2220', '2410', '9010'].map((n) => [n, h.P.goz.nr[n as '1040'], h.eur2(h.M.goz(n, 1)), h.eur2(h.M.goz(n, 2.3)), h.eur2(h.M.goz(n, 3.5))]), 'Fees under GOZ Annex 1, point value s. 5', ['l', 'r', 'r', 'r', 'r'])}
<h2>What the formula leaves out</h2>
<p>Lab and material costs are charged at actual cost, not by points, and appear separately on the bill. Services the GOZ does not list are billed by analogy with an equivalent item; the bill then names the item used.</p>
<h2>Different-fee agreements</h2>
<p>A higher fee can be agreed in writing before treatment, but only through the multiplier. Other points or another point value are not allowed, and emergency or pain treatment may not be made conditional on such an agreement.</p>`,
  },
});
