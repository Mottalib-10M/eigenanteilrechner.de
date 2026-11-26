import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'vollprothese-ohne-bonusheft', group: 'zahnersatz', order: 15, mini: 'vollprothese-ohne-bonusheft',
  related: ['bonusheft', 'zahnprothese-kosten', 'zahnersatz-haertefall'], sources: ['sgb5_55', 'kzbv2026'],
  de: {
    slug: 'vollprothese-ohne-bonusheft', nav: 'Vollprothese', card: 'Was das fehlende Bonusheft bei einer Vollprothese in Euro kostet.',
    title: 'Vollprothese ohne Bonusheft 2026: Ihr Anteil bei 60 %',
    description: 'Vollprothese ohne Bonusheft: Festzuschuss 4.2 und 4.4 bei 60 % statt 70 oder 75 %, Metallbasis, beide Kiefer. Was Ihnen ohne Heft bleibt und was Sie verlieren.',
    h1: 'Vollprothese ohne Bonusheft: was Sie das kostet',
    intro: 'Vollprothese ohne Bonusheft 2026, nachgerechnet: Kiefer, Metallbasis und Planbetrag: der Rechner zeigt Ihren Anteil bei 60, 70 und 75 %.',
    resume: (h) => `Für eine Vollprothese zahlt die Kasse den Festzuschuss des Befunds 4.2 (zahnloser Oberkiefer) oder 4.4 (zahnloser Unterkiefer). Ohne Bonusheft sind das 60 % der Regelversorgung: ${h.eur2(h.M.festzuschuss('4.2', 0))} für den Oberkiefer und ${h.eur2(h.M.festzuschuss('4.4', 0))} für den Unterkiefer, ab 1. Januar 2026. Mit fünf Jahren lückenloser Untersuchung wären es ${h.eur2(h.M.festzuschuss('4.2', 1))} und ${h.eur2(h.M.festzuschuss('4.4', 1))}, mit zehn Jahren ${h.eur2(h.M.festzuschuss('4.2', 2))} und ${h.eur2(h.M.festzuschuss('4.4', 2))}. Bei zwei Vollprothesen kommt 4.9 für die Stützstiftregistrierung hinzu, bei einer Metallbasis 4.5 je Kiefer. Viele zahnlose Menschen gehen nicht mehr jährlich zum Zahnarzt und verlieren so den Bonus, obwohl das Gesetz die jährliche Untersuchung auch ohne Zähne verlangt. Wer ab jetzt jedes Jahr geht, hat in fünf Jahren wieder Anspruch auf 70 %. Der Rechner zeigt die drei Stufen nebeneinander, damit Sie sehen, was Ihnen das fehlende Heft in Euro kostet.`,
    faqs: (h) => [
      { q: 'Brauche ich ohne Zähne ein Bonusheft?', a: 'Ja. § 55 SGB V knüpft den Bonus an die jährliche Untersuchung, nicht an vorhandene Zähne. Ohne Nachweis gilt der Festzuschuss von 60 %. Wer zahnlos ist, sollte die Untersuchung deshalb trotzdem jedes Jahr wahrnehmen und eintragen lassen. Nach fünf lückenlosen Jahren gilt wieder der höhere Zuschuss von 70 Prozent.' },
      { q: 'Kann ich das Bonusheft nachträglich führen?', a: 'Nur mit Nachweisen der Praxis über tatsächlich erfolgte Untersuchungen. Lücken lassen sich nicht nachholen; das Jahr 2020 zählt nicht als Lücke. Fehlende Einträge kann die Praxis nur bestätigen, wenn die Untersuchung tatsächlich stattgefunden hat und in ihren Unterlagen steht. Fragen Sie auch frühere Praxen nach ihren Aufzeichnungen.' },
      { q: 'Was verliere ich ohne Bonusheft bei zwei Vollprothesen?', a: `Ohne Metallbasis rund ${h.eur(h.M.festzuschuss('4.2', 2) + h.M.festzuschuss('4.4', 2) + h.M.festzuschuss('4.9', 2) - h.M.festzuschuss('4.2', 0) - h.M.festzuschuss('4.4', 0) - h.M.festzuschuss('4.9', 0))} gegenüber zehn Jahren Bonusheft. Mit Metallbasis wächst der Unterschied um den Zuschlag 4.5 je Kiefer. Der Rechner zeigt die drei Stufen für Ihren Fall nebeneinander. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.` },
    ],
    body: (h) => `<h2>Vollprothese ohne Bonusheft: Die Befunde der Vollprothese</h2>
${h.table(['Befund', 'Beschreibung', '60 %', '70 %', '75 %'], ['4.2', '4.4', '4.5', '4.9'].map((n) => [n, h.M.befund(n).de, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 1)), h.eur2(h.M.festzuschuss(n, 2))]), 'Festzuschüsse ab 1. Januar 2026', ['l', 'l', 'r', 'r', 'r'])}
<h2>Wenn das Einkommen niedrig ist</h2>
<p>Der ${h.a('zahnersatz-haertefall', 'Härtefall')} hängt nicht vom Bonusheft ab: unter der Einkommensgrenze zahlt die Kasse die Regelversorgung ganz, also 100 % statt 60 %. Wer knapp darüber liegt, erhält über die gleitende Regelung einen Teil dazu.</p>
<h2>Unterfütterung und Reparatur</h2>
<p>Auch spätere Arbeiten an der Prothese haben Festzuschüsse, etwa 6.7 für die Unterfütterung einer Vollprothese je Kiefer: ${h.eur2(h.M.festzuschuss('6.7', 0))} ohne Bonus. Hier zählt das Bonusheft ebenso.</p>`,
  },
  en: {
    slug: 'full-denture-without-bonus-booklet', nav: 'Full denture', card: 'What a missing bonus booklet costs in euros on a full denture.',
    title: 'Full denture without bonus booklet in Germany: 60% subsidy',
    description: 'Full denture in Germany without a bonus booklet: subsidy 4.2 and 4.4 at 60% instead of 70 or 75%, metal base, both jaws. What is left to you and what you lose.',
    h1: 'Full denture without a bonus booklet: what it costs you',
    intro: 'Full denture without bonus booklet in Germany 2026, worked out: jaws, metal base and plan total: the calculator shows your share at 60, 70 and 75%.',
    resume: (h) => `For a full denture, German statutory insurance pays the fixed subsidy for finding 4.2 (toothless upper jaw) or 4.4 (toothless lower jaw). Without a bonus booklet that is 60% of standard care: ${h.eur2(h.M.festzuschuss('4.2', 0))} for the upper and ${h.eur2(h.M.festzuschuss('4.4', 0))} for the lower jaw, from 1 January 2026. With five years of unbroken check-ups it would be ${h.eur2(h.M.festzuschuss('4.2', 1))} and ${h.eur2(h.M.festzuschuss('4.4', 1))}; with ten years ${h.eur2(h.M.festzuschuss('4.2', 2))} and ${h.eur2(h.M.festzuschuss('4.4', 2))}. With two full dentures, 4.9 is added for bearing-point registration, and with a metal base 4.5 per jaw. Many people without teeth stop seeing a dentist every year and lose the bonus, although the law still requires the yearly check-up. Going every year from now on restores the right to 70% after five years. The calculator shows the three levels side by side, so you can see in euros what the missing booklet costs you.`,
    faqs: (h) => [
      { q: 'Do I need a bonus booklet if I have no teeth?', a: 'Yes. Section 55 SGB V ties the bonus to the yearly check-up, not to having teeth. Without proof, the 60% subsidy applies. People without teeth should therefore still attend the check-up every year and have it entered. After five unbroken years, the higher 70 per cent subsidy applies again.' },
      { q: 'Can I fill in the bonus booklet afterwards?', a: 'Only with the practice’s records of check-ups that actually took place. Gaps cannot be made up; 2020 does not count as a gap. The practice can only confirm missing entries if the check-up actually took place and is in its records. Ask earlier practices for their records too.' },
      { q: 'What do I lose without a booklet on two full dentures?', a: `Without a metal base, about ${h.eur(h.M.festzuschuss('4.2', 2) + h.M.festzuschuss('4.4', 2) + h.M.festzuschuss('4.9', 2) - h.M.festzuschuss('4.2', 0) - h.M.festzuschuss('4.4', 0) - h.M.festzuschuss('4.9', 0))} compared with ten years of bonus booklet. With a metal base the difference grows by supplement 4.5 per jaw. The calculator shows the three levels for your case side by side. The sources for every amount are linked at the bottom of this page.` },
    ],
    body: (h) => `<h2>Full denture without bonus booklet in Germany: full-denture findings</h2>
${h.table(['Finding', 'Description', '60%', '70%', '75%'], ['4.2', '4.4', '4.5', '4.9'].map((n) => [n, h.M.befund(n).en, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 1)), h.eur2(h.M.festzuschuss(n, 2))]), 'Subsidies from 1 January 2026', ['l', 'l', 'r', 'r', 'r'])}
<h2>On a low income</h2>
<p>The ${h.a('zahnersatz-haertefall', 'hardship rule')} does not depend on the bonus booklet: below the income limit the insurer pays standard care in full, 100% instead of 60%. Just above it, the sliding scale adds part of the difference.</p>
<h2>Relining and repairs</h2>
<p>Later work on the denture also has fixed subsidies, such as 6.7 for relining a full denture per jaw: ${h.eur2(h.M.festzuschuss('6.7', 0))} with no bonus. The bonus booklet counts here too.</p>`,
  },
});
