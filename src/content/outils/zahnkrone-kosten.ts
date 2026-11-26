import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnkrone-kosten', group: 'zahnersatz', order: 11, mini: 'zahnkrone-kosten',
  related: ['stiftzahn-kosten', 'zahnbruecke-kosten', 'bonusheft'], sources: ['sgb5_55', 'kzbv2026', 'gozanl', 'goz5'],
  de: {
    slug: 'zahnkrone-kosten', nav: 'Zahnkrone', card: 'Festzuschuss 1.1 und 1.3 je Krone gegen Ihren Plan: was Sie für eine Krone zahlen.',
    title: 'Zahnkrone Kosten 2026: Festzuschuss und Ihr Eigenanteil',
    description: 'Was kostet eine Zahnkrone 2026 und was zahlt die Kasse? Befund 1.1 je Krone, Befund 1.3 für die Verblendung, Bonusheft: Ihr Eigenanteil, sofort berechnet.',
    h1: 'Zahnkrone: was die Kasse zahlt und was Sie zahlen',
    intro: 'Zahnkrone Kosten 2026, nachgerechnet: Zahl der Kronen, sichtbarer Bereich, Bonusheft und Planbetrag: der Rechner zeigt den Festzuschuss und Ihren Anteil.',
    resume: (h) => `Für eine Krone auf einem erhaltungswürdigen, aber weitgehend zerstörten Zahn zahlt die gesetzliche Kasse den Festzuschuss des Befunds 1.1: ${h.eur2(h.M.festzuschuss('1.1', 0))} ohne Bonusheft, ${h.eur2(h.M.festzuschuss('1.1', 1))} nach fünf und ${h.eur2(h.M.festzuschuss('1.1', 2))} nach zehn Jahren (Beträge ab 1. Januar 2026). Steht der Zahn im sichtbaren Bereich, also oben von 15 bis 25 und unten von 34 bis 44, kommt für die zahnfarbene Verblendung der Befund 1.3 hinzu, mit zehn Jahren Bonus ${h.eur2(h.M.festzuschuss('1.3', 2))}. Der Zuschuss hängt nicht vom Material ab: eine Metallkrone, eine verblendete Krone und eine Vollkeramikkrone erhalten für denselben Zahn denselben Betrag. Was Ihr Heil- und Kostenplan darüber ausweist, zahlen Sie selbst. Im Härtefall steigt der Zuschuss auf ${h.eur2(h.M.festzuschuss('1.1', 3))} für 1.1. Der Rechner zählt beide Befunde für Sie zusammen.`,
    faqs: (h) => [
      { q: 'Zahlt die Kasse mehr für eine Keramikkrone?', a: 'Nein. Der Festzuschuss richtet sich nach dem Befund, nicht nach dem Material. Die Mehrkosten einer aufwendigeren Krone tragen Sie. Ob Sie eine teurere Krone wählen, ist Ihre Entscheidung; die Kasse beteiligt sich in jedem Fall mit demselben Betrag. Vergleichen Sie deshalb vor allem den Laborpreis zwischen zwei Angeboten, denn dort liegen die größten Unterschiede.' },
      { q: 'Welche Zähne gelten als sichtbarer Bereich?', a: `Im Oberkiefer die Zähne 15 bis 25, im Unterkiefer 34 bis 44. Dort gibt es für die Verblendung zusätzlich Befund 1.3: ${h.eur2(h.M.festzuschuss('1.3', 0))} ohne Bonus. Für Zähne außerhalb dieses Bereichs gibt es keinen Zuschuss für die Verblendung, auch wenn Sie eine zahnfarbene Krone wählen. Die Zahnnummern stehen in Ihrem Heil- und Kostenplan neben jedem Befund.` },
      { q: 'Was kostet eine Vollkrone privat nach GOZ?', a: `Das Honorar der Vollkrone (GOZ 2210, ${h.num(h.P.goz.nr['2210'])} Punkte) beträgt beim 2,3-fachen Satz ${h.eur2(h.M.goz('2210', 2.3))}; Labor und Material kommen hinzu. Dazu kommen Labor- und Materialkosten, die frei kalkuliert sind und im Angebot getrennt stehen. Als gesetzlich Versicherter ziehen Sie von der Summe den Festzuschuss Ihres Befunds ab.` },
    ],
    body: (h) => `<h2>Zahnkrone Kosten: Zwei Befunde, ein Plan</h2>
<p>Im Heil- und Kostenplan steht je Zahn ein Befund. 1.1 ist die Krone selbst, 1.3 die Verblendung im sichtbaren Bereich. Sind drei Zähne zu überkronen, zählt 1.1 dreimal. Liegt einer davon im Bereich 15 bis 25 oder 34 bis 44, zählt 1.3 einmal.</p>
${h.table(['Befund', '60 %', '70 %', '75 %', '100 %'], ['1.1', '1.3'].map((n) => [n, ...[0, 1, 2, 3].map((s) => h.eur2(h.M.festzuschuss(n, s as 0)))]), 'Festzuschüsse je Krone, ab 1. Januar 2026', ['l', 'r', 'r', 'r', 'r'])}
<h2>Warum die Rechnung oft höher liegt</h2>
<p>Die Regelversorgung für 1.1 ist eine Metallkrone, im sichtbaren Bereich verblendet. Wählen Sie eine vollkeramische oder vollverblendete Krone im Seitenzahnbereich, ist das eine gleichartige Versorgung: die Kasse zahlt ihren Festzuschuss, die Praxis rechnet den Mehraufwand nach GOZ ab, und das Labor berechnet seine Arbeit zum tatsächlichen Preis. Das Honorar der Vollkrone nach GOZ 2210 reicht von ${h.eur2(h.M.goz('2210', 1))} beim einfachen bis ${h.eur2(h.M.goz('2210', 3.5))} beim Höchstsatz.</p>
<h2>Vor dem Ja</h2>
<p>Prüfen Sie, ob der Bonus im Plan eingetragen ist: fehlt er, fehlen bei einer Krone schnell ${h.eur2(h.M.festzuschuss('1.1', 2) - h.M.festzuschuss('1.1', 0))}. Ob eine Krone medizinisch nötig ist, entscheidet Ihre Praxis; diese Seite rechnet nur.</p>`,
  },
  en: {
    slug: 'dental-crown-cost', nav: 'Dental crown', card: 'Subsidies 1.1 and 1.3 per crown against your plan: what you pay for a crown.',
    title: 'Dental crown cost in Germany 2026: subsidy and your share',
    description: 'What does a dental crown cost in Germany in 2026 and what does the insurer pay? Subsidy 1.1 per crown, 1.3 for facings, bonus booklet: your own share.',
    h1: 'Dental crowns in Germany: what the insurer pays and what you pay',
    intro: 'Dental crown cost in Germany 2026, worked out: number of crowns, visible zone, bonus booklet and plan total: the calculator shows the subsidy and your share.',
    resume: (h) => `For a crown on a tooth worth keeping but largely destroyed, German statutory insurance pays the fixed subsidy for finding 1.1: ${h.eur2(h.M.festzuschuss('1.1', 0))} without a bonus booklet, ${h.eur2(h.M.festzuschuss('1.1', 1))} after five and ${h.eur2(h.M.festzuschuss('1.1', 2))} after ten years (amounts from 1 January 2026). If the tooth is in the visible zone, upper teeth 15 to 25 and lower teeth 34 to 44, finding 1.3 is added for a tooth-coloured facing, ${h.eur2(h.M.festzuschuss('1.3', 2))} with a ten-year bonus. The subsidy does not depend on the material: a metal crown, a faced crown and a full-ceramic crown on the same tooth all receive the same amount. Whatever your treatment and cost plan shows above that, you pay yourself. Under the hardship rule the subsidy rises to ${h.eur2(h.M.festzuschuss('1.1', 3))} for 1.1. The calculator adds both findings for you.`,
    faqs: (h) => [
      { q: 'Does the insurer pay more for a ceramic crown?', a: 'No. The subsidy follows the finding, not the material. You bear the extra cost of a more elaborate crown. Whether you choose a more expensive crown is up to you; the insurer contributes the same amount either way. When comparing two quotes, look mainly at the lab price, because that is where the largest differences are.' },
      { q: 'Which teeth count as the visible zone?', a: `Upper teeth 15 to 25 and lower teeth 34 to 44. There, finding 1.3 is added for the facing: ${h.eur2(h.M.festzuschuss('1.3', 0))} without a bonus. For teeth outside that zone there is no subsidy for the facing, even if you choose a tooth-coloured crown. The tooth numbers appear on your treatment and cost plan next to each finding.` },
      { q: 'What is the private fee for a full crown under GOZ?', a: `The fee for a full crown (GOZ 2210, ${h.num(h.P.goz.nr['2210'])} points) is ${h.eur2(h.M.goz('2210', 2.3))} at 2.3 times; lab and material are extra. Lab and material costs come on top; they are priced freely and listed separately on the quote. As a statutory patient you deduct the fixed subsidy for your finding from the total.` },
    ],
    body: (h) => `<h2>Dental crown cost in Germany: two findings, one plan</h2>
<p>The treatment and cost plan lists one finding per tooth. 1.1 is the crown itself, 1.3 the facing in the visible zone. With three teeth to crown, 1.1 counts three times. If one of them sits in zone 15 to 25 or 34 to 44, 1.3 counts once.</p>
${h.table(['Finding', '60%', '70%', '75%', '100%'], ['1.1', '1.3'].map((n) => [n, ...[0, 1, 2, 3].map((s) => h.eur2(h.M.festzuschuss(n, s as 0)))]), 'Subsidies per crown, from 1 January 2026', ['l', 'r', 'r', 'r', 'r'])}
<h2>Why the bill is often higher</h2>
<p>Standard care for 1.1 is a metal crown, faced in the visible zone. A full-ceramic or fully faced crown on a back tooth is same-type care: the insurer pays its subsidy, the practice bills the extra work under GOZ, and the lab charges its actual price. The GOZ 2210 fee for a full crown runs from ${h.eur2(h.M.goz('2210', 1))} at the single rate to ${h.eur2(h.M.goz('2210', 3.5))} at the maximum.</p>
<h2>Before you say yes</h2>
<p>Check that your bonus is entered on the plan: without it, one crown quickly loses ${h.eur2(h.M.festzuschuss('1.1', 2) - h.M.festzuschuss('1.1', 0))}. Whether a crown is medically needed is for your practice to decide; this page only does the sums.</p>`,
  },
});
