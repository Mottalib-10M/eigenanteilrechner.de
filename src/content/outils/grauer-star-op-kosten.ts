import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'grauer-star-op-kosten', group: 'augen', order: 52, mini: 'grauer-star-op-kosten',
  related: ['augen-lasern-krankenkasse', 'mrt-kosten-privat', 'augen-lasern-kosten'], sources: ['sgb5_39', 'sgb5_61', 'bgbl2026_228', 'sgb5_33', 'goae5', 'goaeanl'],
  de: {
    slug: 'grauer-star-op-kosten', nav: 'Grauer Star', card: 'Kassenpatient: Zuzahlung und Linsenaufpreis; privat: GOÄ 1375 je Auge.',
    title: 'Grauer Star OP Kosten 2026: Zuzahlung, Linse, GOÄ-Honorar',
    description: 'Grauer-Star-OP 2026: für Kassenpatienten Zuzahlung im Krankenhaus und Aufpreis der Sonderlinse, für Selbstzahler GOÄ 1375 je Auge. Ihr Betrag berechnet.',
    h1: 'Grauer-Star-Operation: was Sie selbst zahlen',
    intro: 'Grauer Star OP Kosten 2026, nachgerechnet: Versicherung, Augen, Aufpreis einer Sonderlinse und Nächte im Krankenhaus: der Rechner zeigt Ihren Anteil.',
    resume: (h) => `Für gesetzlich Versicherte ist die Operation des Grauen Stars mit einer Standardlinse Kassenleistung. Selbst zahlen Sie zwei Dinge. Erstens die Zuzahlung bei einer Behandlung mit Übernachtung im Krankenhaus: ab 18 Jahren ${h.eur(h.P.zuzahlung.stationaer_tag)} je Kalendertag, ab 1. Januar 2027 ${h.eur(h.P.ab_2027.zuzahlung_stationaer_tag)} (GKV-Beitragssatzstabilisierungsgesetz), höchstens ${h.P.zuzahlung.max_tage} Tage im Kalenderjahr; ambulant fällt sie nicht an. Zweitens den Aufpreis, wenn Sie eine Linse wählen, die über das Notwendige hinausgeht, etwa eine Multifokal- oder torische Linse: die Mehrkosten tragen Sie, beschränkt auf die Kosten der Linse. Diesen Betrag nennt Ihnen die Praxis; Sie tippen ihn ein. Privat Versicherte und Selbstzahler erhalten eine Rechnung nach der Gebührenordnung für Ärzte: die Operation nach Nummer 1375 hat ${h.num(h.P.goae.nr['1375'])} Punkte, beim 2,3-fachen Satz ${h.eur2(h.M.goae('1375', 2.3))} je Auge, beim Höchstsatz 3,5 ${h.eur2(h.M.goae('1375', 3.5))}. Narkose, Voruntersuchungen, Nachsorge und die Linse als Auslage kommen hinzu.`,
    faqs: (h) => [
      { q: 'Muss ich als Kassenpatient für die Grauer-Star-OP zuzahlen?', a: `Nur bei stationärer Behandlung ${h.eur(h.P.zuzahlung.stationaer_tag)} je Tag (ab 1. Januar 2027: ${h.eur(h.P.ab_2027.zuzahlung_stationaer_tag)} je Kalendertag), und für eine gewählte Sonderlinse den Aufpreis. Die Operation mit Standardlinse zahlt die Kasse. Die Zuzahlung gilt ab 18 Jahren für höchstens 28 Tage im Kalenderjahr. Den Aufpreis der Sonderlinse nennt Ihnen die Praxis vorher; tragen Sie ihn im Rechner ein.` },
      { q: 'Was kostet die Operation privat für beide Augen?', a: `Das Honorar nach GOÄ 1375 beim 2,3-fachen Satz beträgt ${h.eur2(h.M.goae('1375', 2.3) * 2)}, ohne Narkose, Untersuchungen und Linse. Für beide Augen verdoppelt sich das Honorar. Liegt der Faktor über 2,3, muss die Rechnung den Grund nennen. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.` },
      { q: 'Was ist eine Sonderlinse?', a: 'Eine Linse, die mehr korrigiert als die Standardlinse, etwa für Nähe und Ferne oder eine Hornhautverkrümmung. Ob sie für Sie medizinisch sinnvoll ist, sagt Ihr Augenarzt. Der Aufpreis beschränkt sich auf die Mehrkosten der Linse selbst. Lassen Sie sich den Betrag vor der Operation schriftlich geben.' },
    ],
    body: (h) => `<h2>Grauer Star OP Kosten: Kassenpatient: Beispiel</h2>
${h.table(['Fall', 'Sie zahlen'], [['ambulant, Standardlinse, ein Auge', h.eur(h.M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 0, mehrkosten: 0 }).summe)], ['2 Tage stationär, Standardlinse', h.eur(h.M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 2, mehrkosten: 0 }).summe)], ['2 Tage stationär ab 1.1.2027, Standardlinse', h.eur(h.M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 2, mehrkosten: 0, ab2027: true }).summe)], ['ambulant, Aufpreis Linse 800 € je Auge, beide Augen', h.eur(h.M.grauerStar({ gkv: true, augen: 2, faktor: 2.3, tage: 0, mehrkosten: 800 }).summe)]], 'Zuzahlung und Mehrkosten, Beispielwerte', ['l', 'r'])}
<h2>Selbstzahler: Honorar nach GOÄ</h2>
${h.table(['Faktor', 'ein Auge', 'beide Augen'], [1, 1.8, 2.3, 3.5].map((f) => [h.num(f, 1), h.eur2(h.M.goae('1375', f)), h.eur2(h.M.goae('1375', f) * 2)]), 'GOÄ 1375, Punktwert 5,82873 Cent', ['l', 'r', 'r'])}
<h2>Hinweis</h2>
<p>Ob und wann operiert wird, entscheiden Sie mit Ihrem Augenarzt. Diese Seite rechnet nur die Kosten.</p>`,
  },
  en: {
    slug: 'cataract-surgery-cost', nav: 'Cataract', card: 'Statutory patient: co-payment and lens surcharge; private: GOÄ 1375 per eye.',
    title: 'Cataract surgery cost in Germany 2026: co-pay, lens, fee',
    description: 'Cataract surgery in Germany 2026: for statutory patients the hospital co-pay and premium-lens surcharge, for self-payers GOÄ 1375 per eye. Your amount.',
    h1: 'Cataract surgery in Germany: what you pay yourself',
    intro: 'Cataract surgery cost in Germany 2026, worked out: insurance, eyes, premium-lens surcharge and nights in hospital: the calculator shows your share.',
    resume: (h) => `For statutory patients in Germany, cataract surgery with a standard lens is a covered benefit. You pay two things yourself. First, the co-payment for treatment with an overnight hospital stay: from age 18, ${h.eur(h.P.zuzahlung.stationaer_tag)} per calendar day, ${h.eur(h.P.ab_2027.zuzahlung_stationaer_tag)} from 1 January 2027 (contribution stabilisation act), for at most ${h.P.zuzahlung.max_tage} days in a calendar year; there is none for outpatient surgery. Second, the surcharge if you choose a lens beyond what is necessary, such as a multifocal or toric lens: you bear the extra cost, limited to the cost of the lens. The practice tells you that figure; you type it in. Private patients and self-payers receive a bill under the physicians’ fee scale (GOÄ): the operation under item 1375 carries ${h.num(h.P.goae.nr['1375'])} points, ${h.eur2(h.M.goae('1375', 2.3))} per eye at 2.3 times, ${h.eur2(h.M.goae('1375', 3.5))} at the 3.5 maximum. Anaesthesia, examinations, aftercare and the lens as an expense come on top.`,
    faqs: (h) => [
      { q: 'Do statutory patients pay anything for cataract surgery?', a: `Only ${h.eur(h.P.zuzahlung.stationaer_tag)} a day for inpatient treatment (from 1 January 2027: ${h.eur(h.P.ab_2027.zuzahlung_stationaer_tag)} per calendar day), and the surcharge for a premium lens you choose. The insurer pays for surgery with a standard lens. The co-payment applies from age 18 for at most 28 days in a calendar year. The practice tells you the premium-lens surcharge in advance; enter it in the calculator.` },
      { q: 'What does private surgery on both eyes cost?', a: `The GOÄ 1375 fee at 2.3 times is ${h.eur2(h.M.goae('1375', 2.3) * 2)}, excluding anaesthesia, examinations and the lens. For both eyes the fee doubles. If the multiplier is above 2.3, the bill must give the reason. In the end, what binds is your insurer’s decision or the practice’s bill.` },
      { q: 'What is a premium lens?', a: 'A lens that corrects more than the standard one, for near and far vision or astigmatism. Whether it makes medical sense for you is for your eye doctor to say. The surcharge is limited to the extra cost of the lens itself. Ask for the amount in writing before surgery.' },
    ],
    body: (h) => `<h2>Cataract surgery cost in Germany: statutory patient: examples</h2>
${h.table(['Case', 'You pay'], [['outpatient, standard lens, one eye', h.eur(h.M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 0, mehrkosten: 0 }).summe)], ['2 days inpatient, standard lens', h.eur(h.M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 2, mehrkosten: 0 }).summe)], ['2 days inpatient from 1 Jan 2027, standard lens', h.eur(h.M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 2, mehrkosten: 0, ab2027: true }).summe)], ['outpatient, €800 lens surcharge per eye, both eyes', h.eur(h.M.grauerStar({ gkv: true, augen: 2, faktor: 2.3, tage: 0, mehrkosten: 800 }).summe)]], 'Co-payment and surcharge, sample values', ['l', 'r'])}
<h2>Self-payer: fee under GOÄ</h2>
${h.table(['Multiplier', 'one eye', 'both eyes'], [1, 1.8, 2.3, 3.5].map((f) => [h.num(f, 1), h.eur2(h.M.goae('1375', f)), h.eur2(h.M.goae('1375', f) * 2)]), 'GOÄ 1375, point value 5.82873 cents', ['l', 'r', 'r'])}
<h2>Note</h2>
<p>Whether and when to operate is for you and your eye doctor to decide. This page only works out the costs.</p>`,
  },
});
