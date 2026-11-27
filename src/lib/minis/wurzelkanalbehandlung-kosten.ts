/** Wurzelkanal : GOZ 2390 + 2410 × canaux + 2440 × canaux. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, faktorInput, QUELLE_GOZ, ENSUITE_GOZ, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wurzelbehandlung: Honorar nach GOZ', 'Root-canal treatment: fee under GOZ'), cta: '', exemple: exemple(l), ensuite: ENSUITE_GOZ(l),
  inputs: [
    { id: 'k', liste: true, label: T(l, 'Wurzelkanäle', 'Root canals'), def: EX.kanaele, options: ['1', '2', '3', '4'].map((x) => ({ value: x, label: x })) },
    faktorInput(l, EX.faktorZ),
  ],
  run: (v) => {
    const a = M.goz('2390', v.faktor), b = M.goz('2410', v.faktor, v.k), c = M.goz('2440', v.faktor, v.k);
    const s = Math.round((a + b + c) * 100) / 100;
    return {
      head: [T(l, 'Honorar', 'Fee'), eur(s, l)],
      rows: [[T(l, 'Zahn eröffnen (2390), einmal', 'Opening the tooth (2390), once'), eur2(a, l)], [T(l, `Aufbereiten (2410) × ${v.k} Kanäle`, `Shaping (2410) × ${v.k} canals`), eur2(b, l)], [T(l, `Füllen (2440) × ${v.k} Kanäle`, `Filling (2440) × ${v.k} canals`), eur2(c, l)]],
      alert: T(l, 'Ohne Röntgen, Längenmessung, Spülungen, Betäubung und Material: sie kommen je nach Fall hinzu.', 'Excludes X-rays, length measurement, rinsing, anaesthesia and material: they are added case by case.'),
      details: T(l, 'Für gesetzlich Versicherte ist die Wurzelbehandlung Kassenleistung, wenn die Bedingungen der Behandlungsrichtlinie erfüllt sind: der Kanal lässt sich bis nahe an die Wurzelspitze aufbereiten und füllen; bei Backenzähnen, wenn damit eine geschlossene Zahnreihe oder vorhandener Zahnersatz erhalten oder eine einseitig verkürzte Zahnreihe vermieden wird. Verfahren darüber hinaus werden privat vereinbart.', 'For statutory patients, root-canal treatment is covered when the treatment guideline’s conditions are met: the canal can be shaped and filled close to the root tip; for molars, when it keeps a closed row of teeth or existing dentures, or avoids a row shortened on one side. Methods beyond that are agreed privately.'),
      sources: `${QUELLE_GOZ(l)} ${T(l, 'G-BA, Behandlungsrichtlinie, Abschnitt B.III Nr. 9 und 9.1.', 'Federal Joint Committee, dental treatment guideline, section B.III nos. 9 and 9.1.')}`,
    };
  },
});
