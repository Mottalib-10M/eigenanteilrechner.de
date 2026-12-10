import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'bonusheft', group: 'regeln', order: 41, mini: 'bonusheft',
  related: ['vollprothese-ohne-bonusheft', 'zahnersatz-haertefall', 'zahnkrone-kosten'], sources: ['sgb5_55', 'sgb5_22', 'kzbv2026', 'bgbl2026_228'],
  de: {
    slug: 'bonusheft', nav: 'Bonusheft', card: 'Jahre mit Untersuchung → 70 oder 75 % und der Betrag, den Ihr Heft wert ist.',
    title: 'Bonusheft Zahnarzt 2026: 70 oder 75 %, was es in Euro bringt',
    description: 'Bonusheft beim Zahnarzt 2026: fünf Jahre bringen 70 %, zehn Jahre 75 % Festzuschuss, eine Lücke kann die Kasse verzeihen. Was Ihr Heft in Euro wert ist.',
    h1: 'Bonusheft: was es für Ihren Zahnersatz wert ist',
    intro: 'Bonusheft Zahnarzt 2026, nachgerechnet: Jahre mit Untersuchung, eine mögliche Lücke und der geplante Befund: der Rechner zeigt Ihren Prozentsatz und den Betrag in Euro.',
    resume: (h) => `Das Bonusheft belegt Ihre Vorsorgeuntersuchungen beim Zahnarzt und erhöht den Festzuschuss für Zahnersatz. Ohne Nachweis zahlt die Kasse 60 % der Regelversorgung. Waren Sie in den fünf Jahren vor Behandlungsbeginn ab 18 einmal in jedem Kalenderjahr, als Kind oder Jugendlicher in jedem Kalenderhalbjahr, zur Untersuchung und lässt Ihr Gebiss regelmäßige Pflege erkennen, steigt er auf 70 %. Nach zehn Kalenderjahren ohne Unterbrechung sind es 75 %. Das Jahr 2020 zählt nicht als Lücke. Bei einer einzigen Unterbrechung in zehn Jahren kann die Kasse in begründeten Ausnahmefällen trotzdem 75 % gewähren; einen Anspruch darauf gibt es nicht. Für eine Brücke mit einem fehlenden Zahn (Befund 2.1) bedeutet das 2026: ${h.eur2(h.M.festzuschuss('2.1', 0))} ohne, ${h.eur2(h.M.festzuschuss('2.1', 1))} mit fünf und ${h.eur2(h.M.festzuschuss('2.1', 2))} mit zehn Jahren Bonusheft, also ${h.eur2(h.M.festzuschuss('2.1', 2) - h.M.festzuschuss('2.1', 0))} Unterschied. Für Pläne, die die Kasse ab dem 1. Januar 2027 genehmigt, senkt das Gesetz die Stufen auf 50, 60 und 65 % (BGBl. 2026 I Nr. 228); der Abstand von 15 Prozentpunkten zwischen ohne und mit zehn Jahren Bonusheft bleibt.`,
    faqs: (h) => [
      { q: 'Gibt es 80 % mit dem Bonusheft?', a: 'Nein. Höchstens 75 %; mehr gibt es nur im Härtefall, dann 100 % der Regelversorgung. Für den Festzuschuss zählt also nicht die Höhe Ihrer Rechnung, sondern der Befund und Ihre Bonusstufe. Der Rechner zeigt für Ihren Befund, was jede Stufe in Euro bedeutet.' },
      { q: 'Was passiert, wenn ich ein Jahr verpasst habe?', a: 'Nach zehn Jahren mit einer einzigen Lücke haben Sie sicher 70 %; die Kasse kann 75 % gewähren, muss aber nicht. Das Jahr 2020 zählt nicht als Lücke. Ob die Kasse die Kann-Regel anwendet, entscheidet sie im Einzelfall. Fragen Sie vor Beginn der Behandlung nach, damit der Plan den richtigen Prozentsatz ausweist.' },
      { q: 'Ich habe mein Bonusheft verloren. Was nun?', a: 'Ihre Praxis kann die Untersuchungen aus ihren Unterlagen bestätigen. Fragen Sie auch frühere Praxen. Bewahren Sie das Bonusheft danach gut auf oder lassen Sie sich die Untersuchungen bei jeder Kontrolle eintragen. Ohne Nachweis gilt der Zuschuss von 60 Prozent. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: (h) => `<h2>Bonusheft Zahnarzt: Was der Bonus bei häufigen Befunden bringt</h2>
${h.table(['Befund', '60 %', '70 %', '75 %', 'Plus mit 10 Jahren'], ['1.1', '2.1', '3.1', '4.2'].map((n) => [`${n} ${h.M.befund(n).de}`, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 1)), h.eur2(h.M.festzuschuss(n, 2)), h.eur2(h.M.festzuschuss(n, 2) - h.M.festzuschuss(n, 0))]), 'Festzuschüsse ab 1. Januar 2026', ['l', 'r', 'r', 'r', 'r'])}
<h2>Kalenderjahr, nicht zwölf Monate</h2>
<p>Gezählt wird je Kalenderjahr. Eine Untersuchung im Januar und die nächste im Dezember des Folgejahres genügen. Entscheidend ist der Beginn der Behandlung: die fünf oder zehn Jahre davor müssen lückenlos sein.</p>
<h2>Im Härtefall</h2>
<p>Liegen Sie unter der Einkommensgrenze, zahlt die Kasse ohnehin 100 % der Regelversorgung; die Kann-Regel bei einer Lücke gilt dort nicht. Siehe ${h.a('zahnersatz-haertefall', 'Härtefall')}.</p>`,
  },
  en: {
    slug: 'bonus-booklet', nav: 'Bonus booklet', card: 'Years of check-ups → 70 or 75% and the amount your booklet is worth.',
    title: 'Bonus booklet (Bonusheft) Germany 2026: 70 or 75% in euros',
    description: 'The German dental bonus booklet 2026: five years give 70%, ten years 75% subsidy, and one gap may be excused. What your booklet is worth in euros for you.',
    h1: 'Bonus booklet: what it is worth for your dentures',
    intro: 'Bonus booklet 2026, worked out: years with a check-up, a possible gap and the planned finding: the calculator shows your rate and the amount in euros.',
    resume: (h) => `The bonus booklet (Bonusheft) records your dental check-ups and raises the German fixed subsidy for dentures. Without proof, the insurer pays 60% of standard care. If, in the five years before treatment, you saw a dentist once in every calendar year from age 18, or every calendar half-year as a child or teenager, and your teeth show regular care, it rises to 70%. After ten calendar years without a break it is 75%. A missed 2020 does not count as a gap. With a single break in ten years, the insurer may still grant 75% in justified exceptional cases; you have no right to it. For a bridge with one missing tooth (finding 2.1) that means, in 2026, ${h.eur2(h.M.festzuschuss('2.1', 0))} without, ${h.eur2(h.M.festzuschuss('2.1', 1))} with five and ${h.eur2(h.M.festzuschuss('2.1', 2))} with ten years of booklet, a difference of ${h.eur2(h.M.festzuschuss('2.1', 2) - h.M.festzuschuss('2.1', 0))}. For plans the insurer approves from 1 January 2027, the law lowers the steps to 50, 60 and 65% (Federal Law Gazette 2026 I No. 228); the 15-point gap between no bonus and ten years of booklet stays.`,
    faqs: (h) => [
      { q: 'Is there an 80% rate with the bonus booklet?', a: 'No. 75% at most; more is paid only under the hardship rule, then 100% of standard care. So the subsidy depends not on the size of your bill but on the finding and your bonus level. The calculator shows what each level means in euros for your finding.' },
      { q: 'What if I missed one year?', a: 'After ten years with a single gap you are sure of 70%; the insurer may grant 75% but does not have to. 2020 does not count as a gap. Whether the insurer applies the discretionary rule is decided case by case. Ask before treatment starts so that the plan shows the right percentage.' },
      { q: 'I lost my bonus booklet. What now?', a: 'Your practice can confirm the check-ups from its records. Ask earlier practices too. Keep the booklet safe afterwards, or have each check-up entered at every visit. Without proof, the 60 per cent subsidy applies. The sources for every amount are linked at the bottom of this page.' },
    ],
    body: (h) => `<h2>Bonus booklet: what the bonus adds for common findings</h2>
${h.table(['Finding', '60%', '70%', '75%', 'Gain with 10 years'], ['1.1', '2.1', '3.1', '4.2'].map((n) => [`${n} ${h.M.befund(n).en}`, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 1)), h.eur2(h.M.festzuschuss(n, 2)), h.eur2(h.M.festzuschuss(n, 2) - h.M.festzuschuss(n, 0))]), 'Subsidies from 1 January 2026', ['l', 'r', 'r', 'r', 'r'])}
<h2>Calendar year, not twelve months</h2>
<p>Counting is by calendar year. A check-up in January and the next in December of the following year are enough. What matters is the start of treatment: the five or ten years before it must be unbroken.</p>
<h2>Under the hardship rule</h2>
<p>Below the income limit the insurer pays 100% of standard care anyway; the discretionary rule for a gap does not apply there. See ${h.a('zahnersatz-haertefall', 'hardship rule')}.</p>`,
  },
});
