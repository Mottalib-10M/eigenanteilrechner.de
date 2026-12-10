/** Fabrique d'un mini « Befund(s) × bonus contre facture » pour les pages d'une prothèse précise. */
import type { MiniSpec, MiniInput } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, exemple, bonusInput, hkpInput, stufeLabel, QUELLE_FZ, ENSUITE_HKP, GO_HAERTE, type L } from './_kit';
export interface Teil { nr: string; anzahl: (v: Record<string, number>) => number }
export function fzSpec(l: L, o: { title: string; extra: MiniInput[]; rechnung: number; teile: (v: Record<string, number>) => Teil[]; details: string }): MiniSpec {
  return {
    title: o.title, cta: '', exemple: exemple(l), ensuite: ENSUITE_HKP(l),
    inputs: [...o.extra, bonusInput(l), hkpInput(l), { id: 'rechnung', label: T(l, 'Gesamtbetrag des Plans', 'Total of the plan'), def: o.rechnung, unit: '€', max: 100000 }],
    run: (v) => {
      const s = v.bonus as M.Stufe, neu = v.hkp === 1;
      const teile = o.teile(v).filter((t) => t.anzahl(v) > 0);
      const fz = Math.round(teile.reduce((a, t) => a + M.festzuschuss(t.nr, s, t.anzahl(v), neu), 0) * 100) / 100;
      const fz100 = teile.reduce((a, t) => a + M.festzuschuss(t.nr, 3, t.anzahl(v), neu), 0);
      return {
        head: [T(l, 'Sie zahlen selbst', 'You pay yourself'), eur(M.eigenanteil(v.rechnung, fz), l)],
        rows: [...teile.map((t): [string, string] => [`${T(l, 'Befund', 'Finding')} ${t.nr}${t.anzahl(v) > 1 ? ` × ${t.anzahl(v)}` : ''}`, eur2(M.festzuschuss(t.nr, s, t.anzahl(v), neu), l)]),
          [T(l, 'Kasse zahlt (Festzuschuss)', 'Insurer pays (subsidy)'), `${eur2(fz, l)} (${stufeLabel(s, l, neu)})`], [T(l, 'Bei geringem Einkommen (Härtefall) blieben', 'On a low income (hardship rule) you would pay'), eur(M.eigenanteil(v.rechnung, fz100), l)]],
        go: GO_HAERTE(l, M.haertefallGrenze(0)),
        details: o.details, sources: QUELLE_FZ(l),
      };
    },
  };
}
