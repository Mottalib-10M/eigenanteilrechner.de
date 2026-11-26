import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'mrt-kosten-privat', group: 'augen', order: 53, mini: 'mrt-kosten-privat',
  related: ['grauer-star-op-kosten', 'gebuehrenordnung-zahnaerzte', 'augen-lasern-kosten'], sources: ['goae5', 'goaeanl'],
  de: {
    slug: 'mrt-kosten-privat', nav: 'MRT privat', card: 'GOÄ 5700 bis 5730 je Region und Faktor: was ein MRT als Selbstzahler kostet.',
    title: 'MRT Kosten privat 2026: Preis je Körperregion nach GOÄ',
    description: 'Was kostet ein MRT als Selbstzahler 2026? Honorar je Körperregion nach GOÄ 5700 bis 5730, Faktor 1,0 bis 2,5, Kontrastmittel-Serie und Beratung, berechnet.',
    h1: 'MRT Kosten privat: Preis nach Gebührenordnung',
    intro: 'MRT Kosten privat 2026, nachgerechnet: Körperregion, Faktor, Kontrastmittel-Serie und Arztgespräch: der Rechner zeigt die Rechnung nach GOÄ.',
    resume: (h) => `Ein MRT außerhalb der Kassenleistung, etwa als Selbstzahler oder privat Versicherter, wird nach der Gebührenordnung für Ärzte (GOÄ) berechnet. Jede Körperregion hat eine eigene Nummer: Kopf (5700) und Bauch oder Becken (5720) je ${h.num(h.P.goae.nr['5720'])} Punkte, Wirbelsäule (5705) 4.200, ein Gelenk (5729) ${h.num(h.P.goae.nr['5729'])} Punkte. Weil das MRT eine technische Leistung ist, liegt der Faktor zwischen 1,0 und 2,5; über 1,8 muss die Rechnung den Grund nennen. Beim 1,8-fachen Satz kostet ein MRT des Kopfes ${h.eur2(h.M.goae('5700', 1.8, true))}, eines Knies ${h.eur2(h.M.goae('5729', 1.8, true))}. Eine ergänzende Serie, etwa nach Kontrastmittel, kommt mit Nummer 5731 hinzu (${h.eur2(h.M.goae('5731', 1.8, true))} beim 1,8-fachen Satz), das Kontrastmittel selbst als Auslage. Werden mehrere Regionen in einer Sitzung untersucht, begrenzt Nummer 5735 das Honorar der Regionen auf ${h.num(h.P.goae.hoechstwert_5735)} Punkte. Für gesetzlich Versicherte mit Überweisung zahlt die Kasse.`,
    faqs: (h) => [
      { q: 'Was kostet ein MRT vom Knie privat?', a: `Nach GOÄ 5729 beim 1,8-fachen Satz ${h.eur2(h.M.goae('5729', 1.8, true))}, beim Höchstsatz 2,5 ${h.eur2(h.M.goae('5729', 2.5, true))}, plus Beratung und gegebenenfalls Kontrastmittel. Das Kontrastmittel selbst wird als Auslage zusätzlich berechnet. Werden mehrere Regionen in einer Sitzung untersucht, begrenzt Nummer 5735 das Honorar der Regionen. Der Rechner oben zeigt den Betrag für Ihren eigenen Fall in einem Schritt.` },
      { q: 'Warum ist der Höchstsatz beim MRT 2,5 und nicht 3,5?', a: 'Weil die GOÄ für technische Leistungen, zu denen das MRT gehört, einen engeren Rahmen setzt: 1,0 bis 2,5, mit Begründung über 1,8. Der übliche Satz liegt bei 1,8. Der Rechner zeigt für jede Region die Beträge beim einfachen, beim üblichen und beim höchsten Satz.' },
      { q: 'Muss ich als Kassenpatient für ein MRT zahlen?', a: 'Nicht, wenn es medizinisch nötig ist und überwiesen wurde. Wünschen Sie es ohne Überweisung, zahlen Sie nach GOÄ. Fragen Sie vorher nach dem Faktor und nach den Zuschlägen, die die Praxis berechnen will. So kennen Sie den Betrag, bevor Sie zustimmen.' },
    ],
    body: (h) => `<h2>MRT Kosten privat: Preis je Region</h2>
${h.table(['GOÄ', 'Region', 'Punkte', '1,0', '1,8', '2,5'], [['5700', 'Kopf'], ['5705', 'Wirbelsäule'], ['5715', 'Brustkorb'], ['5720', 'Bauch, Becken'], ['5721', 'Brust'], ['5729', 'Gelenk'], ['5730', 'Extremität mit 2 Gelenken']].map(([n, r]) => [n, r, h.P.goae.nr[n as '5700'], h.eur2(h.M.goae(n, 1, true)), h.eur2(h.M.goae(n, 1.8, true)), h.eur2(h.M.goae(n, 2.5, true))]), 'GOÄ Abschnitt O III, Punktwert 5,82873 Cent', ['l', 'l', 'r', 'r', 'r', 'r'])}
<h2>Zuschläge</h2>
<p>5731 für ergänzende Serien, 5733 für eine computergesteuerte Analyse wie eine 3D-Rekonstruktion (${h.eur2(h.M.goae('5733', 1, true))} beim einfachen Satz). Das Gespräch mit dem Arzt wird nach Nummer 1 berechnet.</p>
<h2>Vor dem Termin</h2>
<p>Fragen Sie nach dem Faktor und ob Kontrastmittel geplant ist. Ob das MRT medizinisch sinnvoll ist, beurteilt die überweisende Ärztin oder der Arzt.</p>`,
  },
  en: {
    slug: 'private-mri-cost', nav: 'Private MRI', card: 'GOÄ 5700 to 5730 by region and multiplier: what an MRI costs a self-payer.',
    title: 'Private MRI cost in Germany 2026: price by body region',
    description: 'What does a self-pay MRI cost in Germany in 2026? The fee per body region under GOÄ 5700 to 5730, multiplier 1.0 to 2.5, contrast series and consultation.',
    h1: 'Private MRI cost in Germany: the price under the fee scale',
    intro: 'Private MRI cost in Germany 2026, worked out: body region, multiplier, contrast series and consultation: the calculator shows the bill under GOÄ.',
    resume: (h) => `An MRI outside statutory cover, for self-payers or private patients, is billed under the German physicians’ fee scale (GOÄ). Each body region has its own item: head (5700) and abdomen or pelvis (5720) at ${h.num(h.P.goae.nr['5720'])} points each, spine (5705) 4,200, one joint (5729) ${h.num(h.P.goae.nr['5729'])} points. Because an MRI is a technical service, the multiplier runs from 1.0 to 2.5; above 1.8 the bill must give a reason. At 1.8 times, a head MRI costs ${h.eur2(h.M.goae('5700', 1.8, true))} and a knee ${h.eur2(h.M.goae('5729', 1.8, true))}. A supplementary series, such as after contrast, adds item 5731 (${h.eur2(h.M.goae('5731', 1.8, true))} at 1.8 times), with the contrast agent itself as an expense. If several regions are scanned in one session, item 5735 caps the regions’ fee at ${h.num(h.P.goae.hoechstwert_5735)} points. For statutory patients with a referral, the insurer pays.`,
    faqs: (h) => [
      { q: 'What does a private knee MRI cost in Germany?', a: `Under GOÄ 5729, ${h.eur2(h.M.goae('5729', 1.8, true))} at 1.8 times, ${h.eur2(h.M.goae('5729', 2.5, true))} at the 2.5 maximum, plus consultation and any contrast. The contrast agent itself is charged as an expense on top. If several regions are scanned in one session, item 5735 caps the fee for the regions.` },
      { q: 'Why is the MRI maximum 2.5 and not 3.5?', a: 'Because the GOÄ sets a narrower range for technical services, which include MRI: 1.0 to 2.5, with reasons above 1.8. The usual rate is 1.8. The calculator shows the amounts at the single, the usual and the highest rate for every region.' },
      { q: 'Do statutory patients pay for an MRI?', a: 'Not when it is medically necessary and referred. If you want one without a referral, you pay under GOÄ. Ask in advance about the multiplier and the supplements the practice intends to charge. That way you know the amount before you agree.' },
    ],
    body: (h) => `<h2>Private MRI cost in Germany: price by region</h2>
${h.table(['GOÄ', 'Region', 'Points', '1.0', '1.8', '2.5'], [['5700', 'Head'], ['5705', 'Spine'], ['5715', 'Chest'], ['5720', 'Abdomen, pelvis'], ['5721', 'Breast'], ['5729', 'Joint'], ['5730', 'Limb with 2 joints']].map(([n, r]) => [n, r, h.P.goae.nr[n as '5700'], h.eur2(h.M.goae(n, 1, true)), h.eur2(h.M.goae(n, 1.8, true)), h.eur2(h.M.goae(n, 2.5, true))]), 'GOÄ section O III, point value 5.82873 cents', ['l', 'l', 'r', 'r', 'r', 'r'])}
<h2>Supplements</h2>
<p>5731 for supplementary series, 5733 for computer-assisted analysis such as 3D reconstruction (${h.eur2(h.M.goae('5733', 1, true))} at the single rate). The doctor’s consultation is billed under item 1.</p>
<h2>Before your appointment</h2>
<p>Ask about the multiplier and whether contrast is planned. Whether the MRI makes medical sense is for the referring doctor to judge.</p>`,
  },
});
