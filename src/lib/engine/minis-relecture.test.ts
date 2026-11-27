/** Relecture du 2026-11-26 : ce que les sources officielles ont fait corriger dans les mini-simulateurs. */
import { describe, it, expect } from 'vitest';
import * as M from './index';
import vollprothese from '../minis/vollprothese-ohne-bonusheft';
import zahnspange from '../minis/zahnspange-kosten';
import haertefall from '../minis/zahnersatz-haertefall';
import zahnersatz from '../minis/zahnersatz';

describe('minis corrigés à la relecture', () => {
  it('Vollprothese : le Befund 4.9 (seulement si nécessaire, KZBV 2026) n’est plus ajouté d’office', () => {
    const out = vollprothese('de').run({ kiefer: 2, metall: 0, rechnung: 3000 });
    const fz60 = M.festzuschuss('4.2', 0) + M.festzuschuss('4.4', 0);
    expect(out.head[1]).toContain(String(Math.round(3000 - fz60)).replace(/(\d)(\d{3})$/, '$1.$2'));
  });
  it('Zahnspange : sous 18 ans la caisse paie (part de 20 %), dès 18 ans honoraire GOZ 6040 par mâchoire', () => {
    expect(zahnspange('de').run({ alter: 1, faktor: 2.3 }).head[1]).toMatch(/^20/);
    expect(zahnspange('de').run({ alter: 2, faktor: 2.3 }).head[1]).toContain('271,65');
  });
  it('Härtefall gleitend : le résultat porte la mention « estimation, la caisse fixe le montant »', () => {
    const v = { einkommen: 1650, ang: 0, leistung: 1, jahr: 2026, befund: 0, bonus: 0, rechnung: 900 };
    expect(haertefall('de').run(v).alert).toMatch(/Bescheid/);
    expect(haertefall('de').run({ ...v, einkommen: 5000 }).alert).toBeUndefined();
  });
});

describe('reproches des testeurs du tour 01 (2026-11-27)', () => {
  it('Vollprothese 1.100 € : 524 € sans Bonusheft, et le Härtefall (139 €, comme sur sa page) dit et lié sous le résultat', () => {
    const out = vollprothese('de').run({ kiefer: 0, metall: 0, rechnung: 1100 });
    expect(out.head[1]).toContain('524');
    expect(out.note).toContain('139');
    expect(out.go?.[1]).toBe('/de/zahnersatz-haertefall/');
    const h = haertefall('de').run({ einkommen: 1450, ang: 0, leistung: 1, jahr: 2026, befund: M.BEFUNDE.findIndex((b) => b.nr === '4.2'), bonus: 0, rechnung: 1100 });
    expect(h.rows.find((r) => r[0] === 'Sie zahlen')?.[1]).toContain('139');
    expect(h.reponse).toMatch(/^Härtefall: Ja/);
  });
  it('Härtefall : prestation sociale « Ja » (2) = Härtefall quel que soit le revenu ; « Nein » (1) n’y suffit pas', () => {
    const v = { einkommen: 5000, ang: 0, jahr: 2026, befund: 0, bonus: 0, rechnung: 900 };
    expect(haertefall('de').run({ ...v, leistung: 2 }).reponse).toMatch(/Ja/);
    expect(haertefall('de').run({ ...v, leistung: 1 }).reponse).toMatch(/Nein/);
  });
  it('accueil : un seul Befund, dit sous le résultat, et lien vers le calcul à plusieurs Befunde', () => {
    const b = (nr: string) => M.BEFUNDE.findIndex((x) => x.nr === nr);
    expect(zahnersatz('de').run({ befund: b('1.1'), anzahl: 1, bonus: 0, rechnung: 750 }).go?.[1]).toBe('/de/zahnkrone-kosten/');
    expect(zahnersatz('en').run({ befund: b('2.1'), anzahl: 1, bonus: 0, rechnung: 750 }).go?.[1]).toBe('/en/dental-bridge-cost/');
    expect(zahnersatz('de').run({ befund: b('4.2'), anzahl: 1, bonus: 0, rechnung: 750 }).note).toMatch(/nur dieser eine Befund/);
  });
});
