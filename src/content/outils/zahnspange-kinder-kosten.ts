import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnspange-kinder-kosten', group: 'zahnspange', order: 31, mini: 'zahnspange-kinder-kosten',
  related: ['zahnspange-kosten', 'aligner-kosten', 'zahnspange-erwachsene-kosten'], sources: ['sgb5_29', 'sgb5_28'],
  de: {
    slug: 'zahnspange-kinder-kosten', nav: 'Zahnspange Kind', card: '20 oder 10 % Eigenanteil, Rückzahlung am Ende, Mehrleistungen: was Eltern zahlen.',
    title: 'Zahnspange Kinder Kosten 2026: Eigenanteil und Rückzahlung',
    description: 'Zahnspange beim Kind 2026: 20 % Eigenanteil, 10 % für das zweite Kind, Rückzahlung nach Abschluss, Mehrleistungen selbst zahlen. Was Sie vorstrecken müssen.',
    h1: 'Zahnspange beim Kind: was Eltern zahlen',
    intro: 'Zahnspange Kinder Kosten 2026, nachgerechnet: Kassenleistung laut Plan, Geschwister in Behandlung und vereinbarte Mehrleistungen: der Rechner trennt Vorleistung und endgültige Kosten.',
    resume: (h) => `Bei Kindern und Jugendlichen, die zu Beginn der Behandlung noch nicht 18 sind, übernimmt die gesetzliche Kasse die kieferorthopädische Behandlung, wenn die Fehlstellung Kauen, Beißen, Sprechen oder Atmen erheblich beeinträchtigt oder zu beeinträchtigen droht. Die Eltern zahlen während der Behandlung einen Anteil von ${h.pct(h.P.kfo.anteil)} der Kosten an die Praxis. Sind mindestens zwei Kinder unter 18 aus demselben Haushalt gleichzeitig in Behandlung, sinkt der Anteil für das zweite und jedes weitere Kind auf ${h.pct(h.P.kfo.anteil_weiteres_kind)}. Wird die Behandlung im geplanten, medizinisch erforderlichen Umfang abgeschlossen, zahlt die Kasse diesen Anteil zurück. Endgültig bei Ihnen bleiben nur die Mehrleistungen, die Sie zusätzlich wählen, etwa andere Brackets oder Bögen: dafür zahlt die Kasse den Preis der vergleichbaren Kassenleistung, die Mehrkosten tragen Sie. Bei Kassenleistungen von 4.000 € strecken Sie also ${h.eur(h.M.kfoKind({ kosten: 4000, weiteresKind: false, mehrleistungen: 0 }).anteil)} vor.`,
    faqs: (h) => [
      { q: 'Bekomme ich den Eigenanteil der Zahnspange zurück?', a: 'Ja, wenn die Behandlung im Umfang des Behandlungsplans abgeschlossen ist. Mehrleistungen werden nicht erstattet. Die Kasse zahlt den Anteil an Sie zurück, sobald die Praxis den Abschluss bestätigt. Bewahren Sie bis dahin alle Zahlungsnachweise auf, denn die Behandlung dauert oft mehrere Jahre.' },
      { q: 'Wie viel zahle ich für das zweite Kind?', a: `${h.pct(h.P.kfo.anteil_weiteres_kind)} statt ${h.pct(h.P.kfo.anteil)}, wenn beide Kinder unter 18 sind, im selben Haushalt leben und gleichzeitig in Behandlung sind. Für das erste Kind bleibt es bei 20 Prozent. Auch der ermäßigte Anteil wird nach erfolgreichem Abschluss zurückgezahlt, Mehrleistungen dagegen nicht.` },
      { q: 'Was passiert, wenn die Behandlung abgebrochen wird?', a: 'Dann ist die Bedingung für die Rückzahlung nicht erfüllt: sie setzt den Abschluss im geplanten Umfang voraus. Klären Sie bei einem Abbruch mit Ihrer Kasse, was mit dem bereits gezahlten Anteil geschieht. Der Rechner zeigt, welcher Betrag bis dahin vorgestreckt wurde.' },
    ],
    body: (h) => `<h2>Zahnspange Kinder Kosten: Beispiel nach Kosten</h2>
${h.table(['Kassenleistung', 'Anteil erstes Kind', 'Anteil weiteres Kind'], [2000, 3000, 4000, 5000].map((k) => [h.eur(k), h.eur(h.M.kfoKind({ kosten: k, weiteresKind: false, mehrleistungen: 0 }).anteil), h.eur(h.M.kfoKind({ kosten: k, weiteresKind: true, mehrleistungen: 0 }).anteil)]), 'Vorleistung während der Behandlung, rückzahlbar nach Abschluss', ['r', 'r', 'r'])}
<h2>Was nicht unter den Anteil fällt</h2>
<p>Konservierend-chirurgische und Röntgenleistungen im Zusammenhang mit der Behandlung zählen nicht zum Anteil von ${h.pct(h.P.kfo.anteil)}. Mehrleistungen, etwa ${h.a('aligner-kosten', 'Aligner')} statt einer festen Spange, bleiben ganz bei Ihnen, soweit sie die Kassenleistung übersteigen.</p>
<h2>Quittungen aufbewahren</h2>
<p>Die Kasse zahlt den Anteil nach Abschluss an Sie zurück; welche Nachweise sie dafür verlangt, sagt sie Ihnen. Bewahren Sie alle Zahlungsnachweise bis dahin auf.</p>`,
  },
  en: {
    slug: 'braces-for-children-cost', nav: 'Braces for children', card: '20 or 10% share, refund at the end, extras: what parents pay in Germany.',
    title: 'Braces for children in Germany 2026: share and refund',
    description: 'Braces for a child in Germany 2026: 20% share, 10% for the second child, refund on completion, extras paid yourself. What you pay up front and what stays.',
    h1: 'Braces for children in Germany: what parents pay',
    intro: 'Braces for children in Germany 2026, worked out: covered cost from the plan, siblings in treatment and agreed extras: the calculator separates the up-front share from the final cost.',
    resume: (h) => `For children and teenagers who are under 18 when treatment starts, German statutory insurance covers orthodontic treatment if the misalignment significantly impairs or threatens to impair chewing, biting, speaking or breathing. During treatment, parents pay a share of ${h.pct(h.P.kfo.anteil)} of the cost to the practice. If at least two children under 18 from the same household are in treatment at the same time, the share for the second and each further child falls to ${h.pct(h.P.kfo.anteil_weiteres_kind)}. If treatment is completed to the planned, medically necessary extent, the insurer refunds that share. Only the extras you choose on top, such as different brackets or wires, stay with you for good: the insurer pays the price of the comparable covered service and you bear the extra cost. With covered treatment of €4,000 you therefore pay ${h.eur(h.M.kfoKind({ kosten: 4000, weiteresKind: false, mehrleistungen: 0 }).anteil)} up front.`,
    faqs: (h) => [
      { q: 'Do I get the braces share back?', a: 'Yes, once treatment is completed to the extent of the treatment plan. Extras are not refunded. The insurer refunds the share to you once the practice confirms completion. Keep all proof of payment until then, as treatment often lasts several years.' },
      { q: 'How much do I pay for a second child?', a: `${h.pct(h.P.kfo.anteil_weiteres_kind)} instead of ${h.pct(h.P.kfo.anteil)}, when both children are under 18, live in the same household and are in treatment at the same time. For the first child it stays at 20 per cent. The reduced share is also refunded after successful completion; extras are not.` },
      { q: 'What if treatment is stopped early?', a: 'Then the condition for the refund is not met: it requires completion to the planned extent. If treatment stops early, ask your insurer what happens to the share already paid. The calculator shows how much was paid up front by then.' },
    ],
    body: (h) => `<h2>Braces for children in Germany: example by cost</h2>
${h.table(['Covered cost', 'Share, first child', 'Share, further child'], [2000, 3000, 4000, 5000].map((k) => [h.eur(k), h.eur(h.M.kfoKind({ kosten: k, weiteresKind: false, mehrleistungen: 0 }).anteil), h.eur(h.M.kfoKind({ kosten: k, weiteresKind: true, mehrleistungen: 0 }).anteil)]), 'Paid during treatment, refundable on completion', ['r', 'r', 'r'])}
<h2>What the share does not include</h2>
<p>Conservative, surgical and X-ray services linked to the treatment are outside the ${h.pct(h.P.kfo.anteil)} share. Extras such as ${h.a('aligner-kosten', 'aligners')} instead of fixed braces stay with you insofar as they exceed the covered service.</p>
<h2>Keep the receipts</h2>
<p>The insurer refunds the share to you after completion; it will tell you which proof it needs. Keep every proof of payment until then.</p>`,
  },
});
