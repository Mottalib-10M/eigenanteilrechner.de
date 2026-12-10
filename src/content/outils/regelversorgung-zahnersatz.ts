import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'regelversorgung-zahnersatz', group: 'regeln', order: 42, mini: 'regelversorgung-zahnersatz',
  related: ['heil-und-kostenplan', 'bonusheft', 'zahnersatz-haertefall'], sources: ['sgb5_55', 'sgb5_56', 'kzbv2026', 'kzbvseite', 'bgbl2026_228'],
  de: {
    slug: 'regelversorgung-zahnersatz', nav: 'Regelversorgung', card: 'Die vier Beträge jedes Befunds 2026: 60, 70, 75 und 100 %.',
    title: 'Regelversorgung Zahnersatz 2026: alle Beträge je Befund',
    description: 'Regelversorgung beim Zahnersatz 2026: für jeden Befund der Festzuschuss bei 60, 70, 75 und 100 %. Befund aus dem Heil- und Kostenplan wählen, ablesen.',
    h1: 'Regelversorgung: der Festzuschuss Ihres Befunds',
    intro: 'Regelversorgung Zahnersatz 2026, nachgerechnet: Befund aus dem Heil- und Kostenplan wählen: der Rechner zeigt die vier Beträge, die 2026 gelten.',
    resume: (h) => `Die Regelversorgung ist die Versorgung, die der Gemeinsame Bundesausschuss für einen bestimmten Befund als ausreichend, zweckmäßig und wirtschaftlich festgelegt hat, etwa eine Metallkrone für einen zerstörten Backenzahn oder eine Brücke für eine Einzelzahnlücke. Ihre durchschnittlichen Kosten bestimmen den Festzuschuss: die Kasse zahlt 60 % davon, mit Bonusheft 70 oder 75 %, im Härtefall 100 %. Die Beträge für jeden Befund veröffentlicht die Kassenzahnärztliche Bundesvereinigung; ab 1. Januar 2026 gibt es ${h.M.BEFUNDE.length} Befunde, von der Krone (1.1, Regelversorgung ${h.eur2(h.M.festzuschuss('1.1', 3))}) bis zur Wiederherstellung implantatgetragener Prothesen. Wählen Sie eine andere als die Regelversorgung, ändert sich der Zuschuss nicht, nur Ihr Eigenanteil. Den Befund mit Nummer finden Sie in Ihrem Heil- und Kostenplan; der Rechner zeigt die vier Beträge dazu. Die Beträge gelten bundesweit und für alle gesetzlichen Kassen gleich; sie hängen nicht von Ihrer Kasse oder Ihrem Wohnort ab.`,
    faqs: (h) => [
      { q: 'Was ist der Unterschied zwischen Regelversorgung und Festzuschuss?', a: 'Die Regelversorgung ist die Standardlösung für einen Befund mit festgelegten Kosten; der Festzuschuss ist der Anteil davon, den die Kasse zahlt: 60, 70, 75 oder 100 %. Wählen Sie mehr als die Regelversorgung, bleibt der Festzuschuss gleich, und Sie tragen die Mehrkosten. Der Rechner zeigt die vier Beträge für jeden Befund.' },
      { q: 'Wie viele Befunde gibt es?', a: `Die Tabelle ab 1. Januar 2026 enthält ${h.M.BEFUNDE.length} Befunde in sieben Gruppen. Gruppe 1 betrifft Kronen, Gruppe 2 Brücken, Gruppe 3 und 4 Prothesen, Gruppe 5 Interimsprothesen, Gruppe 6 Reparaturen und Gruppe 7 implantatgetragene Arbeiten. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.` },
      { q: 'Werden die Beträge jedes Jahr angepasst?', a: 'In der Regel zum Jahreswechsel. Für 2027 ändern sich zusätzlich die Sätze: Für Pläne, die die Kasse ab dem 1. Januar 2027 genehmigt, zahlt sie 50, 60 oder 65 % statt 60, 70 oder 75 %, im Härtefall weiter 100 % (BGBl. 2026 I Nr. 228); vorher genehmigte Pläne behalten die alten Sätze. Die Euro-Beträge je Befund für 2027 legt der Gemeinsame Bundesausschuss noch fest; bis dahin rechnet der Rechner die neuen Sätze auf die Beträge 2026 und sagt es.' },
    ],
    body: (h) => `<h2>Regelversorgung Zahnersatz: Die Gruppen der Befunde</h2>
${h.table(['Gruppe', 'Inhalt', 'Befunde'], [['1', 'Erhaltungswürdiger Zahn: Kronen, Stiftaufbauten'], ['2', 'Zahnbegrenzte Lücken: Brücken'], ['3', 'Lücken ohne Brückenmöglichkeit: Teilprothesen'], ['4', 'Restzahnbestand bis 3 Zähne und zahnlose Kiefer'], ['5', 'Interimsversorgung'], ['6', 'Wiederherstellung und Erweiterung'], ['7', 'Implantatgetragene Versorgung, Erneuerung und Wiederherstellung']].map(([g, t]) => [g, t, h.M.BEFUNDE.filter((b) => b.nr.startsWith(g + '.')).length]), 'Festzuschuss-Befunde ab 1. Januar 2026', ['l', 'l', 'r'])}
<h2>Gleichartig und andersartig</h2>
<p>Gleichartig ist eine Versorgung, die die Regelversorgung enthält und etwas hinzufügt, etwa eine vollverblendete statt einer Metallkrone. Andersartig ist eine andere Art der Versorgung, etwa ein Implantat statt einer Brücke. In beiden Fällen zahlt die Kasse den Festzuschuss des Befunds; den Rest tragen Sie.</p>
<h2>Alle Beträge</h2>
<p>Die vollständige Tabelle aller Befunde mit vier Beträgen steht auf der ${h.a('home', 'Startseite')}.</p>`,
  },
  en: {
    slug: 'standard-care-dentures', nav: 'Standard care', card: 'The four amounts for every finding in 2026: 60, 70, 75 and 100%.',
    title: 'Standard care for dentures in Germany 2026: every amount',
    description: 'Standard care for dentures in Germany 2026: the fixed subsidy for every finding at 60, 70, 75 and 100%. Pick the finding from your plan and read it off.',
    h1: 'Standard care for dentures in Germany: your subsidy',
    intro: 'Standard care for dentures in Germany 2026, worked out: pick the finding from your treatment and cost plan: the calculator shows the four amounts that apply in 2026.',
    resume: (h) => `Standard care (Regelversorgung) is the treatment the Federal Joint Committee has set as sufficient, appropriate and economical for a given finding, such as a metal crown for a destroyed back tooth or a bridge for a single-tooth gap. Its average cost sets the fixed subsidy: the insurer pays 60% of it, 70 or 75% with a bonus booklet, 100% under the hardship rule. The amounts for every finding are published by the National Association of Statutory Health Insurance Dentists; from 1 January 2026 there are ${h.M.BEFUNDE.length} findings, from the crown (1.1, standard care ${h.eur2(h.M.festzuschuss('1.1', 3))}) to restoring implant-supported dentures. If you choose something other than standard care, the subsidy does not change, only your own share. The numbered finding is on your treatment and cost plan; the calculator shows its four amounts. The amounts apply nationwide and are the same for every statutory insurer; they do not depend on your insurer or where you live.`,
    faqs: (h) => [
      { q: 'What is the difference between standard care and the fixed subsidy?', a: 'Standard care is the default solution for a finding, with a set cost; the fixed subsidy is the share of it the insurer pays: 60, 70, 75 or 100%. If you choose more than standard care, the subsidy stays the same and you bear the extra cost. The calculator shows the four amounts for every finding.' },
      { q: 'How many findings are there?', a: `The table from 1 January 2026 contains ${h.M.BEFUNDE.length} findings in seven groups. Group 1 covers crowns, group 2 bridges, groups 3 and 4 dentures, group 5 interim dentures, group 6 repairs and group 7 implant-supported work. In the end, what binds is your insurer’s decision or the practice’s bill.` },
      { q: 'Are the amounts updated every year?', a: 'Usually at the turn of the year. For 2027 the rates change as well: for plans the insurer approves from 1 January 2027 it pays 50, 60 or 65% instead of 60, 70 or 75%, still 100% under the hardship rule (Federal Law Gazette 2026 I No. 228); plans approved earlier keep the old rates. The Federal Joint Committee has yet to set the 2027 euro amounts per finding; until then the calculator applies the new rates to the 2026 amounts and says so.' },
    ],
    body: (h) => `<h2>Standard care for dentures in Germany: groups of findings</h2>
${h.table(['Group', 'Content', 'Findings'], [['1', 'Tooth worth keeping: crowns, post cores'], ['2', 'Gaps bounded by teeth: bridges'], ['3', 'Gaps a bridge cannot close: partial dentures'], ['4', 'Up to 3 remaining teeth and toothless jaws'], ['5', 'Interim dentures'], ['6', 'Repairs and extensions'], ['7', 'Implant-supported work: renewal and repair']].map(([g, t]) => [g, t, h.M.BEFUNDE.filter((b) => b.nr.startsWith(g + '.')).length]), 'Fixed-subsidy findings from 1 January 2026', ['l', 'l', 'r'])}
<h2>Same-type and different-type</h2>
<p>Same-type care contains standard care and adds something, such as a fully faced crown instead of a metal one. Different-type care is another kind of treatment, such as an implant instead of a bridge. In both cases the insurer pays the subsidy for the finding; you bear the rest.</p>
<h2>All amounts</h2>
<p>The full table of every finding with its four amounts is on the ${h.a('home', 'home page')}.</p>`,
  },
});
