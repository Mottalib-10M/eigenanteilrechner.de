/** Wurzelkanal : GOZ 2390 + 2410 × canaux + 2440 × canaux. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, faktorInput, QUELLE_GOZ, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wurzelbehandlung: Honorar nach GOZ', 'Root-canal treatment: fee under GOZ'), cta: '', exemple: exemple(l),
  inputs: [
    { id: 'k', label: T(l, 'Wurzelkanäle', 'Root canals'), def: EX.kanaele, options: ['1', '2', '3', '4'].map((x) => ({ value: x, label: x })) },
    faktorInput(l, EX.faktor),
  ],
  run: (v) => {
    const a = M.goz('2390', v.faktor), b = M.goz('2410', v.faktor, v.k), c = M.goz('2440', v.faktor, v.k);
    const s = Math.round((a + b + c) * 100) / 100;
    return {
      head: [T(l, 'Honorar', 'Fee'), eur(s, l)],
      rows: [[T(l, 'Eröffnen (2390)', 'Opening (2390)'), eur2(a, l)], [T(l, 'Aufbereiten je Kanal (2410)', 'Shaping per canal (2410)'), eur2(b, l)], [T(l, 'Füllen je Kanal (2440)', 'Filling per canal (2440)'), eur2(c, l)]],
      alert: T(l, 'Ohne Röntgen, Längenmessung, Spülungen, Betäubung und Material: sie kommen je nach Fall hinzu.', 'Excludes X-rays, length measurement, rinsing, anaesthesia and material: they are added case by case.'),
      details: T(l, 'Für gesetzlich Versicherte ist die Wurzelbehandlung eines erhaltungswürdigen Zahns Kassenleistung, unter den Bedingungen der Behandlungsrichtlinie des G-BA; darüber hinausgehende Verfahren werden privat vereinbart.', 'For statutory patients, root-canal treatment of a tooth worth keeping is covered under the conditions of the G-BA treatment guideline; methods beyond it are agreed privately.'),
      sources: QUELLE_GOZ(l),
    };
  },
});
