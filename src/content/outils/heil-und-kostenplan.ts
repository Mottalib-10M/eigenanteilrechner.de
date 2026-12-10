import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'heil-und-kostenplan', group: 'regeln', order: 43, mini: 'heil-und-kostenplan',
  related: ['regelversorgung-zahnersatz', 'bonusheft', 'zahnersatz-haertefall'], sources: ['sgb5_87', 'sgb5_55', 'kzbv2026', 'bgbl2026_228'],
  de: {
    slug: 'heil-und-kostenplan', nav: 'Heil- und Kostenplan', card: 'Gesamtsumme und Festzuschuss Ihres Plans gegen den erwarteten Betrag prüfen.',
    title: 'Heil- und Kostenplan prüfen 2026: Festzuschuss nachrechnen',
    description: 'Heil- und Kostenplan prüfen: Gesamtsumme und Festzuschuss Ihres Plans eintragen, mit dem Betrag für Befund und Bonus 2026 vergleichen, Fehler erkennen.',
    h1: 'Heil- und Kostenplan: stimmt der Festzuschuss?',
    intro: 'Heil- und Kostenplan prüfen 2026, nachgerechnet: Gesamtsumme und Festzuschuss vom Plan, Hauptbefund und Bonus: der Rechner zeigt Ihren Anteil und ob der Zuschuss passt.',
    resume: (h) => `Vor jeder Versorgung mit Zahnersatz erstellt der Vertragszahnarzt kostenfrei einen Heil- und Kostenplan. Er nennt den Befund, die Regelversorgung und die tatsächlich geplante Versorgung nach Art, Umfang und Kosten, außerdem den Herstellungsort des Zahnersatzes. Die Kasse prüft den Plan vor Beginn der Behandlung, kann ihn begutachten lassen und bewilligt den Festzuschuss für den ausgewiesenen Befund. Ihr Eigenanteil ist die Gesamtsumme minus diesem Festzuschuss. Der Rechner vergleicht den Zuschuss Ihres Plans mit dem, was die Tabelle 2026 für den Hauptbefund und Ihren Bonus erwarten lässt: für eine Krone (1.1) mit zehn Jahren Bonusheft sind das ${h.eur2(h.M.festzuschuss('1.1', 2))}. Weicht der Betrag ab, gibt es meist einen Grund: weitere Befunde im Plan, ein nicht eingetragener Bonus oder ein Härtefall. Fragen Sie nach, bevor Sie unterschreiben, und klären Sie mit Ihrer Kasse, wie lange die Bewilligung gilt.`,
    faqs: (h) => [
      { q: 'Kostet der Heil- und Kostenplan etwas?', a: 'Nein. Das Gesetz schreibt vor, dass der Vertragszahnarzt ihn vor Beginn der Behandlung kostenfrei erstellt. Er nennt den Befund, die Regelversorgung und die geplante Versorgung mit allen Kosten. Die Kasse prüft ihn und trägt den Festzuschuss ein, bevor die Behandlung beginnt.' },
      { q: 'Warum ist der Festzuschuss im Plan höher als erwartet?', a: 'Meist stehen mehrere Befunde im Plan, etwa 1.1 und 1.3 für eine verblendete Krone. Der Rechner prüft den Hauptbefund; weitere zählen dazu. Fehlt ein Bonus oder stimmt ein Befund nicht, sprechen Sie die Praxis oder die Kasse vor der Behandlung an. Danach lässt sich der Plan nur schwer ändern.' },
      { q: 'Kann ich nach der Bewilligung die Praxis wechseln?', a: 'Die Bewilligung gilt für den Befund. Ob ein neuer Plan nötig ist, sagt Ihnen Ihre Kasse. Holen Sie im Zweifel vorher eine Auskunft ein, damit der bewilligte Zuschuss nicht verloren geht. Der Rechner zeigt, welcher Betrag für Ihren Befund zu erwarten ist.' },
    ],
    body: (h) => `<h2>Heil- und Kostenplan prüfen: Was im Plan steht</h2>
<ul><li>Befund je Zahn oder Kiefer, mit Nummer aus der Festzuschuss-Richtlinie.</li><li>Regelversorgung und geplante Versorgung, mit Kosten für Honorar, Labor und Material.</li><li>Herstellungsort des Zahnersatzes.</li><li>Der Festzuschuss, den die Kasse einträgt.</li></ul>
<h2>Drei Zahlen prüfen</h2>
<p>Erstens: stimmt der Bonus? Fünf Jahre bringen ${h.pct(h.P.festzuschuss.stufen[1])}, zehn ${h.pct(h.P.festzuschuss.stufen[2])}; genehmigt die Kasse den Plan ab dem 1. Januar 2027, sind es ${h.pct(h.P.ab_2027.festzuschuss_stufen[1])} und ${h.pct(h.P.ab_2027.festzuschuss_stufen[2])}, ohne Bonus ${h.pct(h.P.ab_2027.festzuschuss_stufen[0])} (BGBl. 2026 I Nr. 228). Für einen bis 31.12.2026 genehmigten Plan bleiben die alten Sätze. Zweitens: sind alle Befunde aufgeführt, auch Verblendungen? Drittens: wie hoch sind die Laborkosten? Sie sind frei kalkuliert und lohnen den Vergleich mit einem zweiten Plan.</p>
<h2>Nach der Behandlung</h2>
<p>Die Praxis rechnet den bewilligten Festzuschuss mit der Kassenzahnärztlichen Vereinigung ab und stellt Ihnen den Rest in Rechnung, mit einer Kopie der Laborrechnung. Weicht die Rechnung vom Plan ab, fragen Sie nach dem Grund.</p>`,
  },
  en: {
    slug: 'treatment-cost-plan', nav: 'Treatment plan', card: 'Check the total and subsidy on your plan against the expected amount.',
    title: 'Treatment and cost plan Germany 2026: check your subsidy',
    description: 'Check your German treatment and cost plan: enter the total and the subsidy, compare with the 2026 amount for your finding and bonus, and spot any errors.',
    h1: 'Treatment and cost plan: is the subsidy right?',
    intro: 'Treatment and cost plan Germany 2026, worked out: total and subsidy from the plan, main finding and bonus: the calculator shows your share and whether the subsidy fits.',
    resume: (h) => `Before any denture work, the contract dentist in Germany draws up a treatment and cost plan (Heil- und Kostenplan, HKP) free of charge. It states the finding, standard care and the treatment actually planned by type, scope and cost, as well as where the denture will be made. The insurer checks the plan before treatment starts, may have it reviewed and approves the fixed subsidy for the finding shown. Your own share is the total minus that subsidy. The calculator compares the subsidy on your plan with what the 2026 table leads you to expect for the main finding and your bonus: for a crown (1.1) with ten years of bonus booklet, that is ${h.eur2(h.M.festzuschuss('1.1', 2))}. If the amount differs, there is usually a reason: more findings on the plan, a bonus not entered, or the hardship rule. Ask before you sign, and check with your insurer how long the approval remains valid.`,
    faqs: (h) => [
      { q: 'Do I pay for the treatment and cost plan?', a: 'No. The law requires the contract dentist to draw it up free of charge before treatment. It states the finding, standard care and the planned treatment with all costs. The insurer checks it and enters the subsidy before treatment begins. The calculator above shows the amount for your own case in one step.' },
      { q: 'Why is the subsidy on my plan higher than expected?', a: 'Usually several findings are listed, such as 1.1 and 1.3 for a faced crown. The calculator checks the main finding; others add up. If a bonus is missing or a finding looks wrong, raise it with the practice or the insurer before treatment. Afterwards the plan is hard to change.' },
      { q: 'Can I switch practice after approval?', a: 'The approval relates to the finding. Your insurer will tell you whether a new plan is needed. If in doubt, ask first so the approved subsidy is not lost. The calculator shows what amount to expect for your finding. The sources for every amount are linked at the bottom of this page.' },
    ],
    body: (h) => `<h2>Treatment and cost plan Germany: what the plan contains</h2>
<ul><li>The finding per tooth or jaw, numbered under the fixed-subsidy guideline.</li><li>Standard care and the planned treatment, with fee, lab and material costs.</li><li>Where the denture will be made.</li><li>The subsidy the insurer enters.</li></ul>
<h2>Three figures to check</h2>
<p>First: is the bonus right? Five years give ${h.pct(h.P.festzuschuss.stufen[1])}, ten give ${h.pct(h.P.festzuschuss.stufen[2])}; if the insurer approves the plan from 1 January 2027, it is ${h.pct(h.P.ab_2027.festzuschuss_stufen[1])} and ${h.pct(h.P.ab_2027.festzuschuss_stufen[2])}, with no bonus ${h.pct(h.P.ab_2027.festzuschuss_stufen[0])} (Federal Law Gazette 2026 I No. 228). A plan approved by 31 Dec 2026 keeps the old rates. Second: are all findings listed, including facings? Third: how high are the lab costs? They are priced freely and worth comparing with a second plan.</p>
<h2>After treatment</h2>
<p>The practice bills the approved subsidy to the regional dentists’ association and charges you the rest, with a copy of the lab invoice. If the bill differs from the plan, ask why.</p>`,
  },
});
