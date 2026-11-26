import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnersatz-haertefall', group: 'regeln', order: 40, mini: 'zahnersatz-haertefall',
  related: ['bonusheft', 'regelversorgung-zahnersatz', 'heil-und-kostenplan'], sources: ['sgb5_55', 'sgb4_18', 'svbezgrv2026', 'bmas2027', 'kzbv2026'],
  de: {
    slug: 'zahnersatz-haertefall', nav: 'Härtefall', card: 'Einkommensgrenze 2026 und 2027, doppelter Festzuschuss, gleitende Regelung.',
    title: 'Zahnersatz Härtefall 2026: Einkommensgrenze und Zuschuss',
    description: 'Härtefall beim Zahnersatz 2026: Einkommensgrenze nach Haushaltsgröße, doppelter Festzuschuss, gleitende Regelung knapp darüber. Mit den Grenzen für 2027.',
    h1: 'Härtefall beim Zahnersatz: liegen Sie unter der Grenze?',
    intro: 'Zahnersatz Härtefall 2026, nachgerechnet: Bruttoeinnahmen des Haushalts, Personen und Sozialleistung: der Rechner prüft Härtefall und gleitende Regelung.',
    resume: (h) => `Wer ein geringes Einkommen hat, bekommt beim Zahnersatz zusätzlich zum Festzuschuss einen Betrag von 40 % der Regelversorgung: zusammen mit dem Festzuschuss von 60 % ist die Regelversorgung dann ganz bezahlt, höchstens bis zu den tatsächlichen Kosten. Als unzumutbar belastet gilt, wessen monatliche Bruttoeinnahmen zum Lebensunterhalt 40 % der Bezugsgröße nicht übersteigen: 2026 sind das ${h.eur2(h.M.haertefallGrenze(0))} für eine allein lebende Person. Für den ersten Angehörigen im gemeinsamen Haushalt kommen 15 %, für jeden weiteren 10 % der Bezugsgröße hinzu, für zwei Personen also ${h.eur2(h.M.haertefallGrenze(1))}. Ohne Einkommensprüfung gilt der Härtefall bei Bürgergeld, Grundsicherung, Hilfe zum Lebensunterhalt und Ausbildungsförderung wie BAföG, ebenso wenn das Sozialamt die Heimunterbringung trägt. Wer knapp über der Grenze liegt, bekommt über die gleitende Härtefallregelung zusätzlich den Betrag, um den der Festzuschuss ohne Bonus das Dreifache der Überschreitung übersteigt. Für 2027 nennt der Regierungsentwurf eine höhere Bezugsgröße; der Rechner zeigt sie als voraussichtlich.`,
    faqs: (h) => [
      { q: 'Wie hoch ist die Härtefallgrenze 2026 für ein Ehepaar?', a: `${h.eur2(h.M.haertefallGrenze(1))} brutto im Monat (40 % + 15 % der Bezugsgröße von ${h.eur(h.P.haertefall.bezugsgroesse['2026'].monat)}). Maßgeblich sind die monatlichen Bruttoeinnahmen zum Lebensunterhalt beider Partner. Für jedes weitere Familienmitglied im Haushalt steigt die Grenze um 10 Prozent der Bezugsgröße. Der Rechner oben zeigt den Betrag für Ihren eigenen Fall in einem Schritt.` },
      { q: 'Wie hoch ist die Grenze 2027?', a: `Nach dem Regierungsentwurf ${h.eur2(h.M.haertefallGrenze(0, '2027'))} für eine Person; die Zustimmung des Bundesrats stand bei unserer letzten Prüfung aus. Der Rechner zeigt diese Grenze als voraussichtlich, bis die Verordnung beschlossen ist. Für eine Behandlung, die 2026 beginnt, gelten die Werte von 2026.` },
      { q: 'Zählt das Einkommen des Partners mit?', a: 'Ja, es zählen die Bruttoeinnahmen zum Lebensunterhalt des Versicherten und der Angehörigen im gemeinsamen Haushalt; dafür steigt die Grenze je Angehörigem. Bestimmte Einnahmen zählen nicht mit, etwa Leistungen, die Schäden an Körper oder Gesundheit ausgleichen sollen. Welche Nachweise Ihre Kasse verlangt, erfahren Sie bei ihr.' },
    ],
    body: (h) => `<h2>Zahnersatz Härtefall: Grenzen nach Haushaltsgröße</h2>
${h.table(['Personen', '2026', '2027 (Entwurf)'], [0, 1, 2, 3, 4].map((n) => [String(n + 1), h.eur2(h.M.haertefallGrenze(n, '2026')), h.eur2(h.M.haertefallGrenze(n, '2027'))]), 'Monatliche Bruttoeinnahmen zum Lebensunterhalt', ['l', 'r', 'r'])}
<h2>Gleitende Härtefallregelung</h2>
<p>Liegt das Einkommen über der Grenze, rechnet die Kasse: Festzuschuss ohne Bonus minus das Dreifache des Betrags über der Grenze. Ist das Ergebnis positiv, zahlt sie es zusätzlich. Beispiel Befund 1.1, allein lebend, 1.650 € brutto: ${h.eur2(h.M.festzuschuss('1.1', 0))} − 3 × ${h.eur2(1650 - h.M.haertefallGrenze(0))} = ${h.eur2(h.M.haertefall({ einkommen: 1650, angehoerige: 0, leistung: false, nr: '1.1', anzahl: 1, rechnung: 900, stufe: 0 }).zusatz)} mehr. Ab ${h.eur2(h.M.gleitendBis(h.M.haertefallGrenze(0), h.M.festzuschuss('1.1', 0)))} entfällt der Zusatz für diesen Befund.</p>
<h2>Bonus und Härtefall</h2>
<p>Im vollen Härtefall spielt das Bonusheft keine Rolle: die Kasse zahlt 100 % der Regelversorgung. In der gleitenden Regelung lassen wir den Bonus neben dem Zusatz stehen und begrenzen die Summe auf die Regelversorgung; diese Auslegung folgt dem Gesetzestext, Ihre Kasse entscheidet im Bescheid.</p>
<h2>Antrag</h2>
<p>Den Härtefall beantragen Sie bei Ihrer Kasse mit dem Heil- und Kostenplan und den Einkommensnachweisen, vor Beginn der Behandlung.</p>`,
  },
  en: {
    slug: 'dentures-hardship-rule', nav: 'Hardship rule', card: 'Income limit 2026 and 2027, double subsidy, sliding scale.',
    title: 'Dentures hardship rule in Germany 2026: income limit',
    description: 'The hardship rule for dentures in Germany 2026: income limit by household size, double subsidy, the sliding scale just above it. With the 2027 limits.',
    h1: 'Hardship rule for dentures: are you below the limit?',
    intro: 'Dentures hardship rule in Germany 2026, worked out: household gross income, number of people and benefits: the calculator checks the hardship rule and the sliding scale.',
    resume: (h) => `On a low income, German statutory insurance adds to the fixed subsidy for dentures an amount of 40% of standard care: together with the 60% subsidy, standard care is then paid in full, never more than the actual cost. You count as unreasonably burdened if your monthly gross income for living expenses does not exceed 40% of the reference value: in 2026 that is ${h.eur2(h.M.haertefallGrenze(0))} for a person living alone. For the first dependant in the household 15% of the reference value is added, for each further one 10%, so ${h.eur2(h.M.haertefallGrenze(1))} for two people. Without an income test, the hardship rule applies to people receiving citizen’s income (Bürgergeld), basic income support, subsistence assistance or training grants such as BAföG, and when social assistance pays for residential care. Just above the limit, the sliding scale adds the amount by which the no-bonus subsidy exceeds three times the excess. For 2027 the government draft sets a higher reference value; the calculator shows it as expected.`,
    faqs: (h) => [
      { q: 'What is the 2026 hardship limit for a married couple?', a: `${h.eur2(h.M.haertefallGrenze(1))} gross a month (40% + 15% of the reference value of ${h.eur(h.P.haertefall.bezugsgroesse['2026'].monat)}). What counts is the monthly gross income for living expenses of both partners. For each further family member in the household the limit rises by 10 per cent of the reference value.` },
      { q: 'What is the limit for 2027?', a: `Under the government draft ${h.eur2(h.M.haertefallGrenze(0, '2027'))} for one person; Bundesrat approval was pending when we last checked. The calculator shows this limit as expected until the ordinance is adopted. For treatment starting in 2026, the 2026 values apply. In the end, what binds is your insurer’s decision or the practice’s bill.` },
      { q: 'Does my partner’s income count?', a: 'Yes: the gross income for living expenses of the insured person and the dependants in the household counts; the limit rises for each dependant. Some income does not count, such as benefits meant to compensate for harm to body or health. Your insurer will tell you which proof it requires.' },
    ],
    body: (h) => `<h2>Dentures hardship rule in Germany: limits by household size</h2>
${h.table(['People', '2026', '2027 (draft)'], [0, 1, 2, 3, 4].map((n) => [String(n + 1), h.eur2(h.M.haertefallGrenze(n, '2026')), h.eur2(h.M.haertefallGrenze(n, '2027'))]), 'Monthly gross income for living expenses', ['l', 'r', 'r'])}
<h2>Sliding scale</h2>
<p>If income is above the limit, the insurer works out: no-bonus subsidy minus three times the amount above the limit. If the result is positive, it pays that on top. Example finding 1.1, living alone, €1,650 gross: ${h.eur2(h.M.festzuschuss('1.1', 0))} − 3 × ${h.eur2(1650 - h.M.haertefallGrenze(0))} = ${h.eur2(h.M.haertefall({ einkommen: 1650, angehoerige: 0, leistung: false, nr: '1.1', anzahl: 1, rechnung: 900, stufe: 0 }).zusatz)} extra. From ${h.eur2(h.M.gleitendBis(h.M.haertefallGrenze(0), h.M.festzuschuss('1.1', 0)))} the extra disappears for this finding.</p>
<h2>Bonus and hardship</h2>
<p>Under the full hardship rule the bonus booklet plays no part: the insurer pays 100% of standard care. In the sliding scale we keep the bonus alongside the extra and cap the total at standard care; this reading follows the statute, and your insurer decides in its notice.</p>
<h2>Applying</h2>
<p>Apply to your insurer with the treatment and cost plan and proof of income, before treatment starts.</p>`,
  },
});
