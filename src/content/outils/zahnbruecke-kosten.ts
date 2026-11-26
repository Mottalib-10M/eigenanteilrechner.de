import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnbruecke-kosten', group: 'zahnersatz', order: 12, mini: 'zahnbruecke-kosten',
  related: ['zahnimplantate-kosten', 'zahnkrone-kosten', 'heil-und-kostenplan'], sources: ['sgb5_55', 'kzbv2026'],
  de: {
    slug: 'zahnbruecke-kosten', nav: 'Zahnbrücke', card: 'Befund 2.1 bis 2.4 und Verblendungen: der Festzuschuss Ihrer Brücke.',
    title: 'Zahnbrücke Kosten 2026: Festzuschuss je Lücke, Eigenanteil',
    description: 'Was kostet eine Zahnbrücke 2026? Festzuschuss nach Befund 2.1 bis 2.4 nach Lückengröße, Befund 2.7 je Verblendung, Bonusheft 70 oder 75 %: Ihr Anteil in Euro.',
    h1: 'Zahnbrücke: Festzuschuss nach Lückengröße',
    intro: 'Zahnbrücke Kosten 2026, nachgerechnet: Fehlende Zähne, sichtbare Verblendungen, Bonusheft und Planbetrag eintragen: der Rechner zieht den Zuschuss ab.',
    resume: (h) => `Bei einer Brücke richtet sich der Festzuschuss nach der Größe der Lücke, nicht nach der Zahl der Brückenglieder. Fehlt ein Zahn zwischen zwei eigenen Zähnen, gilt Befund 2.1: ${h.eur2(h.M.festzuschuss('2.1', 0))} ohne Bonus, ${h.eur2(h.M.festzuschuss('2.1', 2))} mit zehn Jahren Bonusheft. Bei zwei nebeneinander fehlenden Zähnen ist es 2.2, bei drei 2.3, bei vier fehlenden Frontzähnen 2.4. Im sichtbaren Bereich kommt je verblendetem Brückenglied der Befund 2.7 hinzu, ${h.eur2(h.M.festzuschuss('2.7', 0))} ohne Bonus. Alle Beträge gelten ab 1. Januar 2026. Ersetzen Sie die Lücke durch ein Implantat statt einer Brücke, bleibt der Festzuschuss gleich: die Kasse zahlt für den Befund, nicht für die gewählte Lösung. Ihr Eigenanteil ist der Gesamtbetrag des Heil- und Kostenplans minus dieser Summe. Der Rechner addiert Lücke und Verblendungen und zieht die Summe von Ihrem Planbetrag ab.`,
    faqs: (h) => [
      { q: 'Wie viel zahlt die Kasse für eine dreigliedrige Brücke?', a: `Eine dreigliedrige Brücke ersetzt meist einen fehlenden Zahn: Befund 2.1, also ${h.eur2(h.M.festzuschuss('2.1', 1))} mit fünf Jahren Bonusheft, plus 2.7 je sichtbarer Verblendung. Für Brückenanker im sichtbaren Bereich kann der Plan weitere Befunde ausweisen. Der Rechner addiert die Befunde, die Sie eintragen, und zieht sie vom Gesamtbetrag Ihres Plans ab.` },
      { q: 'Was gilt, wenn im selben Kiefer eine zweite Lücke angrenzt?', a: `Für eine angrenzende weitere Lücke mit einem fehlenden Zahn kommt Befund 2.5 hinzu: ${h.eur2(h.M.festzuschuss('2.5', 0))} ohne Bonus. Bei nicht parallelen Pfeilerzähnen gibt es je Lücke den Zuschlag 2.6. Welche Befunde vorliegen, entscheidet die Praxis bei der Planung; sie stehen mit Nummer und Zahn im Heil- und Kostenplan. Prüfen Sie dort, ob jede Lücke einzeln aufgeführt ist.` },
      { q: 'Lohnt sich das Bonusheft bei einer Brücke?', a: `Bei Befund 2.1 bringt der Sprung von 60 auf 75 % ${h.eur2(h.M.festzuschuss('2.1', 2) - h.M.festzuschuss('2.1', 0))} mehr. Bei mehreren Befunden, etwa einer zweiten Lücke oder Verblendungen, wächst der Unterschied entsprechend. Den genauen Betrag für Ihre Jahre zeigt der Rechner auf der Seite zum Bonusheft.` },
    ],
    body: (h) => `<h2>Zahnbrücke Kosten: Die Befunde der Brücke</h2>
${h.table(['Befund', 'Lücke', '60 %', '75 %'], ['2.1', '2.2', '2.3', '2.4', '2.7'].map((n) => [n, h.M.befund(n).de, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 2))]), 'Festzuschüsse für Brücken, ab 1. Januar 2026', ['l', 'l', 'r', 'r'])}
<h2>Brücke oder Implantat</h2>
<p>Die Regelversorgung für eine Einzelzahnlücke ist die Brücke. Wählen Sie stattdessen ein Implantat, ist das eine andersartige Versorgung: die Praxis rechnet privat ab und die Kasse erstattet den bewilligten Festzuschuss. Für die Kosten des Implantats siehe ${h.a('zahnimplantate-kosten', 'Zahnimplantat')}.</p>
<h2>Was der Plan zeigen muss</h2>
<p>Jeder Befund steht mit Nummer und Zahnangabe im Plan. Prüfen Sie, ob die Zahl der Verblendungen stimmt und ob der Bonus eingetragen ist. Ob eine Brücke die richtige Lösung für Sie ist, sagt Ihnen Ihre Praxis, nicht diese Seite.</p>`,
  },
  en: {
    slug: 'dental-bridge-cost', nav: 'Dental bridge', card: 'Findings 2.1 to 2.4 and facings: the fixed subsidy for your bridge.',
    title: 'Dental bridge cost in Germany 2026: subsidy by gap size',
    description: 'What does a dental bridge cost in Germany in 2026? Fixed subsidy by findings 2.1 to 2.4 for the gap, 2.7 per facing, bonus booklet 70 or 75%: your share.',
    h1: 'Dental bridges in Germany: the subsidy follows the gap',
    intro: 'Dental bridge cost in Germany 2026, worked out: enter missing teeth, visible facings, bonus booklet and plan total: the calculator deducts the subsidy.',
    resume: (h) => `For a bridge, the German fixed subsidy follows the size of the gap, not the number of bridge units. With one tooth missing between two natural teeth, finding 2.1 applies: ${h.eur2(h.M.festzuschuss('2.1', 0))} with no bonus, ${h.eur2(h.M.festzuschuss('2.1', 2))} with ten years of bonus booklet. Two adjacent missing teeth are 2.2, three are 2.3, four missing front teeth 2.4. In the visible zone, finding 2.7 is added for each faced pontic, ${h.eur2(h.M.festzuschuss('2.7', 0))} with no bonus. All amounts apply from 1 January 2026. If you close the gap with an implant instead of a bridge, the subsidy stays the same: the insurer pays for the finding, not for the solution you choose. Your own share is the total of the treatment and cost plan minus that sum. The calculator adds the gap and the facings and deducts the sum from your plan total.`,
    faqs: (h) => [
      { q: 'How much does the insurer pay for a three-unit bridge?', a: `A three-unit bridge usually replaces one missing tooth: finding 2.1, so ${h.eur2(h.M.festzuschuss('2.1', 1))} with five years of bonus booklet, plus 2.7 for each visible facing. The plan may list further findings for abutments in the visible zone. The calculator adds up the findings you enter and deducts them from the total on your plan.` },
      { q: 'What if a second gap adjoins in the same jaw?', a: `An adjoining further gap with one missing tooth adds finding 2.5: ${h.eur2(h.M.festzuschuss('2.5', 0))} with no bonus. Non-parallel abutment teeth add the 2.6 supplement per gap. Which findings apply is decided by the practice when planning; they appear with number and tooth on the treatment and cost plan. Check there that each gap is listed separately.` },
      { q: 'Is the bonus booklet worth it for a bridge?', a: `For finding 2.1, going from 60 to 75% is worth ${h.eur2(h.M.festzuschuss('2.1', 2) - h.M.festzuschuss('2.1', 0))}. With several findings, such as a second gap or facings, the difference grows accordingly. The exact amount for your years is shown by the calculator on the bonus booklet page.` },
    ],
    body: (h) => `<h2>Dental bridge cost in Germany: bridge findings</h2>
${h.table(['Finding', 'Gap', '60%', '75%'], ['2.1', '2.2', '2.3', '2.4', '2.7'].map((n) => [n, h.M.befund(n).en, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 2))]), 'Subsidies for bridges, from 1 January 2026', ['l', 'l', 'r', 'r'])}
<h2>Bridge or implant</h2>
<p>Standard care for a single-tooth gap is a bridge. An implant instead is different-type care: the practice bills privately and the insurer refunds the approved subsidy. For implant costs see ${h.a('zahnimplantate-kosten', 'dental implant')}.</p>
<h2>What the plan must show</h2>
<p>Every finding appears on the plan with its number and the teeth concerned. Check the number of facings and that your bonus is entered. Whether a bridge is right for you is for your practice to say, not this page.</p>`,
  },
});
