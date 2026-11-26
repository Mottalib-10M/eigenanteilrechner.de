import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnspange-kosten', group: 'zahnspange', order: 30, mini: 'zahnspange-kosten',
  related: ['zahnspange-kinder-kosten', 'zahnspange-erwachsene-kosten', 'aligner-kosten'], sources: ['gozanl', 'goz5', 'sgb5_29', 'sgb5_28'],
  de: {
    slug: 'zahnspange-kosten', nav: 'Zahnspange: wer zahlt', card: 'Unter 18 zahlt die Kasse, ab 18 zahlen Sie: Ihr Anteil oder das Honorar je Kiefer.',
    title: 'Zahnspange Kosten 2026: zahlt die Kasse oder zahlen Sie?',
    description: 'Zahnspange Kosten 2026: unter 18 zahlt die Kasse und Sie strecken 20 % vor, ab 18 zahlen Sie das Honorar je Kiefer selbst. Ihr Fall nach Alter in einem Schritt.',
    h1: 'Zahnspange: zahlt die Kasse oder zahlen Sie?',
    intro: 'Zahnspange Kosten 2026, nachgerechnet: Alter bei Behandlungsbeginn wählen: der Rechner sagt, wer zahlt, und zeigt Ihren Anteil oder das Honorar je Kiefer.',
    resume: (h) => `Wer die Zahnspange zahlt, entscheidet das Alter bei Behandlungsbeginn: unter ${h.P.kfo.alter_grenze} die Kasse, ab ${h.P.kfo.alter_grenze} in aller Regel Sie selbst. Das Kernhonorar einer kieferorthopädischen Behandlung ist nach der Gebührenordnung für Zahnärzte die Umformung eines Kiefers einschließlich Retention, je Kiefer und für die gesamte Behandlung. Die Höhe hängt vom Umfang ab: geringer Umfang (GOZ 6030, ${h.num(h.P.goz.nr['6030'])} Punkte) ${h.eur2(h.M.goz('6030', 2.3))}, mittlerer Umfang (6040, ${h.num(h.P.goz.nr['6040'])} Punkte) ${h.eur2(h.M.goz('6040', 2.3))} und hoher Umfang (6050, ${h.num(h.P.goz.nr['6050'])} Punkte) ${h.eur2(h.M.goz('6050', 2.3))}, jeweils beim 2,3-fachen Satz. Für beide Kiefer verdoppelt sich der Betrag. Hinzu kommen Diagnostik, Brackets, Bögen, Labor und Material. Bei Kindern und Jugendlichen unter 18 zahlt die Kasse bei medizinisch begründeten Fehlstellungen, mit einem Anteil von ${h.pct(h.P.kfo.anteil)} der Eltern, der nach Abschluss zurückkommt. Erwachsene zahlen selbst, außer bei schweren Kieferanomalien, die eine kombinierte kieferchirurgische und kieferorthopädische Behandlung erfordern. Den Umfang Ihrer Behandlung entnehmen Sie dem Behandlungsplan der Praxis.`,
    faqs: (h) => [
      { q: 'Wie wird der Umfang einer Zahnspange festgelegt?', a: 'Nach den Kriterien der GOZ: wie viele Zahngruppen bewegt werden, Ausmaß, Art und Richtung der Bewegung und zusätzliche Verankerung. Er steht im Behandlungsplan. Je mehr dieser Kriterien erfüllt sind, desto höher ist der Umfang und damit die Gebührennummer. Fragen Sie die Praxis, welcher Umfang in Ihrem Plan steht.' },
      { q: 'Was kostet eine Zahnspange für beide Kiefer bei mittlerem Umfang?', a: `Das Umformungshonorar beim 2,3-fachen Satz beträgt ${h.eur2(h.M.goz('6040', 2.3, 2))}, ohne Brackets, Material und Labor. Brackets werden zusätzlich je Stück berechnet, ebenso Diagnostik, Labor und Material. Für Kinder unter 18 mit behandlungsbedürftiger Fehlstellung zahlt die Kasse den größten Teil. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.` },
      { q: 'Wann zahlt die Kasse die Zahnspange?', a: 'Bei Versicherten unter 18 zu Behandlungsbeginn, wenn die Fehlstellung Kauen, Beißen, Sprechen oder Atmen erheblich beeinträchtigt oder zu beeinträchtigen droht. Erwachsene haben in der Regel keinen Anspruch, außer bei schweren Kieferanomalien, die eine kombinierte kieferchirurgische und kieferorthopädische Behandlung erfordern. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: (h) => `<h2>Zahnspange Kosten: Honorar je Umfang</h2>
${h.table(['GOZ', 'Umfang', '1,0-fach', '2,3-fach', '3,5-fach'], [['6030', 'gering'], ['6040', 'mittel'], ['6050', 'hoch']].map(([n, u]) => [n, u, h.eur2(h.M.goz(n, 1)), h.eur2(h.M.goz(n, 2.3)), h.eur2(h.M.goz(n, 3.5))]), 'Umformung eines Kiefers einschließlich Retention, je Kiefer', ['l', 'l', 'r', 'r', 'r'])}
<h2>Was zusätzlich auf der Rechnung steht</h2>
<p>Je Bracket kommt GOZ 6100 hinzu (${h.eur2(h.M.goz('6100', 2.3))} beim 2,3-fachen Satz); 20 Brackets ergeben ${h.eur2(h.M.goz('6100', 2.3, 20))}. Diagnostik, Modelle, Röntgen und Labor stehen mit eigenen Positionen.</p>
<h2>Kind oder Erwachsener</h2>
<p>Für Kinder rechnet der Rechner ${h.a('zahnspange-kinder-kosten', 'Zahnspange beim Kind')} den Anteil, den Sie vorstrecken; für Erwachsene zeigt ${h.a('zahnspange-erwachsene-kosten', 'Zahnspange für Erwachsene')} das volle Honorar mit Brackets.</p>`,
  },
  en: {
    slug: 'braces-cost', nav: 'Braces: who pays', card: 'Under 18 the insurer pays, from 18 you do: your share or the fee per jaw.',
    title: 'Braces cost in Germany 2026: insurer or you, who pays?',
    description: 'Braces cost in Germany 2026: under 18 the insurer pays and you advance 20%, from 18 you pay the fee per jaw yourself. Your case by age, in a single step.',
    h1: 'Braces in Germany: does the insurer pay, or do you?',
    intro: 'Braces cost in Germany 2026, worked out: choose the age when treatment starts: the calculator says who pays and shows your share or the fee per jaw.',
    resume: (h) => `Who pays for braces in Germany depends on age when treatment starts: under ${h.P.kfo.alter_grenze} the statutory insurer, from ${h.P.kfo.alter_grenze} as a rule you. Under the German dental fee scale (GOZ), the core fee for orthodontic treatment is reshaping one jaw including retention, per jaw and for the whole treatment. The amount depends on scope: small scope (GOZ 6030, ${h.num(h.P.goz.nr['6030'])} points) ${h.eur2(h.M.goz('6030', 2.3))}, medium scope (6040, ${h.num(h.P.goz.nr['6040'])} points) ${h.eur2(h.M.goz('6040', 2.3))} and large scope (6050, ${h.num(h.P.goz.nr['6050'])} points) ${h.eur2(h.M.goz('6050', 2.3))}, each at the usual 2.3 multiplier. For both jaws the amount doubles. Diagnostics, brackets, wires, lab and material are added. For children and teenagers under 18, statutory insurance pays for medically justified misalignments, with a ${h.pct(h.P.kfo.anteil)} parental share that is refunded at the end. Adults pay themselves, except for severe jaw anomalies requiring combined surgical and orthodontic treatment. Take the scope of your treatment from the practice’s treatment plan.`,
    faqs: (h) => [
      { q: 'How is the scope of treatment decided?', a: 'By the GOZ criteria: how many tooth groups are moved, the extent, type and direction of movement, and extra anchorage. It appears on the treatment plan. The more of these criteria are met, the larger the scope and the higher the fee item. Ask the practice which scope is on your plan.' },
      { q: 'What do braces for both jaws at medium scope cost?', a: `The reshaping fee at 2.3 times is ${h.eur2(h.M.goz('6040', 2.3, 2))}, excluding brackets, material and lab. Brackets are billed per piece on top, as are diagnostics, lab and material. For children under 18 with a misalignment that needs treatment, the insurer pays most of it.` },
      { q: 'When does statutory insurance pay for braces?', a: 'For patients under 18 at the start of treatment, when the misalignment significantly impairs or threatens to impair chewing, biting, speaking or breathing. Adults are usually not entitled, except for severe jaw anomalies that require combined jaw surgery and orthodontic treatment.' },
    ],
    body: (h) => `<h2>Braces cost in Germany: fee by scope</h2>
${h.table(['GOZ', 'Scope', '1.0 ×', '2.3 ×', '3.5 ×'], [['6030', 'small'], ['6040', 'medium'], ['6050', 'large']].map(([n, u]) => [n, u, h.eur2(h.M.goz(n, 1)), h.eur2(h.M.goz(n, 2.3)), h.eur2(h.M.goz(n, 3.5))]), 'Reshaping one jaw including retention, per jaw', ['l', 'l', 'r', 'r', 'r'])}
<h2>What else appears on the bill</h2>
<p>Each bracket adds GOZ 6100 (${h.eur2(h.M.goz('6100', 2.3))} at 2.3 times); 20 brackets come to ${h.eur2(h.M.goz('6100', 2.3, 20))}. Diagnostics, models, X-rays and lab work appear as separate items.</p>
<h2>Child or adult</h2>
<p>For children, ${h.a('zahnspange-kinder-kosten', 'braces for children')} works out the share you pay up front; for adults, ${h.a('zahnspange-erwachsene-kosten', 'braces for adults')} shows the full fee with brackets.</p>`,
  },
});
