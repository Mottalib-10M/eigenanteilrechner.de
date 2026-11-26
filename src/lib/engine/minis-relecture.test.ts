/** Relecture du 2026-11-26 : ce que les sources officielles ont fait corriger dans les mini-simulateurs. */
import { describe, it, expect } from 'vitest';
import * as M from './index';
import vollprothese from '../minis/vollprothese-ohne-bonusheft';
import zahnspange from '../minis/zahnspange-kosten';
import haertefall from '../minis/zahnersatz-haertefall';

describe('minis corrigés à la relecture', () => {
  it('Vollprothese : le Befund 4.9 (seulement si nécessaire, KZBV 2026) n’est plus ajouté d’office', () => {
    const out = vollprothese('de').run({ kiefer: 2, metall: 0, rechnung: 3000 });
    const fz60 = M.festzuschuss('4.2', 0) + M.festzuschuss('4.4', 0);
    expect(out.head[1]).toContain(String(Math.round(3000 - fz60)).replace(/(\d)(\d{3})$/, '$1.$2'));
  });
  it('Zahnspange : sous 18 ans la caisse paie (part de 20 %), dès 18 ans honoraire GOZ 6040 par mâchoire', () => {
    expect(zahnspange('de').run({ alter: 0, faktor: 2.3 }).head[1]).toMatch(/^20/);
    expect(zahnspange('de').run({ alter: 1, faktor: 2.3 }).head[1]).toContain('271,65');
  });
  it('Härtefall gleitend : le résultat porte la mention « estimation, la caisse fixe le montant »', () => {
    const v = { einkommen: 1650, ang: 0, leistung: 0, jahr: 2026, befund: 0, bonus: 0, rechnung: 900 };
    expect(haertefall('de').run(v).alert).toMatch(/Bescheid/);
    expect(haertefall('de').run({ ...v, einkommen: 5000 }).alert).toBeUndefined();
  });
});
