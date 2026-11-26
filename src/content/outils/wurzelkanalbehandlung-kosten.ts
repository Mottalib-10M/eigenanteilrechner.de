import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'wurzelkanalbehandlung-kosten', group: 'zahnarzt', order: 22, mini: 'wurzelkanalbehandlung-kosten',
  related: ['stiftzahn-kosten', 'zahnkrone-kosten', 'gebuehrenordnung-zahnaerzte'], sources: ['gbaBehandl', 'goz5', 'gozanl', 'sgb5_28'],
  de: {
    slug: 'wurzelkanalbehandlung-kosten', nav: 'Wurzelbehandlung', card: 'Eröffnen, Aufbereiten und Füllen je Kanal nach GOZ: das Honorar privat.',
    title: 'Wurzelbehandlung Kosten 2026: Honorar je Kanal nach GOZ',
    description: 'Was kostet eine Wurzelbehandlung privat 2026? Honorar nach GOZ 2390, 2410 und 2440 je Kanal und Faktor, was gesetzlich Versicherte zahlen und was hinzukommt.',
    h1: 'Wurzelbehandlung: Honorar je Wurzelkanal',
    intro: 'Wurzelbehandlung Kosten 2026, nachgerechnet: Zahl der Kanäle und Steigerungsfaktor: der Rechner zeigt die drei Kernleistungen nach GOZ.',
    resume: (h) => `Eine Wurzelbehandlung besteht nach der Gebührenordnung für Zahnärzte aus drei Kernleistungen: dem Eröffnen der Pulpakammer (GOZ 2390, einmal je Zahn), dem Aufbereiten jedes Wurzelkanals (2410) und dem Füllen jedes Kanals (2440). Beim 2,3-fachen Satz kostet das Eröffnen ${h.eur2(h.M.goz('2390', 2.3))}, das Aufbereiten ${h.eur2(h.M.goz('2410', 2.3))} und das Füllen ${h.eur2(h.M.goz('2440', 2.3))} je Kanal. Ein Backenzahn mit drei Kanälen kommt so auf ${h.eur2(h.M.goz('2390', 2.3) + h.M.goz('2410', 2.3, 3) + h.M.goz('2440', 2.3, 3))} Honorar, ohne Röntgen, elektrometrische Längenmessung, Spülungen und Betäubung, die je nach Fall hinzukommen. Für gesetzlich Versicherte ist die Wurzelbehandlung Kassenleistung, wenn die Bedingungen der Behandlungsrichtlinie erfüllt sind, bei Backenzähnen etwa, wenn damit eine geschlossene Zahnreihe erhalten bleibt; privat berechnet wird, was darüber hinaus vereinbart ist. Privat Versicherte und Selbstzahler erhalten die Rechnung nach diesen Nummern. Die Tabelle unten zeigt die Summe für einen bis vier Kanäle beim üblichen und beim höchsten Satz. Mit dem Rechner prüfen Sie diese drei Positionen auf Ihrer Rechnung in wenigen Sekunden.`,
    faqs: (h) => [
      { q: 'Was kostet eine Wurzelbehandlung an einem Frontzahn?', a: `Ein Kanal: ${h.eur2(h.M.goz('2390', 2.3) + h.M.goz('2410', 2.3) + h.M.goz('2440', 2.3))} Honorar beim 2,3-fachen Satz, ohne Nebenleistungen. Röntgen, elektrometrische Längenmessung, Spülungen, medikamentöse Einlagen und Betäubung kommen je nach Fall hinzu. Bei einem Backenzahn mit mehreren Kanälen steigt die Summe entsprechend. Der Rechner oben zeigt den Betrag für Ihren eigenen Fall in einem Schritt.` },
      { q: 'Zahlt die Kasse die Wurzelbehandlung?', a: 'In der Regel ja, wenn sich der Wurzelkanal bis nahe an die Wurzelspitze aufbereiten und füllen lässt. Bei Backenzähnen (Molaren) ist sie nach der Behandlungsrichtlinie in der Regel angezeigt, wenn damit eine geschlossene Zahnreihe erhalten, eine einseitig verkürzte Zahnreihe vermieden oder vorhandener Zahnersatz erhalten wird. Zusätzliche Verfahren, die Sie wählen, werden vorher privat vereinbart. Fragen Sie vor Beginn, welche Leistungen die Praxis als Kassenleistung erbringt und welche sie privat berechnen will.' },
      { q: 'Warum steht 2410 mehrfach auf der Rechnung?', a: 'Weil die Nummer je Wurzelkanal gilt. Ein Backenzahn hat oft drei oder vier Kanäle. Auch das Füllen (2440) steht je Kanal auf der Rechnung. Der Rechner multipliziert beide Nummern mit der Zahl der Kanäle, die Sie wählen. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: (h) => `<h2>Wurzelbehandlung Kosten: Die Kernleistungen</h2>
${h.table(['GOZ', 'Leistung', 'Punkte', '2,3-fach', '3,5-fach'], [['2390', 'Trepanation eines Zahns'], ['2410', 'Aufbereitung je Wurzelkanal'], ['2440', 'Füllung je Wurzelkanal']].map(([n, t]) => [n, t, h.P.goz.nr[n as '2390'], h.eur2(h.M.goz(n, 2.3)), h.eur2(h.M.goz(n, 3.5))]), 'Honorar nach GOZ Anlage 1', ['l', 'l', 'r', 'r', 'r'])}
<h2>Nach Zahl der Kanäle</h2>
${h.table(['Kanäle', '2,3-fach', '3,5-fach'], [1, 2, 3, 4].map((k) => [k, h.eur2(h.M.goz('2390', 2.3) + h.M.goz('2410', 2.3, k) + h.M.goz('2440', 2.3, k)), h.eur2(h.M.goz('2390', 3.5) + h.M.goz('2410', 3.5, k) + h.M.goz('2440', 3.5, k))]), 'Summe der drei Kernleistungen', ['r', 'r', 'r'])}
<h2>Danach</h2>
<p>Ein stark zerstörter Zahn braucht nach der Wurzelbehandlung oft einen Aufbau und eine Krone. Diese gehören zum Zahnersatz mit Festzuschuss: siehe ${h.a('stiftzahn-kosten', 'Stiftzahn')}.</p>`,
  },
  en: {
    slug: 'root-canal-cost', nav: 'Root canal', card: 'Opening, shaping and filling per canal under GOZ: the private fee.',
    title: 'Root canal cost in Germany 2026: fee per canal under GOZ',
    description: 'What does root-canal treatment cost privately in Germany in 2026? GOZ 2390, 2410 and 2440 fees per canal and multiplier, and what statutory patients pay.',
    h1: 'Root-canal treatment in Germany: the fee per canal',
    intro: 'Root canal cost in Germany 2026, worked out: number of canals and multiplier: the calculator shows the three core items under GOZ.',
    resume: (h) => `Under the German dental fee scale (GOZ), root-canal treatment consists of three core items: opening the pulp chamber (GOZ 2390, once per tooth), shaping each root canal (2410) and filling each canal (2440). At the usual 2.3 multiplier, opening costs ${h.eur2(h.M.goz('2390', 2.3))}, shaping ${h.eur2(h.M.goz('2410', 2.3))} and filling ${h.eur2(h.M.goz('2440', 2.3))} per canal. A molar with three canals thus comes to ${h.eur2(h.M.goz('2390', 2.3) + h.M.goz('2410', 2.3, 3) + h.M.goz('2440', 2.3, 3))} in fees, excluding X-rays, electronic length measurement, rinsing and anaesthesia, which are added case by case. For statutory patients, root-canal treatment is covered when the conditions of the dental treatment guideline are met, for molars for instance when it keeps a row of teeth closed; anything agreed beyond that is billed privately. Private patients and self-payers receive a bill under these items. The table below gives the total for one to four canals at the usual and at the highest rate.`,
    faqs: (h) => [
      { q: 'What does root-canal treatment on a front tooth cost?', a: `One canal: ${h.eur2(h.M.goz('2390', 2.3) + h.M.goz('2410', 2.3) + h.M.goz('2440', 2.3))} in fees at 2.3 times, excluding extras. X-rays, electronic length measurement, rinsing, medicated dressings and anaesthesia are added case by case. On a molar with several canals the total rises accordingly. The calculator above shows the amount for your own case in one step.` },
      { q: 'Does statutory insurance pay for root-canal treatment?', a: 'As a rule yes, if the root canal can be shaped and filled close to the root tip. For molars, the treatment guideline says it is normally indicated when it keeps a row of teeth closed, avoids a row shortened on one side, or keeps existing dentures working. Additional methods you choose are agreed privately in advance. Ask before treatment which services the practice provides as covered benefits and which it intends to bill privately. A private agreement must be made in advance.' },
      { q: 'Why does 2410 appear several times on the bill?', a: 'Because the item applies per root canal. A molar often has three or four canals. Filling (2440) also appears per canal on the bill. The calculator multiplies both items by the number of canals you choose. The sources for every amount are linked at the bottom of this page.' },
    ],
    body: (h) => `<h2>Root canal cost in Germany: the core items</h2>
${h.table(['GOZ', 'Service', 'Points', '2.3 ×', '3.5 ×'], [['2390', 'Opening one tooth'], ['2410', 'Shaping per root canal'], ['2440', 'Filling per root canal']].map(([n, t]) => [n, t, h.P.goz.nr[n as '2390'], h.eur2(h.M.goz(n, 2.3)), h.eur2(h.M.goz(n, 3.5))]), 'Fees under GOZ Annex 1', ['l', 'l', 'r', 'r', 'r'])}
<h2>By number of canals</h2>
${h.table(['Canals', '2.3 ×', '3.5 ×'], [1, 2, 3, 4].map((k) => [k, h.eur2(h.M.goz('2390', 2.3) + h.M.goz('2410', 2.3, k) + h.M.goz('2440', 2.3, k)), h.eur2(h.M.goz('2390', 3.5) + h.M.goz('2410', 3.5, k) + h.M.goz('2440', 3.5, k))]), 'Sum of the three core items', ['r', 'r', 'r'])}
<h2>Afterwards</h2>
<p>A badly damaged tooth often needs a core and a crown after root-canal treatment. Those count as dentures with a fixed subsidy: see ${h.a('stiftzahn-kosten', 'post and crown')}.</p>`,
  },
});
