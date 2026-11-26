import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnreinigung-kosten', group: 'zahnarzt', order: 20, mini: 'zahnreinigung-kosten',
  related: ['gebuehrenordnung-zahnaerzte', 'zahnfuellungen-kosten', 'bonusheft'], sources: ['goz5', 'gozanl', 'goz2', 'goz10'],
  de: {
    slug: 'zahnreinigung-kosten', nav: 'Zahnreinigung', card: 'PZR nach GOZ 1040 je Zahn und Faktor: der Preis Ihrer Zahnreinigung.',
    title: 'Zahnreinigung Kosten 2026: PZR-Preis je Zahn nach GOZ',
    description: 'Was kostet eine professionelle Zahnreinigung 2026? GOZ 1040 je Zahn, Implantat oder Brückenglied, Faktor 1,0 bis 3,5: Ihr Preis pro Sitzung und pro Jahr.',
    h1: 'Professionelle Zahnreinigung: Preis nach Gebührenordnung',
    intro: 'Zahnreinigung Kosten 2026, nachgerechnet: Zahl der Zähne, Sitzungen im Jahr und Steigerungsfaktor: der Rechner zeigt den Preis, den die Rechnung ausweisen darf.',
    resume: (h) => `Die professionelle Zahnreinigung (PZR) wird nach Nummer 1040 der Gebührenordnung für Zahnärzte berechnet: ${h.num(h.P.goz.nr['1040'])} Punkte je Zahn, Implantat oder Brückenglied. Mit dem Punktwert von ${h.num(h.P.goz.punktwert * 100, 5)} Cent ergibt das beim üblichen 2,3-fachen Satz ${h.eur2(h.M.goz('1040', 2.3))} je Zahn, also ${h.eur2(h.M.goz('1040', 2.3, 28))} für ein Gebiss mit 28 Zähnen. Beim einfachen Satz sind es ${h.eur2(h.M.goz('1040', 1, 28))}, beim Höchstsatz 3,5 ${h.eur2(h.M.goz('1040', 3.5, 28))}; über 2,3 muss die Rechnung einen Grund nennen. Wer weniger Zähne hat, zahlt weniger: die Gebühr hängt an der Zahl der gereinigten Einheiten, nicht an einer Pauschale. Eine höhere Gebühr ist nur über eine schriftliche Vereinbarung des Faktors vor der Behandlung möglich; Punktzahl und Punktwert dürfen nicht geändert werden. Für gesetzlich Versicherte ist die PZR keine Kassenleistung; einige Kassen geben freiwillig etwas dazu.`,
    faqs: (h) => [
      { q: 'Darf die Praxis einen Pauschalpreis für die Zahnreinigung verlangen?', a: 'Abgerechnet wird nach GOZ je Zahn. Eine abweichende Gebührenhöhe ist nur über eine schriftliche Vereinbarung vor der Behandlung möglich, und auch dann nur über den Faktor: eine andere Punktzahl oder ein anderer Punktwert sind unzulässig. Ein Punktwert oder eine Punktzahl abweichend von der Gebührenordnung darf nicht vereinbart werden. Notfall- und akute Schmerzbehandlungen dürfen nicht von einer solchen Vereinbarung abhängig gemacht werden.' },
      { q: 'Was kostet die PZR bei 20 Zähnen?', a: `Beim 2,3-fachen Satz ${h.eur2(h.M.goz('1040', 2.3, 20))}, beim 3,5-fachen ${h.eur2(h.M.goz('1040', 3.5, 20))}. Liegt der Faktor über 2,3, muss die Rechnung den Grund nennen. Mit dem Rechner sehen Sie für jede Zahl von Zähnen und jeden Faktor sofort den Betrag, den die Rechnung zeigen darf.` },
      { q: 'Zählen Implantate wie Zähne?', a: 'Ja, GOZ 1040 gilt je Zahn, Implantat oder Brückenglied. Für ein Gebiss mit Implantaten und Brücke zählen Sie also alle Einheiten zusammen, die gereinigt werden. Fehlende Zähne ohne Ersatz zählen nicht mit. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: (h) => `<h2>Zahnreinigung Kosten: Preis nach Zahl der Zähne</h2>
${h.table(['Zähne', '1,0-fach', '2,3-fach', '3,5-fach'], [32, 28, 24, 20, 12].map((n) => [n, h.eur2(h.M.goz('1040', 1, n)), h.eur2(h.M.goz('1040', 2.3, n)), h.eur2(h.M.goz('1040', 3.5, n))]), 'GOZ 1040, je Sitzung', ['r', 'r', 'r', 'r'])}
<h2>Was in 1040 enthalten ist</h2>
<p>Die Nummer umfasst das Entfernen der Beläge, die Reinigung der Zahnzwischenräume, das Polieren und die Fluoridierung. Werden andere Leistungen am selben Tag erbracht, etwa eine Untersuchung, stehen sie mit eigener Nummer auf der Rechnung.</p>
<h2>Faktor prüfen</h2>
<p>Ein Faktor über 2,3 ist nur mit einer verständlichen, auf den Einzelfall bezogenen Begründung erlaubt. Steht auf Ihrer Rechnung 3,5 ohne Begründung, dürfen Sie nachfragen. Mehr dazu: ${h.a('gebuehrenordnung-zahnaerzte', 'Gebührenordnung für Zahnärzte')}.</p>`,
  },
  en: {
    slug: 'teeth-cleaning-cost', nav: 'Teeth cleaning', card: 'Professional cleaning under GOZ 1040 per tooth and multiplier: your price.',
    title: 'Teeth cleaning cost in Germany 2026: price per tooth (GOZ)',
    description: 'What does professional teeth cleaning cost in Germany in 2026? GOZ 1040 per tooth, implant or pontic, multiplier 1.0 to 3.5: your price per visit and per year.',
    h1: 'Professional teeth cleaning in Germany: the price under the fee scale',
    intro: 'Teeth cleaning cost in Germany 2026, worked out: number of teeth, visits a year and multiplier: the calculator shows the price the bill may show.',
    resume: (h) => `Professional teeth cleaning (PZR) in Germany is billed under item 1040 of the dental fee scale (GOZ): ${h.num(h.P.goz.nr['1040'])} points per tooth, implant or pontic. At the point value of ${h.num(h.P.goz.punktwert * 100, 5)} cents, the usual 2.3 multiplier gives ${h.eur2(h.M.goz('1040', 2.3))} per tooth, so ${h.eur2(h.M.goz('1040', 2.3, 28))} for a set of 28 teeth. At the single rate it is ${h.eur2(h.M.goz('1040', 1, 28))}, at the 3.5 maximum ${h.eur2(h.M.goz('1040', 3.5, 28))}; above 2.3 the bill must give a reason. Fewer teeth means a lower bill: the fee depends on the number of units cleaned, not on a flat rate. A higher fee is possible only through a written agreement on the multiplier before treatment; the points and the point value may not be changed. For statutory patients, professional cleaning is not a covered benefit; some insurers voluntarily contribute.`,
    faqs: (h) => [
      { q: 'May the practice charge a flat price for cleaning?', a: 'Billing is per tooth under GOZ. A different fee level is possible only by written agreement before treatment, and even then only through the multiplier: other points or another point value are not allowed. No point value or number of points other than those in the fee scale may be agreed. Emergency and acute pain treatment may not be made conditional on such an agreement.' },
      { q: 'What does cleaning cost with 20 teeth?', a: `${h.eur2(h.M.goz('1040', 2.3, 20))} at 2.3 times, ${h.eur2(h.M.goz('1040', 3.5, 20))} at 3.5 times. If the multiplier is above 2.3, the bill must give the reason. With the calculator you see at once, for any number of teeth and any multiplier, the amount the bill may show.` },
      { q: 'Do implants count like teeth?', a: 'Yes, GOZ 1040 applies per tooth, implant or pontic. For a set of teeth with implants and a bridge, count all units that are cleaned. Missing teeth with no replacement do not count. The sources for every amount are linked at the bottom of this page.' },
    ],
    body: (h) => `<h2>Teeth cleaning cost in Germany: price by number of teeth</h2>
${h.table(['Teeth', '1.0 ×', '2.3 ×', '3.5 ×'], [32, 28, 24, 20, 12].map((n) => [n, h.eur2(h.M.goz('1040', 1, n)), h.eur2(h.M.goz('1040', 2.3, n)), h.eur2(h.M.goz('1040', 3.5, n))]), 'GOZ 1040, per visit', ['r', 'r', 'r', 'r'])}
<h2>What item 1040 includes</h2>
<p>It covers removing deposits, cleaning between the teeth, polishing and fluoride. Other services on the same day, such as a check-up, appear on the bill under their own item.</p>
<h2>Check the multiplier</h2>
<p>A multiplier above 2.3 is allowed only with an understandable reason tied to your case. If your bill shows 3.5 with no reason, you may ask. More: ${h.a('gebuehrenordnung-zahnaerzte', 'dental fee scale')}.</p>`,
  },
});
