import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
/** Page ajoutée le 2026-12-10 (audit IV.8.4) : la baisse légale des taux au 1.1.2027 (BGBl. 2026 I Nr. 228). */
const NRS = ['1.1', '1.3', '2.1', '3.1', '4.2', '4.4', '4.6'];
const tabelle = (h: Helpers, de: boolean) => h.table(
  de ? ['Befund', 'bis 31.12.2026, ohne Bonus', 'ab 1.1.2027, ohne Bonus', 'bis 31.12.2026, 10 Jahre', 'ab 1.1.2027, 10 Jahre'] : ['Finding', 'by 31 Dec 2026, no bonus', 'from 1 Jan 2027, no bonus', 'by 31 Dec 2026, 10 years', 'from 1 Jan 2027, 10 years'],
  NRS.map((n) => [`${n} ${de ? h.M.befund(n).de : h.M.befund(n).en}`, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 0, 1, true)), h.eur2(h.M.festzuschuss(n, 2)), h.eur2(h.M.festzuschuss(n, 2, 1, true))]),
  de ? 'Festzuschuss je Befund nach Tag der Genehmigung; ab 2027 auf die Beträge 2026 gerechnet, bis der G-BA die Beträge 2027 beschließt' : 'Subsidy per finding by approval date; from 2027 worked out on the 2026 amounts until the Federal Joint Committee sets the 2027 amounts',
  ['l', 'r', 'r', 'r', 'r']);
const verlust = (h: Helpers) => h.M.festzuschuss('1.1', 0) - h.M.festzuschuss('1.1', 0, 1, true);
export default defineGuide({
  id: 'festzuschuss-2027', group: 'regeln', order: 39, mini: 'festzuschuss-2027',
  related: ['heil-und-kostenplan', 'regelversorgung-zahnersatz', 'zahnersatz-haertefall'], sources: ['bgbl2026_228', 'sgb5_55', 'kzbv2026', 'sgb5_87'],
  de: {
    slug: 'festzuschuss-2027', nav: 'Festzuschuss 2027', card: 'Ab 1.1.2027 genehmigte Pläne: 50, 60 oder 65 %. Was Sie verlieren und was vorher gilt.',
    title: 'Festzuschuss 2027: Kürzung auf 50, 60 und 65 % ab Januar',
    description: 'Festzuschuss 2027: Für Pläne, die ab 1.1.2027 genehmigt werden, zahlt die Kasse 50, 60 oder 65 %. Was Ihr Plan vorher und nachher bringt, in Euro berechnet.',
    h1: 'Festzuschuss 2027: was die Kürzung Sie kostet',
    intro: 'Festzuschuss 2027, nachgerechnet: Befund, Anzahl, Bonusheft und Gesamtbetrag des Plans eintragen: der Rechner zeigt Ihren Anteil mit Genehmigung vor und nach dem 1. Januar 2027.',
    resume: (h) => `Das GKV-Beitragssatzstabilisierungsgesetz vom 24. Juli 2026 (Bundesgesetzblatt 2026 I Nr. 228) senkt den Festzuschuss für Zahnersatz. Für Heil- und Kostenpläne, die die Krankenkasse ab dem 1. Januar 2027 genehmigt, zahlt sie ${h.pct(h.P.ab_2027.festzuschuss_stufen[0])} der Regelversorgung statt ${h.pct(h.P.festzuschuss.stufen[0])}, mit fünf Jahren Bonusheft ${h.pct(h.P.ab_2027.festzuschuss_stufen[1])} statt ${h.pct(h.P.festzuschuss.stufen[1])} und mit zehn Jahren ${h.pct(h.P.ab_2027.festzuschuss_stufen[2])} statt ${h.pct(h.P.festzuschuss.stufen[2])}. Im Härtefall kommen ${h.pct(h.P.ab_2027.haertefall_zusatz)} statt ${h.pct(h.P.haertefall.anteil)} hinzu, die Regelversorgung bleibt also ganz bezahlt. Entscheidend ist der Tag der Genehmigung, nicht der Beginn der Behandlung: Für alle vor dem 1. Januar 2027 bewilligten Festzuschüsse gilt das alte Recht (§ 55 Abs. 6 SGB V). Bei einer Krone (Befund 1.1) ohne Bonusheft sind das ${h.eur2(verlust(h))} weniger. Die Euro-Beträge je Befund für 2027 beschließt der Gemeinsame Bundesausschuss noch; bis dahin rechnet diese Seite die neuen Sätze auf die Beträge 2026.`,
    faqs: (h) => [
      { q: 'Gilt der alte Festzuschuss, wenn die Behandlung erst 2027 beginnt?', a: 'Ja, wenn die Kasse den Heil- und Kostenplan vor dem 1. Januar 2027 genehmigt hat. Das Gesetz knüpft an die Bewilligung an, nicht an den Behandlungsbeginn. Wie lange eine Genehmigung gültig bleibt, sagt Ihnen Ihre Kasse; fragen Sie nach, bevor Sie den Termin legen.' },
      { q: 'Wie viel verliere ich durch die Kürzung?', a: `Zehn Prozentpunkte der Regelversorgung, mit zehn Jahren Bonusheft ebenfalls zehn. Bei einer Krone (Befund 1.1) ohne Bonusheft sind das ${h.eur2(verlust(h))}, bei einer Brücke für eine Lücke (2.1) ${h.eur2(h.M.festzuschuss('2.1', 0) - h.M.festzuschuss('2.1', 0, 1, true))}. Der Rechner oben zeigt den Betrag für Ihren eigenen Plan, auch mit mehreren Zähnen.` },
      { q: 'Ändert sich etwas im Härtefall?', a: `Für Sie als Versicherten nicht: Die Kasse zahlt weiter die ganze Regelversorgung, ab 2027 als ${h.pct(h.P.ab_2027.festzuschuss_stufen[0])} Festzuschuss plus ${h.pct(h.P.ab_2027.haertefall_zusatz)}. Die Einkommensgrenze bleibt bei 40 Prozent der Bezugsgröße, die 2027 ${h.eur(h.P.haertefall.bezugsgroesse['2027'].monat)} im Monat beträgt. Knapp über der Grenze fällt der Zusatz kleiner aus, weil er vom niedrigeren Festzuschuss ausgeht.` },
    ],
    body: (h) => `<h2>Festzuschuss 2027: Beträge vor und nach der Kürzung</h2>
${tabelle(h, true)}
<h2>Was im Gesetz steht</h2>
<p>Artikel 1 Nummer 22 des Gesetzes fasst § 55 Absatz 1 SGB V neu: Die Festzuschüsse umfassen 50 Prozent der festgesetzten Beträge für die Regelversorgung, mit Bonus 60 oder 65 Prozent. Absatz 2 gibt im Härtefall zusätzlich 50 Prozent. Der neue Absatz 6 bestimmt, dass für alle vor dem 1. Januar 2027 bewilligten Festzuschüsse die alte Fassung gilt. Nach Artikel 8 Absatz 2 treten diese Änderungen am 1. Januar 2027 in Kraft. Quelle: ${h.src('bgbl2026_228', 'Bundesgesetzblatt 2026 I Nr. 228')}.</p>
<h2>Was Sie jetzt tun können</h2>
<p>Steht Zahnersatz an, lassen Sie den Heil- und Kostenplan erstellen und reichen ihn früh bei der Kasse ein; prüfen Sie ihn mit dem Rechner zum ${h.a('heil-und-kostenplan', 'Heil- und Kostenplan')}. Ob eine Behandlung medizinisch jetzt nötig ist, entscheidet Ihre Zahnärztin oder Ihr Zahnarzt, nicht der Stichtag.</p>`,
  },
  en: {
    slug: 'dental-subsidy-2027', nav: 'Subsidy 2027', card: 'Plans approved from 1 Jan 2027: 50, 60 or 65%. What you lose and what applies before.',
    title: 'Dental subsidy in Germany 2027: cut to 50, 60 and 65%',
    description: 'Dental subsidy in Germany 2027: for plans approved from 1 January 2027 the insurer pays 50, 60 or 65%. What your plan gets before and after, in euros.',
    h1: 'Dental subsidy 2027 in Germany: what the cut costs you',
    intro: 'Dental subsidy in Germany 2027, worked out: enter the finding, number, bonus booklet and plan total: the calculator shows your share with approval before and after 1 January 2027.',
    resume: (h) => `The statutory health insurance contribution stabilisation act of 24 July 2026 (Federal Law Gazette 2026 I No. 228) lowers the German fixed subsidy for dentures. For treatment and cost plans the insurer approves from 1 January 2027, it pays ${h.pct(h.P.ab_2027.festzuschuss_stufen[0])} of standard care instead of ${h.pct(h.P.festzuschuss.stufen[0])}, ${h.pct(h.P.ab_2027.festzuschuss_stufen[1])} instead of ${h.pct(h.P.festzuschuss.stufen[1])} with five years of bonus booklet and ${h.pct(h.P.ab_2027.festzuschuss_stufen[2])} instead of ${h.pct(h.P.festzuschuss.stufen[2])} with ten. Under the hardship rule ${h.pct(h.P.ab_2027.haertefall_zusatz)} is added instead of ${h.pct(h.P.haertefall.anteil)}, so standard care stays paid in full. What counts is the approval date, not the start of treatment: every subsidy approved before 1 January 2027 follows the old rules (s. 55(6) SGB V). For a crown (finding 1.1) with no bonus booklet that is ${h.eur2(verlust(h))} less. The Federal Joint Committee has yet to set the 2027 euro amounts per finding; until then this page applies the new rates to the 2026 amounts.`,
    faqs: (h) => [
      { q: 'Does the old subsidy apply if treatment only starts in 2027?', a: 'Yes, if your insurer approved the treatment and cost plan before 1 January 2027. The law looks at the approval, not at when treatment begins. Your insurer will tell you how long an approval stays valid; ask before you book the appointment.' },
      { q: 'How much do I lose through the cut?', a: `Ten percentage points of standard care, also ten with ten years of bonus booklet. For a crown (finding 1.1) with no bonus booklet that is ${h.eur2(verlust(h))}, for a bridge over one gap (2.1) ${h.eur2(h.M.festzuschuss('2.1', 0) - h.M.festzuschuss('2.1', 0, 1, true))}. The calculator above shows the amount for your plan.` },
      { q: 'Does anything change under the hardship rule?', a: `Not for you as the insured person: the insurer still pays standard care in full, from 2027 as a ${h.pct(h.P.ab_2027.festzuschuss_stufen[0])} subsidy plus ${h.pct(h.P.ab_2027.haertefall_zusatz)}. The income limit stays at 40 per cent of the reference value, which is ${h.eur(h.P.haertefall.bezugsgroesse['2027'].monat)} a month in 2027. Just above the limit the extra is smaller, because it starts from the lower subsidy.` },
    ],
    body: (h) => `<h2>Dental subsidy in Germany 2027: amounts before and after the cut</h2>
${tabelle(h, false)}
<h2>What the law says</h2>
<p>Article 1 no. 22 of the act rewrites s. 55(1) SGB V: the subsidies cover 50 per cent of the amounts set for standard care, 60 or 65 per cent with a bonus. Subsection 2 adds a further 50 per cent under the hardship rule. The new subsection 6 states that every subsidy approved before 1 January 2027 follows the old wording. Under article 8(2) these changes take effect on 1 January 2027. Source: ${h.src('bgbl2026_228', 'Federal Law Gazette 2026 I No. 228')}.</p>
<h2>What you can do now</h2>
<p>If you need dentures, have the treatment and cost plan drawn up and send it to your insurer early; check it with the ${h.a('heil-und-kostenplan', 'treatment plan calculator')}. Whether treatment is medically needed now is for your dentist to decide, not the cut-off date.</p>`,
  },
});
