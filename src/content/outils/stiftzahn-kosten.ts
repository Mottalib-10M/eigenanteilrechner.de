import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'stiftzahn-kosten', group: 'zahnersatz', order: 16, mini: 'stiftzahn-kosten',
  related: ['wurzelkanalbehandlung-kosten', 'zahnkrone-kosten', 'regelversorgung-zahnersatz'], sources: ['sgb5_55', 'kzbv2026'],
  de: {
    slug: 'stiftzahn-kosten', nav: 'Stiftzahn', card: 'Stiftaufbau 1.4 oder 1.5 plus Krone 1.1: Ihr Anteil am Stiftzahn.',
    title: 'Stiftzahn Kosten 2026: Festzuschuss für Stift und Krone',
    description: 'Was kostet ein Stiftzahn 2026? Stiftaufbau nach Befund 1.4 oder Befund 1.5, dazu die Krone nach Befund 1.1, mit Bonusheft: Ihr Eigenanteil in Euro, sofort.',
    h1: 'Stiftzahn: Festzuschuss für Aufbau und Krone',
    intro: 'Stiftzahn Kosten 2026, nachgerechnet: Art des Stifts, Bonusheft und Planbetrag: der Rechner addiert beide Befunde und zieht sie ab.',
    resume: (h) => `Ein Stiftzahn ist ein wurzelbehandelter Zahn, dessen Krone so zerstört ist, dass erst ein Stift im Wurzelkanal die neue Krone trägt. Die Kasse zahlt dafür zwei Festzuschüsse. Für den Aufbau gilt Befund 1.4 bei einem konfektionierten Stift (${h.eur2(h.M.festzuschuss('1.4', 0))} ohne Bonus) oder 1.5 bei einem im Labor gegossenen Stiftaufbau (${h.eur2(h.M.festzuschuss('1.5', 0))}). Für die Krone darauf kommt 1.1 hinzu, ${h.eur2(h.M.festzuschuss('1.1', 0))} ohne Bonus. Mit zehn Jahren Bonusheft ergeben konfektionierter Stift und Krone zusammen ${h.eur2(h.M.festzuschuss('1.4', 2) + h.M.festzuschuss('1.1', 2))}, Beträge ab 1. Januar 2026. Liegt der Zahn im sichtbaren Bereich, gibt es für die Verblendung zusätzlich 1.3. Die Wurzelbehandlung selbst wird getrennt abgerechnet und steht nicht im Heil- und Kostenplan für den Zahnersatz. Weist Ihr Plan andere Nummern aus, wählen Sie im Rechner den Stift, der dort steht, und vergleichen Sie die Summe mit dem eingetragenen Zuschuss.`,
    faqs: (h) => [
      { q: 'Welcher Stift ist bezuschusst, Glasfaser oder Metall?', a: 'Der Festzuschuss richtet sich nach dem Befund: 1.4 für einen konfektionierten, 1.5 für einen gegossenen Aufbau. Welcher Stift medizinisch passt, entscheidet die Praxis. Der Unterschied zwischen beiden Befunden liegt in der Herstellung: der gegossene Aufbau wird im Labor gefertigt. Ihr Plan nennt den Befund, den die Praxis gewählt hat.' },
      { q: 'Wie viel zahlt die Kasse für Stift und Krone mit fünf Jahren Bonus?', a: `Konfektioniert ${h.eur2(h.M.festzuschuss('1.4', 1) + h.M.festzuschuss('1.1', 1))}, gegossen ${h.eur2(h.M.festzuschuss('1.5', 1) + h.M.festzuschuss('1.1', 1))}. Ohne Bonusheft sind es jeweils die 60-Prozent-Beträge, mit zehn Jahren die 75-Prozent-Beträge. Liegt der Zahn im sichtbaren Bereich, kommt der Zuschuss für die Verblendung hinzu. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.` },
      { q: 'Zahle ich die Wurzelbehandlung vorher extra?', a: 'Für gesetzlich Versicherte ist die Wurzelbehandlung Kassenleistung, wenn die Bedingungen der Behandlungsrichtlinie erfüllt sind. Zusätzliche Verfahren werden privat vereinbart; siehe die Seite zur Wurzelbehandlung. Die Wurzelbehandlung steht nicht im Heil- und Kostenplan für die Krone, sondern wird getrennt abgerechnet. Den Honorarrahmen für Privatversicherte zeigt die Seite zur Wurzelbehandlung.' },
    ],
    body: (h) => `<h2>Stiftzahn Kosten: Die drei Befunde</h2>
${h.table(['Befund', 'Beschreibung', '60 %', '75 %', '100 %'], ['1.4', '1.5', '1.1', '1.3'].map((n) => [n, h.M.befund(n).de, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 2)), h.eur2(h.M.festzuschuss(n, 3))]), 'Festzuschüsse ab 1. Januar 2026', ['l', 'l', 'r', 'r', 'r'])}
<h2>Reihenfolge der Kosten</h2>
<p>Erst die ${h.a('wurzelkanalbehandlung-kosten', 'Wurzelbehandlung')}, dann der Aufbau, dann die Krone. Nur Aufbau und Krone stehen im Heil- und Kostenplan, und nur für sie gilt der Festzuschuss. Wählen Sie eine aufwendigere Krone, bleibt der Zuschuss gleich; die Mehrkosten tragen Sie.</p>
<h2>Hinweis</h2>
<p>Die Seite rechnet nur mit dem Befund, den Ihre Praxis einträgt. Ob ein Zahn mit Stift erhalten werden kann, beurteilt sie, nicht dieser Rechner.</p>`,
  },
  en: {
    slug: 'post-and-crown-cost', nav: 'Post and crown', card: 'Post 1.4 or 1.5 plus crown 1.1: your share of a post-retained crown.',
    title: 'Post and crown cost in Germany 2026: subsidy and your share',
    description: 'What does a post and crown cost in Germany in 2026? Subsidy for a prefabricated (1.4) or cast post and core (1.5) plus crown 1.1, bonus booklet: your own share.',
    h1: 'Post and crown cost in Germany: core and crown subsidy',
    intro: 'Post and crown cost in Germany 2026, worked out: type of post, bonus booklet and plan total: the calculator adds both findings and deducts them.',
    resume: (h) => `A post crown sits on a root-filled tooth so damaged that a post in the root canal has to carry the new crown. German statutory insurance pays two fixed subsidies for it. For the core, finding 1.4 applies with a prefabricated post (${h.eur2(h.M.festzuschuss('1.4', 0))} with no bonus) or 1.5 with a lab-cast post and core (${h.eur2(h.M.festzuschuss('1.5', 0))}). For the crown on top, 1.1 is added, ${h.eur2(h.M.festzuschuss('1.1', 0))} with no bonus. With ten years of bonus booklet, a prefabricated post and crown together come to ${h.eur2(h.M.festzuschuss('1.4', 2) + h.M.festzuschuss('1.1', 2))}, amounts from 1 January 2026. If the tooth is in the visible zone, 1.3 is added for the facing. The root-canal treatment itself is billed separately and is not part of the treatment and cost plan for the crown. If your plan shows other numbers, choose the post listed there and compare the total with the subsidy entered.`,
    faqs: (h) => [
      { q: 'Which post is subsidised, fibre or metal?', a: 'The subsidy follows the finding: 1.4 for a prefabricated, 1.5 for a cast core. Which post suits you medically is for the practice to decide. The difference between the two findings lies in how the core is made: a cast core is produced in the lab. Your plan names the finding the practice has chosen.' },
      { q: 'How much does the insurer pay for post and crown with a five-year bonus?', a: `Prefabricated ${h.eur2(h.M.festzuschuss('1.4', 1) + h.M.festzuschuss('1.1', 1))}, cast ${h.eur2(h.M.festzuschuss('1.5', 1) + h.M.festzuschuss('1.1', 1))}. Without a bonus booklet the 60 per cent amounts apply, with ten years the 75 per cent amounts. If the tooth is in the visible zone, the subsidy for the facing is added. In the end, what binds is your insurer’s decision or the practice’s bill.` },
      { q: 'Do I pay extra for the root-canal treatment first?', a: 'For statutory patients, root-canal treatment is covered when the conditions of the treatment guideline are met. Additional methods are agreed privately; see the root-canal page. Root-canal treatment is not on the treatment and cost plan for the crown but is billed separately. The fee range for private patients is shown on the root-canal page.' },
    ],
    body: (h) => `<h2>Post and crown cost in Germany: the three findings</h2>
${h.table(['Finding', 'Description', '60%', '75%', '100%'], ['1.4', '1.5', '1.1', '1.3'].map((n) => [n, h.M.befund(n).en, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 2)), h.eur2(h.M.festzuschuss(n, 3))]), 'Subsidies from 1 January 2026', ['l', 'l', 'r', 'r', 'r'])}
<h2>The order of costs</h2>
<p>First the ${h.a('wurzelkanalbehandlung-kosten', 'root-canal treatment')}, then the core, then the crown. Only core and crown appear on the treatment and cost plan, and only they receive the fixed subsidy. A more elaborate crown leaves the subsidy unchanged; you bear the extra cost.</p>
<h2>Note</h2>
<p>The page only works with the finding your practice enters. Whether a tooth can be saved with a post is for the practice to judge, not this calculator.</p>`,
  },
});
