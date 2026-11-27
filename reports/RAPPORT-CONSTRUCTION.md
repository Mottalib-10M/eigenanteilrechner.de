# eigenanteilrechner.de — rapport de construction (site n° 26, 2026-11-26)

## État
- Domaine préféré : **eigenanteilrechner.de** ; autres : eigenanteilcheck.de, meineigenanteil.de (libres, sans passé ; voir DOMAINES.md). Rien acheté.
- Pages : 26 pages de contenu × 2 langues (de, en) = 52 + méthode et à propos × 2 = **56 pages indexables** ; + 14 pages de service noindex, 2 pages d'intégration /embed/, 404.
- Rubriques du menu : Zahnersatz, Behandlung, Zahnspange, Zuschuss, Augen/MRT + lien direct Kinderwunsch (6).
- 26 mini-simulateurs (src/lib/minis/), moteur src/lib/engine/index.ts, paramètres src/data/params-2026.json (chaque valeur avec URL de source).
- Persona d'exemple unique : famille Weber (params.exemple).
- Favicon/logo propre (dent jaune + €, fond noir, coin rouge), copié dans _trame/icones-propres/eigenanteilrechner.de.svg.
- (état à la construction ; l'état après relecture est en fin de fichier) build : OK, 0 erreur. vitest : 109/109 verts (dont 23 du moteur). check:statique : exit 0 — check-seo 0/56, check-unique 0 paire, check-trame 0/71, check-liens 0, check-sources 26 sources 0 morte, check-simulateurs 0 défaut, hreflang 0, regles 0 KO, motcle 0/52. 14 avertissements check-simulateurs (« liste courte réglée d'avance » sur des choix numériques à boutons : Augen, Versuch, Kiefer, Kanäle, Jahr) non bloquants.
- git : dépôt local, un commit, aucun remote.

## Paramètres sourcés (lus à la source, copies dans prep-site-26/sources-lues/)
- § 55 (60/70/75 %, Härtefall 40 %, seuils 40 % + 15 % + 10 %, gleitend × 3), § 56, § 87 Abs. 1a, § 22, § 27a, § 28 Abs. 2, § 29, § 33, § 39 Abs. 4, § 61 SGB V ; § 18 SGB IV.
- SVBezGrV 2026 (Bezugsgröße 3 955 €). 2027 : 4 130 €, projet BMAS (cabinet 7.10.2026, Bundesrat en attente) → affiché « voraussichtlich ».
- KZBV Festzuschüsse ab 01.01.2026 : 48 Befunde × 4 montants (PDF lu ; Befunde 6.0-6.5.1 recopiés à la main depuis le texte du PDF).
- GOZ § 2, § 5, § 6, § 10 et Anlage 1 (points) ; GOÄ § 5 et Anlage (1375, 5700-5735).
- Kinderwunsch : informationsportal-kinderwunsch.de (BMBFSFJ) pour Bund-Länder et le nombre de tentatives.

## À relire (lu en extrait ou interprété) — liste de la construction, traitée point par point dans « Relecture du 2026-11-26 » plus bas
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

## Relecture du 2026-11-26 (avant la phase de test)
Sources rouvertes ce jour, copies dans `reports/sources-brut/` (PDF et texte). Trois issues : confirmé, corrigé, retiré.

### Confirmé (source, phrase lue)
- **Festzuschüsse KZBV 2026 : 48 Befunde sur 48, 192 montants**, recomparés par script au texte du PDF (Befunde 6.0 à 6.5.1 compris) : 0 écart. https://www.kzbv.de/wp-content/uploads/KZBV2026_Abrechnungshilfe_Festzuschuesse.pdf (« Gültig ab 01.01.2026 », « Stand: Januar 2026 »).
- **Regelversorgung** du Befund 1.1 = « Metallische Vollkrone », 1.3 = « Vestibulär verblendete Verblendkrone » ; implant : « Anspruch auf den Festzuschuss zur Versorgung der Befundsituation, die vor dem Setzen der Implantate bestand » (A.6) : G-BA, Festzuschuss-Richtlinie, en vigueur le 01.01.2026, https://www.g-ba.de/richtlinien/27/.
- **GOZ : 28 numéros sur 28** (dont 6030 = 1 350, 6040 = 2 100, 6050 = 3 600 points ; « mindestens drei … mindestens vier der Kriterien nach den Buchstaben a bis e ») et Punktwert 5,62421 Cent : https://www.gesetze-im-internet.de/goz_1987/anlage_1.html et /__5.html. **GOÄ : 13 numéros sur 13**, plafond 5735 = 6 000 points, Punktwert 5,82873 Cent, § 5 Abs. 3 (1,0 à 2,5, seuil 1,8) : https://www.gesetze-im-internet.de/go__1982/anlage.html et /__5.html.
- **Nombre d'essais (G-BA, Richtlinien über künstliche Befruchtung, Nr. 8, en vigueur le 09.02.2022)** : « bei der Insemination im Spontanzyklus bis zu achtmal, … nach hormoneller Stimulation bis zu dreimal, bei der In-vitro-Fertilisation bis zu dreimal, … bei der Intracytoplasmatischen Spermieninjektion bis zu dreimal ». https://www.g-ba.de/richtlinien/1/
- **Aide Bund-Länder : la directive fédérale est maintenant lue en entier** (BMFSFJ, version du 23.12.2015, en vigueur le 07.01.2016 ; PDF servi par le portail officiel). Nr. 6 Abs. 3 : couples mariés « bis zu 25 v. H. des … verbleibenden Eigenanteils » pour la 1re à la 4e ; non mariés « für die erste bis dritte Behandlung … bis zu 12,5 v. H. und für die vierte Behandlung … bis zu 25 v. H. ». Le moteur appliquait déjà ces taux : le 4e essai n'est plus ambigu (25 % d'un reste égal à la totalité, la caisse ne payant plus). 9 Länder coopérants relus sur le portail. https://www.informationsportal-kinderwunsch.de/resource/blob/147120/7174105f36b4c515d017f72af22a48d2/bundesfoerderrichtlinie-201802-data.pdf
- **Laser non remboursé** : « Anlage II: Methoden, die nicht als vertragsärztliche Leistungen zu Lasten der Krankenkassen erbracht werden dürfen … 13. Verfahren der refraktiven Augenchirurgie » : G-BA, Richtlinie Methoden vertragsärztliche Versorgung, en vigueur le 09.09.2026, https://www.g-ba.de/richtlinien/7/. Source ajoutée aux deux pages.
- **Bezugsgröße** 2026 = 3 955 € (SVBezGrV 2026 § 1) ; **2027 = 4 130 €, toujours un projet** : la page BMAS dit « Kabinettbeschluss 07. Oktober 2026 », « Abschluss der Verordnung: Noch nicht veröffentlicht », « bedarf noch der Zustimmung des Bundesrats » ; pas de SVBezGrV 2027 sur gesetze-im-internet.de (404). Reste affiché « voraussichtlich ».
- § 55 (60/70/75 %, 2020, Kann-Regel, 40 % + 15 % + 10 %, × 3), § 27a, § 28 Abs. 2 (Satz 6-7 et 9), § 29, § 33 (6 dpt, 4 dpt, 14 ans, 0,5 dpt, monture, Abs. 9 lentilles) SGB V : relus mot pour mot, conformes.

### Corrigé selon la source
1. **Dévitalisation « Kassenleistung pour une dent à conserver »** : trop absolu. Behandlungsrichtlinie G-BA, B.III Nr. 9 et 9.1 a (https://www.g-ba.de/richtlinien/32/) : pour les molaires « in der Regel angezeigt, wenn damit eine geschlossene Zahnreihe erhalten werden kann, eine einseitige Freiendsituation vermieden wird, der Erhalt von funktionstüchtigem Zahnersatz möglich wird », et seulement si le canal peut être préparé « bis bzw. bis nahe an die Wurzelspitze ». Texte, FAQ, détails du mini et page Stiftzahn réécrits ; source ajoutée.
2. **Revenus exclus du Härtefall** : la formule vague est remplacée par la liste du § 55 Abs. 2 Satz 4-5 (indemnités SGB XIV, rentes BEG jusqu'au montant comparable, Soldatenentschädigungsgesetz).
3. **« Doppelter Festzuschuss » / « verdoppelt » (6 endroits, 2 langues)** : faux depuis que la loi dit 60 % + 40 % (398,39 € n'est pas le double de 239,03 €). Remplacé par « Regelversorgung ganz bezahlt / 100 % ».
4. **Appareil dentaire adulte : « la Retention est facturée à part »** : faux. GOZ 6030-6080 « umfassen alle Leistungen zur Kieferumformung und Retention … innerhalb eines Zeitraumes von bis zu vier Jahren ». Résumé, FAQ et alerte du mini corrigés.
5. **Vollprothese : le Befund 4.9 était ajouté d'office pour deux prothèses** (+94 à +118 € de subvention annoncée à tort). KZBV et Festzuschuss-Richtlinie : seulement en cas de « schwierig zu bestimmende Lagebeziehung der Kiefer (Notwendigkeit einer Stützstiftregistrierung) ». Retiré du calcul, expliqué dans les détails ; FAQ recalculée.
6. **FIV** : phrase fausse retirée (« die Kasse übernimmt dann die Hälfte » pour des couples non mariés) ; ajoutés : aide fédérale pour IVF et ICSI seulement, 1re à 4e, sans droit acquis (Nr. 2 Abs. 2 : « Ein Rechtsanspruch … besteht nicht »), réserve sur les Länder ; règle de comptage des essais citée d'après la Richtlinie (la phrase « ein abgebrochener Zyklus kann zählen » n'avait pas de source : retirée).
7. **Mini dévitalisation** : les lignes « je Kanal » affichaient le total de tous les canaux ; libellés « × n Kanäle ».
8. **Chiffres en dur** : 26 points GOZ/GOÄ de la prose et 3 mini-simulateurs lisent maintenant les paramètres ; l'exemple FIV utilise la famille Weber (38 et 41 ans) au lieu d'un couple de 32 et 35 ans.

### Combinaison Bonus + gleitende Härtefallregelung : non tranché
Aucun texte officiel lu ne dit si le bonus (70/75 %) s'ajoute au supplément glissant (ni la Festzuschuss-Richtlinie, partie A, ni la KZBV). Le calcul reste la lecture littérale du § 55 Abs. 3 ; le résultat « teilweise (gleitend) » porte désormais une alerte : « Schätzung nach dem Gesetzestext. Den genauen Betrag setzt Ihre Kasse im Bescheid fest. » **À faire relire par un humain** (une note du GKV-Spitzenverband ou d'une caisse trancherait).

### Les deux pages appareil dentaire
Distinguées par la question. `/de/zahnspange-kosten/` répond à « la caisse ou moi ? » : un choix (âge au début du traitement), verdict et part de 20 % sous 18 ans ou honoraire par mâchoire dès 18 ans, puis un lien vers la page enfant ou adulte. `/de/zahnspange-erwachsene-kosten/` garde le calcul complet (ampleur, mâchoires, brackets). Titre, H1, description, carte et résumé réécrits dans les deux langues ; check-unique 0 paire.

### Défauts trouvés à la lecture du HTML et corrigés
- **Mentions légales (de et en) : restes d'un autre site** (« Schlüsseldienst, Rohrreinigung und Klempner », ADAC, trustlocal, indice IW/BBSR) dans « Zweck der Website » et « Verwendete Daten » : réécrits pour ce site.
- **Numéros de Befund changés en décimales dans 3 descriptions Google** (« 1.1 je Krone, 1,3 für die Verblendung ») par typo-nbsp : descriptions reformulées (« Befund 1.3 »), typo-nbsp ne convertit plus rien.
- Sigles à l'écran : Länder en toutes lettres (« HB, HE, MV… » dans un libellé de champ), G-BA, KZBV, dpt, IVF/ICSI expliqués ; « nicht einschlägig » → « trifft bei Ihnen nicht zu » ; libellés de champs en questions simples (Härtefall, Vollprothese, Sehhilfe) ; aide sous « Steigerungsfaktor » et sous « Befund ».
- Page Méthode : sources FIV et laser mises à jour.

### 14 avertissements check-simulateurs : décision à prendre par l'éditeur
Ils demeurent (non bloquants). Constat plus large : la trame ne rend des boutons que pour un choix sans valeur d'avance (`choisir`) ; **tous** les choix du site sont donc des listes réglées sur l'exemple, pas des boutons (le contrôle ne signale que les 7 listes dont aucune option ne vaut 0). Les passer en boutons vides ferait disparaître le résultat d'exemple tant que rien n'est choisi : c'est un changement d'écran, non fait sans maquette. Recommandation : boutons sans valeur d'avance pour les seuls choix qui renversent la réponse (marié ?, prestation sociale ?, âge de l'appareil dentaire), listes pour les nombres (yeux, essai, canaux, mâchoires, année).

### État après relecture
- build OK ; vitest **113/113** (4 nouveaux cas : directive fédérale, Befund 4.9, appareil dentaire, alerte gleitend) ; **check:statique exit 0** : check-seo 0/56, check-unique 0, check-trame 0/71, check-liens 0, check-sources 31 sources 0 morte, check-simulateurs 0 défaut (14 avertissements), hreflang 0, regles 0 KO, motcle 0/52.
- `reports/PLAN-TEST.md` écrit (port 6526, un cas par persona, résultats attendus).

### Reste à relire par un humain
- Bonus × gleitende Härtefallregelung (ci-dessus).
- La directive fédérale lue est la version du 23.12.2015 servie par le portail (fichier « 201802 ») : aucune version plus récente trouvée sur le portail ; conditions propres à chaque Land non lues (affichées « bis zu », « einzelne Länder schränken das ein »).
- Pourcentages et facteurs légaux écrits en toutes lettres dans la prose (60/70/75 %, 2,3, 3,5…) : conformes aux paramètres ce jour, mais non liés à eux ; « 14 ans » et « 0,5 dioptrie » (§ 33 Abs. 4) ne sont pas dans les paramètres.
- « Bürgergeld » : le § 55 vise les « Leistungen zur Sicherung des Lebensunterhalts nach dem Zweiten Buch » ; à renommer si la prestation change de nom.
- Festzuschüsse 2027 et SVBezGrV 2027 : à relire dès publication.

### Défauts de factory nouveaux
- `scripts/check-sources.mjs` parcourt aussi `reports/` : des pages officielles enregistrées en HTML y ont fait compter 27 « sources mortes » ; contourné par un dossier nommé `sources-brut` (nom ignoré par le parcours). Ignorer `reports/` serait plus sûr.
- Un fichier `*.test.ts` posé dans `src/lib/minis/` est pris pour un mini par le registre et casse le build (« Cannot read properties of undefined (reading 'config') ») : le registre devrait ignorer `*.test.ts`.
- `scripts/typo-nbsp.mjs` (DOT_DECIMAL) change aussi les numéros de Befund dans les balises `<meta name="description">` ; `befundNr()` ne protège que le corps de page.
- `src/pages/*/impressum.astro` et `legal-notice.astro` livrés par `new-site.py` gardent le texte d'un autre site (serrurier) : aucun contrôle ne l'a vu (check-trame 0/71).
- `PROMPT-TESTEURS`/brief : « les choix sont des `[data-boutons] button` » est faux pour un site dont les choix ont une valeur d'exemple (ce sont des `<select>`, geste `choisir=`).

## Phase de test, tour 01 (repris le 2026-11-27 après coupure) : NON VALIDÉ
- Version testée : 9c3f274 (correctif C porté, menu raccourci, libellé Befund 1.1). Statique vert sur ce code ; passage navigateur + captures sous le verrou sorti à 0 (check-layout, url-propre, premier-écran, nombres, contraste, saisie : 0 défaut ; 88 captures ; 0 erreur JS).
- Refait à la reprise : le passage du 27/11 à 01 h était bien sorti à 0, mais le cas 1 (pont) montrait 1 dent manquante au lieu de 2 (1.319 € au lieu de 1.228 €). Cause : `choisir=…fehlend=1` ; Playwright `selectOption('1')` compare valeur ET libellé et a pris l'option de libellé « 1 » (valeur 0). Geste changé en `fehlend=2` (libellé « 2 », valeur 1) dans `reports/logs/passage.sh`, passage relancé (exit 0) ; les 4 cas montrent les résultats attendus de PLAN-TEST.
- Notes (Clarté / Facilité / Utilité) : Sabine 7/7/8 · Jonas 8/7/8 · Helga 6/5/7 ; moyennes 7,0 / 6,3 / 7,7. check-test-naif : 2 défauts (Facilité 5 < 6, moyenne Facilité < 7).
- Trois reproches principaux : (1) page Vollprothese : 524 € sans renvoi au Härtefall, alors que la page Härtefall donne 139 € pour le même cas ; (2) Härtefall : le soin et le montant cachés dans un repli « freiwillig, mit Beispielwerten vorbelegt » ; (3) calculateur de l'accueil à un seul Befund, faux sans avertissement pour un pont avec facettes ou une couronne de devant. Détail et décisions : `reports/test-naif-2026-11-26-tour01/synthese.md`.
- Aucune correction faite après le tour (consigne de l'éditeur). L'écran des listes de choix n'a pas été changé.

### Défaut de factory vu à la reprise
- `_trame/test-naif/captures.mjs` l. 126 : `el.selectOption(x)` avec une chaîne compare valeur et libellé ; sur une liste dont les libellés sont des nombres décalés des valeurs (« 1 » = valeur 0), le geste `choisir=…=1` choisit le mauvais élément sans erreur. Passer `{ value: x }` (ou une syntaxe `choisir=…=valeur:` / `libelle:`). Contourné ici par le geste.

## Correctif D de la factory porté (2026-11-27), commit 2b1d0b3
- Fusion trois voies (base banc-D 6bc88c2, trame `_trame/_template`) : 21 fichiers remplacés, 4 nouveaux (Exemple.astro, onglet-neuf.mjs, check-charte.py, check-reste-autre-site.py, test trame-2026-11-27), conflit unique `mini-specs.ts` résolu à la main (registre du site gardé + cache `DEJA`). `check:statique` complété (check-charte, check-reste-autre-site, relever-statique). `befundNr()` gardé.
- 26 specs : `ensuite` (ou `sansEnsuite` motivé) tiré des textes lus : § 87 Abs. 1a SGB V (plan contrôlé par la caisse avant le début, ajouté à `reports/sources-brut/sgb5_87.html`), GOZ § 2 Abs. 2 et § 10 Abs. 2-3 (copies `goz_1987___2.html`, `___10.html`), § 28 Abs. 2, § 29 Abs. 3 et 7, § 27a Abs. 3, § 55 Abs. 1 et 4 SGB V, GOÄ § 5 Abs. 2-3, portail Kinderwunsch (« vor Beginn der Behandlung beantragt »). Citations de loi en `sources` (check-simulateurs §17.3), pas dans la ligne affichée.
- `reponse` en gros : Härtefall, Sehhilfe, Zahnspange (Kasse ou moi).
- Boutons sans valeur d'avance (accord de l'éditeur) : Härtefall « Bürgergeld… ? », FIV « Verheiratet? » (id `ehe`, voir défaut 1), Zahnspange « Alter bei Beginn ». Choix de nombres gardés en liste : drapeau de site `liste: true` (mini-types.ts, `enBoutons` dans mini-etat.ts).
- Reproches du tour 01 : Vollprothese → ligne « Bei geringem Einkommen (Härtefall) », phrase (139 € pour 1 100 €, seuil 1.582 €) et lien Härtefall ; Härtefall : Befund, Bonusheft, montant `decisif` (plus de repli), rien d'affiché avant la question décisive, phrase sur les Mehrkosten (§ 55 Abs. 4) ; accueil : aide sous Befund, note « nur dieser eine Befund » et lien vers Krone / Brücke / Plan selon le Befund ; « Kasse zahlt (Festzuschuss) … (mit Bonus: 70 % der Regelversorgung) » ; lien Härtefall avec seuil sous Krone, Brücke, Prothese, Teleskop, Stift ; phrase d'exemple propre au sujet (FIV, enfant, yeux/MRT).
- Aucun texte d'exemple chiffré sous les outils dans les pages : rien à envelopper dans `<Exemple>`.
- Statique : exit 0 (vitest 151/151, tsc 0, check-charte 0, reste-autre-site 0) ; 10 avertissements check-simulateurs = listes de nombres gardées (choix de l'éditeur).

### Défauts de factory (portage D)
1. `_template/tests/trame-2026-11-26c.test.ts` l. 91 (`horsExemple`) : exige `def` = `params.exemple.valeurs` même pour un champ `choisir` (sans valeur d'avance, `def: 0`). Contourné en renommant le champ (`verheiratet` → `ehe`).
2. `_template/src/lib/mini-etat.ts` `enBoutons` : tout choix ≤ 5 options devient boutons, sans moyen de garder une liste de nombres. Contourné par `liste: true` (site).
3. check-seo §21 : la ligne « étape suivante » allonge le haut de page ; un texte long (GOZ) a fait passer le bloc de 120 mots hors des 30 premiers % (wurzelkanalbehandlung-kosten) ; texte raccourci.

## Phase de test, tour 02 (2026-11-27, version 2b1d0b3) : VALIDÉ
- Passage navigateur + captures sous le verrou (`reports/logs/passage-D.sh`) : exit 0 ; check-layout, url-propre, saisie 0 défaut ; 87 images, 0 erreur JS, 3 lots de testeur.
- Notes : Sabine 7/7/8 · Jonas 8/8/8 · Helga 7/7/8 ; moyennes 7,3 / 7,3 / 8,0 (tour 01 : 7,0 / 6,3 / 7,7). check-test-naif : 0 défaut.
- Reproches restants : ordre du résultat (Befunde avant « Kasse zahlt ») et « % der Regelversorgung » mal lu ; « Nächster Schritt » sans dire qui envoie le plan ni le Härtefall à demander ; accueil à un seul Befund (lien en bas de carte). Détail : `reports/test-naif-2026-11-27-tour02/synthese.md`. Aucune correction après le tour.
