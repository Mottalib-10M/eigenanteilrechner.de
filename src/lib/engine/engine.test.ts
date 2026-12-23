import { describe, it, expect } from 'vitest';
import * as M from './index';
import { P } from './params';

describe('Festzuschüsse 2026 (KZBV)', () => {
  it('48 Befunde, chaque ligne : 60 % < 70 % < 75 % < 100 %, et 60 % ≈ 0,6 × 100 % au cent près', () => {
    expect(M.BEFUNDE.length).toBe(48);
    for (const b of M.BEFUNDE) {
      expect(b.eur[0]).toBeLessThan(b.eur[1]); expect(b.eur[1]).toBeLessThan(b.eur[2]); expect(b.eur[2]).toBeLessThan(b.eur[3]);
      expect(Math.abs(b.eur[3] * 0.6 - b.eur[0])).toBeLessThanOrEqual(0.02);
      expect(Math.abs(b.eur[3] * 0.75 - b.eur[2])).toBeLessThanOrEqual(0.02);
    }
  });
  it('Krone 1.1 : 239,03 / 278,87 / 298,79 / 398,39 €', () => {
    expect([0, 1, 2, 3].map((s) => M.festzuschuss('1.1', s as M.Stufe))).toEqual([239.03, 278.87, 298.79, 398.39]);
  });
  it('Brücke 2.1 + 2 Verblendungen 2.7 à 75 %', () => {
    expect(M.festzuschuss('2.1', 2) + M.festzuschuss('2.7', 2, 2)).toBeCloseTo(691.2 + 198.66, 2);
  });
});

describe('Festzuschüsse ab 1.1.2027 (BGBl. 2026 I Nr. 228)', () => {
  it('Krone 1.1, HKP ab 1.1.2027 : 206,02 / 247,22 / 267,82 / 412,03 € (G-BA, Beschluss du 17.12.2026, partie B)', () => {
    expect([0, 1, 2, 3].map((s) => M.festzuschuss('1.1', s as M.Stufe, 1, true))).toEqual([206.02, 247.22, 267.82, 412.03]);
  });
  it('autres lignes lues dans la décision : 1.2, 3.2, 4.2, 6.8.1, 7.5', () => {
    expect(M.festzuschuss('1.2', 3, 1, true)).toBe(472.92); expect(M.festzuschuss('3.2', 0, 1, true)).toBe(345.38);
    expect(M.festzuschuss('4.2', 2, 1, true)).toBe(645.79); expect(M.festzuschuss('6.8.1', 3, 1, true)).toBe(82.84);
    expect(M.festzuschuss('7.5', 1, 2, true)).toBe(1221.12);
  });
  it('48 Befunde ont leurs 4 montants 2027 : croissants, 50/60/65 % du 100 % au cent près, 100 % au-dessus de 2026', () => {
    for (const b of M.BEFUNDE) {
      const e = P.ab_2027.betraege[b.nr as keyof typeof P.ab_2027.betraege];
      expect(e, b.nr).toHaveLength(4);
      expect(e[0]).toBeLessThan(e[1]); expect(e[1]).toBeLessThan(e[2]); expect(e[2]).toBeLessThan(e[3]);
      [0.5, 0.6, 0.65].forEach((t, s) => expect(Math.abs(e[3] * t - e[s]), b.nr).toBeLessThanOrEqual(0.011));
      expect(e[3]).toBeGreaterThan(b.eur[3]); expect(e[3]).toBeLessThan(b.eur[3] * 1.05);
    }
    expect(Object.keys(P.ab_2027.betraege)).toHaveLength(M.BEFUNDE.length);
  });
  it('vor dem 1.1.2027 bewilligt : anciens taux inchangés', () => {
    expect(M.festzuschuss('1.1', 0, 1, false)).toBe(239.03);
  });
  it('Zuzahlung stationär : 10 € puis 15 € par jour, 28 jours au plus', () => {
    expect(M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 30, mehrkosten: 0 }).zuzahlung).toBe(280);
    expect(M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 30, mehrkosten: 0, ab2027: true }).zuzahlung).toBe(420);
  });
});

describe('Bonusheft (§ 55 Abs. 1)', () => {
  it('0-4 ans 60 %, 5-9 ans 70 %, 10 ans 75 %, 10 ans avec une interruption : 70 % sûr, 75 % possible', () => {
    expect(M.bonusStufe(4).stufe).toBe(0);
    expect(M.bonusStufe(5).stufe).toBe(1);
    expect(M.bonusStufe(10).stufe).toBe(2);
    expect(M.bonusStufe(10, true)).toEqual({ stufe: 1, kann75: true });
  });
  it('jamais 80 % (erreur relevée chez un concurrent)', () => { expect(Math.max(...P.festzuschuss.stufen.slice(0, 3))).toBe(0.75); });
});

describe('Härtefall (§ 55 Abs. 2-3, SVBezGrV 2026)', () => {
  it('limites 2026 : 1 582 € ; 2 175,25 € ; + 395,50 €', () => {
    expect(M.haertefallGrenze(0)).toBe(1582);
    expect(M.haertefallGrenze(1)).toBe(2175.25);
    expect(M.haertefallGrenze(2)).toBe(2570.75);
  });
  it('limites 2027 (Bundesrat 20.11.2026) : 1 652 € ; 2 271,50 €', () => {
    expect(M.haertefallGrenze(0, '2027')).toBe(1652);
    expect(M.haertefallGrenze(1, '2027')).toBe(2271.5);
    expect(M.bezugsgroesseEntwurf('2027')).toBe(false);
  });
  it('HKP bewilligt ab 1.1.2027 : Härtefall = 50 % + 50 %, gleitend sur la base de 50 %', () => {
    const r = M.haertefall({ einkommen: 1500, angehoerige: 0, leistung: false, nr: '1.1', anzahl: 1, rechnung: 900, stufe: 0, jahr: '2027' });
    expect(r.art).toBe('voll'); expect(r.kasse).toBe(412.03); // montant 2027 du G-BA (17.12.2026)
    const g = M.haertefall({ einkommen: 1700, angehoerige: 0, leistung: false, nr: '1.1', anzahl: 1, rechnung: 900, stufe: 0, jahr: '2027' });
    expect(g.zusatz).toBe(Math.round((206.02 - 3 * (1700 - 1652)) * 100) / 100);
  });
  it('sous la limite : 100 % de la Regelversorgung, au plus la facture', () => {
    const r = M.haertefall({ einkommen: 1500, angehoerige: 0, leistung: false, nr: '1.1', anzahl: 1, rechnung: 900, stufe: 0 });
    expect(r.art).toBe('voll'); expect(r.kasse).toBe(398.39); expect(r.eigen).toBe(501.61);
    const bas = M.haertefall({ einkommen: 1500, angehoerige: 0, leistung: false, nr: '1.1', anzahl: 1, rechnung: 350, stufe: 0 });
    expect(bas.kasse).toBe(350); expect(bas.eigen).toBe(0);
  });
  it('prestation sociale = Härtefall quel que soit le revenu', () => {
    expect(M.haertefall({ einkommen: 9000, angehoerige: 0, leistung: true, nr: '1.1', anzahl: 1, rechnung: 900, stufe: 0 }).art).toBe('voll');
  });
  it('gleitend : 1 650 € → zusatz = 239,03 − 3 × 68 = 35,03 €', () => {
    const r = M.haertefall({ einkommen: 1650, angehoerige: 0, leistung: false, nr: '1.1', anzahl: 1, rechnung: 900, stufe: 0 });
    expect(r.art).toBe('gleitend'); expect(r.kasse).toBe(274.06); expect(r.zusatz).toBe(35.03);
  });
  it('au-delà de limite + FZ/3 : plus rien', () => {
    const g = M.haertefallGrenze(0);
    const fin = M.gleitendBis(g, 239.03);
    expect(M.haertefall({ einkommen: fin + 1, angehoerige: 0, leistung: false, nr: '1.1', anzahl: 1, rechnung: 900, stufe: 0 }).art).toBe('kein');
  });
});

describe('GOZ et GOÄ', () => {
  it('Punktwerte lus dans la loi', () => { expect(P.goz.punktwert).toBe(0.0562421); expect(P.goae.punktwert).toBe(0.0582873); });
  it('PZR 1040 : 28 × 5,62421 ct × 2,3 = 3,62 € par dent', () => { expect(M.goz('1040', 2.3)).toBe(3.62); expect(M.goz('1040', 2.3, 28)).toBe(101.36); });
  it('Vollkrone 2210 au 2,3 : 217,06 €', () => { expect(M.goz('2210', 2.3)).toBe(217.06); });
  it('facteur borné à 1,0-3,5', () => { expect(M.goz('2210', 9)).toBe(M.goz('2210', 3.5)); expect(M.goz('2210', 0)).toBe(M.goz('2210', 1)); });
  it('IRM tête 5700 au 1,8 : 4 400 × 5,82873 ct × 1,8 = 461,64 €, plafond technique 2,5', () => {
    expect(M.goae('5700', 1.8, true)).toBe(461.64);
    expect(M.goae('5700', 3.5, true)).toBe(M.goae('5700', 2.5, true));
  });
  it('cataracte 1375 au 2,3 : 469,21 €', () => { expect(M.goae('1375', 2.3)).toBe(469.21); });
});

describe('Kieferorthopädie, Kinderwunsch, Sehhilfen, Zuzahlung', () => {
  it('KFO 20 % puis 10 % pour le 2e enfant', () => {
    expect(M.kfoKind({ kosten: 4000, weiteresKind: false, mehrleistungen: 0 }).anteil).toBe(800);
    expect(M.kfoKind({ kosten: 4000, weiteresKind: true, mehrleistungen: 0 }).anteil).toBe(400);
  });
  it('§ 27a : 50 % si marié, 25-39 / 25-49 ans, essais 1-3 ; femme de 40 ans : rien', () => {
    const ok = M.kinderwunsch({ kosten: 4000, versuch: 1, verheiratet: true, alterFrau: 32, alterMann: 35, landKoop: false });
    expect(ok.gkv).toBe(2000); expect(ok.eigen).toBe(2000);
    expect(M.kinderwunsch({ kosten: 4000, versuch: 1, verheiratet: true, alterFrau: 40, alterMann: 35, landKoop: false }).gkv).toBe(0);
    expect(M.kinderwunsch({ kosten: 4000, versuch: 4, verheiratet: true, alterFrau: 32, alterMann: 35, landKoop: false }).gkv).toBe(0);
    expect(M.kinderwunsch({ kosten: 4000, versuch: 1, verheiratet: false, alterFrau: 32, alterMann: 35, landKoop: false }).gkv).toBe(0);
  });
  it('Bund-Länder : marié, essai 1, Land coopérant → Bund 25 % et Land autant sur le reste', () => {
    const r = M.kinderwunsch({ kosten: 4000, versuch: 1, verheiratet: true, alterFrau: 32, alterMann: 35, landKoop: true });
    expect(r.bund).toBe(500); expect(r.land).toBe(500); expect(r.eigen).toBe(1000);
  });
  it('Bundesrichtlinie Nr. 6 Abs. 3 (lue le 2026-11-26) : marié 4e essai 25 % du tout ; non marié 12,5 % (1-3) puis 25 % (4e) ; 5e essai : rien', () => {
    const k = (versuch: number, verheiratet: boolean) => M.kinderwunsch({ kosten: 4000, versuch, verheiratet, alterFrau: 32, alterMann: 35, landKoop: true });
    expect(k(4, true)).toMatchObject({ gkv: 0, bund: 1000, land: 1000, eigen: 2000 });
    expect(k(2, false)).toMatchObject({ gkv: 0, bund: 500, land: 500, eigen: 3000 });
    expect(k(4, false)).toMatchObject({ gkv: 0, bund: 1000, land: 1000, eigen: 2000 });
    expect(k(5, true).bund).toBe(0);
  });
  it('lunettes : enfant toujours, adulte > 6 dpt ou > 4 dpt cyl.', () => {
    expect(M.sehhilfeAnspruch({ alter: 12, sph: -1, cyl: 0 })).toBe('kind');
    expect(M.sehhilfeAnspruch({ alter: 30, sph: -6, cyl: 0 })).toBe('kein');
    expect(M.sehhilfeAnspruch({ alter: 30, sph: -6.25, cyl: 0 })).toBe('erwachsen');
    expect(M.sehhilfeAnspruch({ alter: 30, sph: 0, cyl: 4.5 })).toBe('erwachsen');
  });
  it('Zuzahlung 10 €/jour, 28 jours au plus', () => {
    expect(M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 2, mehrkosten: 0 }).zuzahlung).toBe(20);
    expect(M.grauerStar({ gkv: true, augen: 1, faktor: 2.3, tage: 40, mehrkosten: 0 }).zuzahlung).toBe(280);
  });
  it('Eigenanteil jamais négatif', () => { expect(M.eigenanteil(200, 300)).toBe(0); expect(M.eigenanteil(900, 298.79)).toBe(601.21); });
});
