import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnspange-erwachsene-kosten', group: 'zahnspange', order: 32, mini: 'zahnspange-erwachsene-kosten',
  related: ['aligner-kosten', 'zahnspange-kosten', 'gebuehrenordnung-zahnaerzte'], sources: ['sgb5_28', 'gozanl', 'goz5'],
  de: {
    slug: 'zahnspange-erwachsene-kosten', nav: 'Zahnspange Erwachsene', card: 'Umformung und Brackets nach GOZ für einen oder beide Kiefer: das Honorar als Erwachsener.',
    title: 'Zahnspange Erwachsene Kosten 2026: Honorar und Kasse',
    description: 'Zahnspange als Erwachsener 2026: Honorar nach GOZ für Kieferumformung und Brackets, ein oder beide Kiefer, und wann die Kasse bei schwerer Anomalie zahlt.',
    h1: 'Zahnspange als Erwachsener: Honorar und Kassenregel',
    intro: 'Zahnspange Erwachsene Kosten 2026, nachgerechnet: Umfang, Kiefer, Zahl der Brackets und Faktor: der Rechner zeigt das Honorar, das Sie in der Regel selbst zahlen.',
    resume: (h) => `Wer bei Beginn einer kieferorthopädischen Behandlung 18 oder älter ist, hat in der gesetzlichen Krankenversicherung grundsätzlich keinen Anspruch darauf. Die einzige Ausnahme sind schwere Kieferanomalien, deren Ausmaß eine kombinierte kieferchirurgische und kieferorthopädische Behandlung erfordert. Alle anderen Erwachsenen zahlen nach der Gebührenordnung für Zahnärzte. Das Kernhonorar ist die Umformung je Kiefer: bei mittlerem Umfang (GOZ 6040) ${h.eur2(h.M.goz('6040', 2.3))} beim 2,3-fachen Satz, für beide Kiefer ${h.eur2(h.M.goz('6040', 2.3, 2))}. Je geklebtem Bracket kommt Nummer 6100 hinzu, ${h.eur2(h.M.goz('6100', 2.3))}; bei 20 Brackets ${h.eur2(h.M.goz('6100', 2.3, 20))}. Die Retention am Ende ist in diesem Honorar enthalten; Diagnostik, Labor und Material stehen im Plan getrennt. Eine private Zusatzversicherung kann einen Teil tragen; ihre Bedingungen entscheiden. Der Rechner addiert Umformung und Brackets für einen oder beide Kiefer. So sehen Sie vor dem Gespräch mit der Praxis, welcher Betrag auf Sie zukommt.`,
    faqs: (h) => [
      { q: 'Zahlt die Krankenkasse eine Zahnspange für Erwachsene?', a: 'Nur bei schweren Kieferanomalien, die eine kombinierte kieferchirurgische und kieferorthopädische Behandlung erfordern. Sonst nicht. Ob eine solche Anomalie vorliegt, stellen Kieferorthopäde und Kieferchirurg fest. In allen anderen Fällen zahlen Erwachsene die Behandlung nach GOZ selbst. Der Rechner oben zeigt den Betrag für Ihren eigenen Fall in einem Schritt.' },
      { q: 'Was kostet eine feste Spange oben und unten mit 20 Brackets?', a: `Bei mittlerem Umfang und 2,3-fachem Satz ${h.eur2(h.M.goz('6040', 2.3, 2) + h.M.goz('6100', 2.3, 20))} Honorar, ohne Material, Labor und Diagnostik. Bei hohem Umfang oder einem höheren Faktor steigt der Betrag entsprechend; der Rechner zeigt jede Kombination. Die Umformung umfasst nach der GOZ alle geplanten Maßnahmen samt Retention für bis zu vier Jahre. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.` },
      { q: 'Kann ich die Kosten in Raten zahlen?', a: 'Das vereinbaren Sie mit der Praxis. Der Rechner zeigt den Gesamtbetrag des Honorars, auf den sich die Raten beziehen. Fragen Sie nach einem schriftlichen Zahlungsplan, der Gesamtbetrag, Raten und Laufzeit nennt. So vergleichen Sie zwei Angebote auf derselben Grundlage. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: (h) => `<h2>Zahnspange Erwachsene Kosten: Honorar je Umfang und Kiefer</h2>
${h.table(['Umfang', 'ein Kiefer', 'beide Kiefer'], [['gering', '6030'], ['mittel', '6040'], ['hoch', '6050']].map(([u, n]) => [`${u} (${n})`, h.eur2(h.M.goz(n, 2.3)), h.eur2(h.M.goz(n, 2.3, 2))]), 'GOZ beim 2,3-fachen Satz, ohne Brackets', ['l', 'r', 'r'])}
<h2>Brackets</h2>
${h.table(['Brackets', '2,3-fach', '3,5-fach'], [10, 20, 24, 28].map((n) => [n, h.eur2(h.M.goz('6100', 2.3, n)), h.eur2(h.M.goz('6100', 3.5, n))]), 'GOZ 6100, Eingliederung je Klebebracket', ['r', 'r', 'r'])}
<h2>Aligner statt Brackets</h2>
<p>Bei durchsichtigen Schienen rechnet die Praxis die Umformung ebenso nach Umfang ab; die Schienen selbst sind Labor- oder Materialkosten aus Ihrem Angebot. Den Vergleich rechnet ${h.a('aligner-kosten', 'Aligner')}.</p>`,
  },
  en: {
    slug: 'adult-braces-cost', nav: 'Adult braces', card: 'Reshaping and brackets under GOZ for one or both jaws: the adult fee.',
    title: 'Adult braces cost in Germany 2026: fees and insurance rule',
    description: 'Braces as an adult in Germany 2026: GOZ fees for jaw reshaping and brackets, one or both jaws, and when statutory insurance pays for a severe jaw anomaly.',
    h1: 'Braces as an adult in Germany: fees and the insurance rule',
    intro: 'Adult braces cost in Germany 2026, worked out: scope, jaws, number of brackets and multiplier: the calculator shows the fee you usually pay yourself.',
    resume: (h) => `If you are 18 or older when orthodontic treatment starts, German statutory health insurance as a rule gives you no entitlement to it. The only exception is a severe jaw anomaly whose extent requires combined jaw surgery and orthodontic treatment. All other adults pay under the dental fee scale (GOZ). The core fee is reshaping per jaw: at medium scope (GOZ 6040) ${h.eur2(h.M.goz('6040', 2.3))} at 2.3 times, ${h.eur2(h.M.goz('6040', 2.3, 2))} for both jaws. Each bonded bracket adds item 6100, ${h.eur2(h.M.goz('6100', 2.3))}; 20 brackets come to ${h.eur2(h.M.goz('6100', 2.3, 20))}. Retention at the end is included in this fee; diagnostics, lab work and material are listed separately on the plan. Private supplementary insurance may cover part; its terms decide. The calculator adds reshaping and brackets for one or both jaws. That way you know before talking to the practice what amount to expect.`,
    faqs: (h) => [
      { q: 'Does German statutory insurance pay for adult braces?', a: 'Only for severe jaw anomalies that require combined jaw surgery and orthodontic treatment. Otherwise not. Whether such an anomaly exists is established by the orthodontist and the jaw surgeon. In all other cases adults pay for treatment under GOZ themselves. The calculator above shows the amount for your own case in one step.' },
      { q: 'What do fixed braces top and bottom with 20 brackets cost?', a: `At medium scope and 2.3 times, ${h.eur2(h.M.goz('6040', 2.3, 2) + h.M.goz('6100', 2.3, 20))} in fees, excluding material, lab and diagnostics. With a large scope or a higher multiplier the amount rises accordingly; the calculator shows every combination. Under the GOZ, reshaping covers all planned measures including retention for up to four years. In the end, what binds is your insurer’s decision or the practice’s bill.` },
      { q: 'Can I pay in instalments?', a: 'That is agreed with the practice. The calculator shows the total fee the instalments relate to. Ask for a written payment plan stating the total, the instalments and the term. That way you compare two quotes on the same basis. The sources for every amount are linked at the bottom of this page.' },
    ],
    body: (h) => `<h2>Adult braces cost in Germany: fee by scope and jaw</h2>
${h.table(['Scope', 'one jaw', 'both jaws'], [['small', '6030'], ['medium', '6040'], ['large', '6050']].map(([u, n]) => [`${u} (${n})`, h.eur2(h.M.goz(n, 2.3)), h.eur2(h.M.goz(n, 2.3, 2))]), 'GOZ at 2.3 times, excluding brackets', ['l', 'r', 'r'])}
<h2>Brackets</h2>
${h.table(['Brackets', '2.3 ×', '3.5 ×'], [10, 20, 24, 28].map((n) => [n, h.eur2(h.M.goz('6100', 2.3, n)), h.eur2(h.M.goz('6100', 3.5, n))]), 'GOZ 6100, fitting per bonded bracket', ['r', 'r', 'r'])}
<h2>Aligners instead of brackets</h2>
<p>With clear aligners, the practice bills reshaping by scope in the same way; the aligners themselves are lab or material costs from your quote. The comparison is on ${h.a('aligner-kosten', 'aligners')}.</p>`,
  },
});
