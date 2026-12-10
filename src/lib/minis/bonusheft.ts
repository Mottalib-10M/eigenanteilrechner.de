/** Bonusheft : années → 60/70/75 % et € gagnés pour un Befund. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, exemple, yesNoOpts, hkpInput, befundOpts, befundIdx, stufeLabel, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was Ihr Bonusheft wert ist', 'What your bonus booklet is worth'), cta: '', exemple: exemple(l), ensuite: { texte: T(l, 'Gehen Sie ab 18 in jedem Kalenderjahr zur zahnärztlichen Untersuchung (unter 18: in jedem Kalenderhalbjahr) und lassen Sie sie im Bonusheft eintragen; nach fünf Jahren ohne Lücke gilt der Bonus von 70 %, nach zehn Jahren 75 %.', 'From 18, have a dental check-up in every calendar year (under 18: every half-year) and have it entered in the bonus booklet; after five years without a gap the 70% bonus applies, after ten years 75%.') },
  inputs: [
    { id: 'jahre', label: T(l, 'Jahre mit Untersuchung', 'Years with a check-up'), def: 10, max: 60 },
    { id: 'luecke', label: T(l, 'Eine einzige Lücke in den letzten 10 Jahren?', 'One single gap in the last 10 years?'), def: 0, options: yesNoOpts(l) },
    { id: 'befund', label: T(l, 'Geplanter Zahnersatz (Befund)', 'Planned work (finding)'), def: befundIdx('2.1'), options: befundOpts(l) },
    hkpInput(l),
  ],
  run: (v) => {
    const b = M.BEFUNDE[v.befund] ?? M.BEFUNDE[0];
    const r = M.bonusStufe(v.jahre, !!v.luecke), neu = v.hkp === 1;
    const fz = (s: M.Stufe) => M.festzuschuss(b.nr, s, 1, neu);
    return {
      head: [T(l, 'Ihr Festzuschuss', 'Your subsidy'), `${eur2(fz(r.stufe), l)} (${stufeLabel(r.stufe, l, neu)})`],
      rows: [[T(l, 'Mehr als ohne Bonusheft', 'More than without a booklet'), eur(fz(r.stufe) - fz(0), l)], [T(l, `Möglich mit Kulanz der Kasse (${neu ? '65' : '75'} %)`, `Possible at the insurer’s discretion (${neu ? '65' : '75'}%)`), r.kann75 ? eur2(fz(2), l) : T(l, 'trifft bei Ihnen nicht zu', 'does not apply to you')]],
      details: T(l, 'Ab 18 Jahren zählt eine Untersuchung je Kalenderjahr, von 6 bis 17 Jahren eine je Kalenderhalbjahr. Ein fehlendes Jahr 2020 schadet nicht.', 'From 18, one check-up per calendar year counts; from 6 to 17, one per calendar half-year. A missing 2020 does no harm.'),
      sources: T(l, '§ 55 Abs. 1 Satz 3 bis 8 und § 22 Abs. 1 SGB V; ab 1.1.2027 genehmigte Pläne: 50, 60 oder 65 % (BGBl. 2026 I Nr. 228).', 's. 55(1) sentences 3-8 and s. 22(1) SGB V; plans approved from 1 January 2027: 50, 60 or 65% (Federal Law Gazette 2026 I No. 228).'),
    };
  },
});
