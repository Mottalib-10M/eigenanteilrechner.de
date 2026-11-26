import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'teleskopprothese-kosten', group: 'zahnersatz', order: 14, mini: 'teleskopprothese-kosten',
  related: ['zahnprothese-kosten', 'regelversorgung-zahnersatz', 'heil-und-kostenplan'], sources: ['sgb5_55', 'kzbv2026'],
  de: {
    slug: 'teleskopprothese-kosten', nav: 'Teleskopprothese', card: 'Befunde 3.2, 4.6 und 4.7 je Ankerzahn: Ihr Anteil an der Teleskopprothese.',
    title: 'Teleskopprothese Kosten 2026: Festzuschuss je Ankerzahn',
    description: 'Was kostet eine Teleskopprothese 2026? Festzuschuss je Ankerzahn nach Befund 3.2 oder Befund 4.6, Verblendung nach Befund 4.7, Bonusheft: Ihr Anteil in Euro.',
    h1: 'Teleskopprothese: was die Kasse je Anker zahlt',
    intro: 'Teleskopprothese Kosten 2026, nachgerechnet: Restzähne, Zahl der Teleskope, Verblendungen und Planbetrag: der Rechner zählt die Befunde für Sie zusammen.',
    resume: (h) => `Bei der Teleskopprothese hängt der Festzuschuss davon ab, wie viele eigene Zähne im Kiefer stehen. Mit vier oder mehr Zähnen gilt die Kombination aus Teilprothese 3.1 je Kiefer und Verankerung 3.2 je Eckzahn oder erstem Prämolar, höchstens zweimal je Kiefer. Stehen nur noch ein bis drei Zähne, gilt 4.1 (Oberkiefer) oder 4.3 (Unterkiefer) plus 4.6 je Ankerzahn: ${h.eur2(h.M.festzuschuss('4.6', 0))} ohne Bonus, ${h.eur2(h.M.festzuschuss('4.6', 2))} mit zehn Jahren Bonusheft, ab 1. Januar 2026. Im sichtbaren Bereich kommt je verblendeter Teleskopkrone 4.7 hinzu. Teleskope über die Regelversorgung hinaus sind gleichartige Versorgung: die Kasse zahlt ihren Zuschuss, die Mehrkosten tragen Sie. Weil mehrere Befunde zusammenkommen, weicht der Zuschuss oft stark von einer Faustregel ab; der Rechner addiert sie einzeln. Der Rechner zeigt auch, was im Härtefall übrig bliebe, wenn die Kasse die Regelversorgung ganz übernimmt.`,
    faqs: (h) => [
      { q: 'Wie viele Teleskope bezuschusst die Kasse?', a: 'Bei vier oder mehr Restzähnen höchstens zwei Verankerungen (3.2) je Kiefer, bei ein bis drei Restzähnen je Ankerzahn (4.6), also höchstens drei. Weitere Teleskope sind möglich, gelten aber als Mehrleistung, deren Kosten Sie selbst tragen. Der Rechner begrenzt die Zahl der bezuschussten Anker deshalb automatisch auf die Höchstzahl.' },
      { q: 'Was bringt ein Teleskop im Unterkiefer mit zwei Restzähnen?', a: `4.3 einmal plus 4.6 zweimal: ohne Bonus ${h.eur2(h.M.festzuschuss('4.3', 0) + h.M.festzuschuss('4.6', 0, 2))}. Mit zehn Jahren Bonusheft steigt derselbe Betrag auf die 75-Prozent-Werte der Tabelle. Sind die Teleskopkronen im sichtbaren Bereich verblendet, kommt je Anker der Befund 4.7 hinzu. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.` },
      { q: 'Warum ist die Teleskopprothese so teuer?', a: 'Jede Teleskopkrone besteht aus zwei Kronen, die das Labor passgenau fertigt. Diese Laborarbeit ist frei kalkuliert und steht getrennt im Plan. Vergleichen Sie deshalb den Laborpreis zwischen zwei Angeboten und fragen Sie, wo der Zahnersatz hergestellt wird; der Herstellungsort muss im Plan stehen.' },
    ],
    body: (h) => `<h2>Teleskopprothese Kosten: Die Befunde im Überblick</h2>
${h.table(['Befund', 'Beschreibung', '60 %', '75 %'], ['3.1', '3.2', '4.1', '4.3', '4.6', '4.7'].map((n) => [n, h.M.befund(n).de, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 2))]), 'Festzuschüsse ab 1. Januar 2026', ['l', 'l', 'r', 'r'])}
<h2>Beispiel</h2>
<p>Oberkiefer mit zwei Restzähnen, beide als Teleskop, einer sichtbar verblendet, zehn Jahre Bonusheft: 4.1 + 2 × 4.6 + 4.7 = ${h.eur2(h.M.festzuschuss('4.1', 2) + h.M.festzuschuss('4.6', 2, 2) + h.M.festzuschuss('4.7', 2))}. Weist der Plan beispielsweise 4.500 € aus, bleiben Ihnen ${h.eur(h.M.eigenanteil(4500, h.M.festzuschuss('4.1', 2) + h.M.festzuschuss('4.6', 2, 2) + h.M.festzuschuss('4.7', 2)))}.</p>
<h2>Was diese Seite nicht entscheidet</h2>
<p>Ob Teleskope, Klammern oder Implantate für Ihren Kiefer passen, ist eine zahnmedizinische Frage. Die Seite rechnet nur, was die Kasse nach dem Befund in Ihrem Plan zahlt.</p>`,
  },
  en: {
    slug: 'telescope-denture-cost', nav: 'Telescope denture', card: 'Findings 3.2, 4.6 and 4.7 per anchor tooth: your share of a telescope denture.',
    title: 'Telescope denture cost in Germany 2026: subsidy per anchor',
    description: 'What does a telescope denture cost in Germany in 2026? Subsidy 3.1 and 3.2 or 4.1, 4.3 and 4.6 per anchor tooth, facing 4.7, bonus booklet: your share.',
    h1: 'Telescope dentures in Germany: what the insurer pays per anchor',
    intro: 'Telescope denture cost in Germany 2026, worked out: remaining teeth, number of telescopes, facings and plan total: the calculator adds up the findings for you.',
    resume: (h) => `For a telescope denture, the German fixed subsidy depends on how many natural teeth are left in the jaw. With four or more teeth, the combination applies: partial denture 3.1 per jaw plus anchorage 3.2 per canine or first premolar, at most twice per jaw. With only one to three teeth left, 4.1 (upper jaw) or 4.3 (lower jaw) applies, plus 4.6 per anchor tooth: ${h.eur2(h.M.festzuschuss('4.6', 0))} with no bonus, ${h.eur2(h.M.festzuschuss('4.6', 2))} with ten years of bonus booklet, from 1 January 2026. In the visible zone, 4.7 is added per faced telescope crown. Telescopes beyond standard care are same-type care: the insurer pays its subsidy and you bear the extra cost. Because several findings combine, the subsidy often differs sharply from a rule of thumb; the calculator adds them one by one. The calculator also shows what would be left under the hardship rule, when the insurer pays standard care in full.`,
    faqs: (h) => [
      { q: 'How many telescopes does the insurer subsidise?', a: 'With four or more remaining teeth, at most two anchorages (3.2) per jaw; with one to three, one per anchor tooth (4.6), so three at most. More telescopes are possible but count as extras whose cost you bear. The calculator therefore caps the number of subsidised anchors at the maximum automatically.' },
      { q: 'What does a lower jaw with two remaining teeth receive?', a: `4.3 once plus 4.6 twice: ${h.eur2(h.M.festzuschuss('4.3', 0) + h.M.festzuschuss('4.6', 0, 2))} with no bonus. With ten years of bonus booklet the same amount rises to the 75 per cent values in the table. If the telescope crowns are faced in the visible zone, finding 4.7 is added per anchor.` },
      { q: 'Why is a telescope denture so expensive?', a: 'Each telescope crown is two crowns made by the lab to fit exactly. That lab work is priced freely and listed separately on the plan. Compare the lab price between two quotes and ask where the denture will be made; the place of manufacture has to appear on the plan.' },
    ],
    body: (h) => `<h2>Telescope denture cost in Germany: the findings at a glance</h2>
${h.table(['Finding', 'Description', '60%', '75%'], ['3.1', '3.2', '4.1', '4.3', '4.6', '4.7'].map((n) => [n, h.M.befund(n).en, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 2))]), 'Subsidies from 1 January 2026', ['l', 'l', 'r', 'r'])}
<h2>Example</h2>
<p>Upper jaw with two remaining teeth, both as telescopes, one visibly faced, ten years of bonus booklet: 4.1 + 2 × 4.6 + 4.7 = ${h.eur2(h.M.festzuschuss('4.1', 2) + h.M.festzuschuss('4.6', 2, 2) + h.M.festzuschuss('4.7', 2))}. If the plan shows, say, €4,500, you are left with ${h.eur(h.M.eigenanteil(4500, h.M.festzuschuss('4.1', 2) + h.M.festzuschuss('4.6', 2, 2) + h.M.festzuschuss('4.7', 2)))}.</p>
<h2>What this page does not decide</h2>
<p>Whether telescopes, clasps or implants suit your jaw is a dental question. The page only works out what the insurer pays for the finding on your plan.</p>`,
  },
});
