# eigenanteilrechner.de — rapport de construction (site n° 26, 2026-11-26)

## État
- Domaine préféré : **eigenanteilrechner.de** ; autres : eigenanteilcheck.de, meineigenanteil.de (libres, sans passé ; voir DOMAINES.md). Rien acheté.
- Pages : 26 pages de contenu × 2 langues (de, en) = 52 + méthode et à propos × 2 = **56 pages indexables** ; + 14 pages de service noindex, 2 pages d'intégration /embed/, 404.
- Rubriques du menu : Zahnersatz, Behandlung, Zahnspange, Zuschuss, Augen/MRT + lien direct Kinderwunsch (6).
- 26 mini-simulateurs (src/lib/minis/), moteur src/lib/engine/index.ts, paramètres src/data/params-2026.json (chaque valeur avec URL de source).
- Persona d'exemple unique : famille Weber (params.exemple).
- Favicon/logo propre (dent jaune + €, fond noir, coin rouge), copié dans _trame/icones-propres/eigenanteilrechner.de.svg.
- build : OK, 0 erreur. vitest : 109/109 verts (dont 23 du moteur). check:statique : exit 0 — check-seo 0/56, check-unique 0 paire, check-trame 0/71, check-liens 0, check-sources 26 sources 0 morte, check-simulateurs 0 défaut, hreflang 0, regles 0 KO, motcle 0/52. 14 avertissements check-simulateurs (« liste courte réglée d'avance » sur des choix numériques à boutons : Augen, Versuch, Kiefer, Kanäle, Jahr) non bloquants.
- git : dépôt local, un commit, aucun remote.

## Paramètres sourcés (lus à la source, copies dans prep-site-26/sources-lues/)
- § 55 (60/70/75 %, Härtefall 40 %, seuils 40 % + 15 % + 10 %, gleitend × 3), § 56, § 87 Abs. 1a, § 22, § 27a, § 28 Abs. 2, § 29, § 33, § 39 Abs. 4, § 61 SGB V ; § 18 SGB IV.
- SVBezGrV 2026 (Bezugsgröße 3 955 €). 2027 : 4 130 €, projet BMAS (cabinet 7.10.2026, Bundesrat en attente) → affiché « voraussichtlich ».
- KZBV Festzuschüsse ab 01.01.2026 : 48 Befunde × 4 montants (PDF lu ; Befunde 6.0-6.5.1 recopiés à la main depuis le texte du PDF).
- GOZ § 2, § 5, § 6, § 10 et Anlage 1 (points) ; GOÄ § 5 et Anlage (1375, 5700-5735).
- Kinderwunsch : informationsportal-kinderwunsch.de (BMBFSFJ) pour Bund-Länder et le nombre de tentatives.

## À relire (lu en extrait ou interprété)
- Bund-Länder-Förderung : la Bundesrichtlinie elle-même n'a pas été lue (404) ; taux 25 % / 12,5 %, formulation du 4e essai ambiguë ; Land = « au moins autant » affiché comme minimum.
- Nombre d'essais G-BA (IVF/ICSI 3, IUI 8/3) : lu seulement via l'informationsportal.
- Interaction bonus × gleitende Härtefallregelung : lecture du seul texte de loi (commentaire `shortcut:` dans le moteur).
- Non-prise en charge GKV du laser réfractif : affirmée sans texte G-BA lu (§ 33 ne couvre que les Sehhilfen).
- « Wurzelbehandlung erhaltungswürdiger Zahn = Kassenleistung » et « Behandlungsrichtlinie G-BA » : non lus.
- Revenus exclus du Härtefall (§ 55 Abs. 2, phrase tronquée à « Ent… ») : formulation prudente, à relire.
- Festzuschüsse 2027 : non publiés au 2026-11-26.
- Volumes page par page : non mesurés (pas de Keyword Planner). SERP : non géolocalisé, à refaire dans Chrome.

## Ce qui reste
- Testeurs naïfs, check:navigateur, captures (phase de test).
- Ligne du registre : `_trame/icones-drapeau.txt` contient `eigenanteilrechner.de de EA` (écrite par new-site.py) ; le §19.1 attend `propre` : à mettre à jour par l'outil prévu, pas à la main.
- Planche favicon 16/32/48/96 px non faite (pas de navigateur dans cette vague).
- zahnspange-kosten et zahnspange-erwachsene-kosten utilisent tous deux GOZ 6030-6050 (le second ajoute brackets et mâchoires) : à surveiller comme quasi-doublon.

## Défauts de factory rencontrés
- scripts/typo-nbsp.mjs, regex DOT_DECIMAL (l. 147) : convertit les numéros de Befund KZBV (« 1.1 », « 2.7 ») en « 1,1 » dans les pages allemandes. Contourné côté page par `befundNr()` (src/lib/helpers.ts, U+2060 après le point). Une exception « Befund/Nr. d.d » dans la trame serait plus propre.
- `npx astro check` reste bloqué sans @astrojs/check installé (attend une réponse interactive) : ne pas le lancer en chaîne.
- Deux `npm run build` simultanés dans le même dossier cassent dist/.prerender (ERR_MODULE_NOT_FOUND) : ne pas lancer de build pendant check:statique.
