# Test naïf : Jonas, 24 ans, apprenti à Leipzig, couronne sur une dent de devant, devis 750 €, pas de Bonusheft

Les 88 captures ont toutes été ouvertes, dans l'ordre (01 à 10, avec les versions -suite et -replis).

**Verdict rapide :** sur la page Zahnkrone, Jonas a sa réponse exacte : « Sie zahlen selbst 430 € », la caisse paie 319,69 €. Il y arrive en moins d'une minute, avec une hésitation sur « 15-25, 34-44 ». Le vrai danger est ailleurs :
- **Calculateur de l'accueil :** il ne permet qu'un seul « Befund ». Pour une dent de devant, il lui donnerait donc 511 € au lieu de 430 €.
- **Ligne « Im Härtefall bliebe 217 € » :** elle peut concerner un apprenti, mais rien n'y mène directement. La page Härtefall ne sait pas non plus calculer son cas (couronne + Verblendung).

---

## 1. Concept

**Après 5 s (01-accueil-1).** Le titre est clair : « Zahnersatz: was die Kasse zahlt und was Ihnen bleibt ». Il pense : « c'est exactement ma question ». Le logo (dent + €) et le nom « Eigenanteilrechner » vont dans le même sens. Il voit tout de suite un formulaire avec « 1.1 · Krone: Zahn weitgehend zerstört », ce qui le rassure : on parle de couronnes.

**Après 2 min.** Il comprend que c'est un calculateur indépendant (« ohne Verbindung zu Krankenkasse, Praxis oder Versicherer »). On y tape les données du devis du dentiste et on obtient sa part et celle de la caisse. Le principe « la caisse paie un forfait par Befund, pas un pourcentage de la facture » est compréhensible dans le texte sous le calculateur.

**Pour qui ?** Les assurés d'une caisse publique qui ont un devis dentaire (Heil- und Kostenplan) en main. Les rubriques Augen, MRT et Kinderwunsch du menu brouillent un peu ce message. Pour Jonas, ce n'est pas gênant.

**Bénéfice concret :** un montant en euros, sa part, à partir de son devis.

**Clair ?** Oui pour le « quoi ». Le « comment » demande le vocabulaire du devis : Befund, Festzuschuss, Regelversorgung, Bonusheft.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : presque, pour quelqu'un qui a son devis sous les yeux. Ça décroche à quatre endroits :**
- **« Im sichtbaren Bereich (15-25, 34-44)? » :** Jonas ne connaît pas la numérotation des dents. Il devine « Ja » grâce au mot « sichtbar » (sa dent de devant), mais les chiffres le font hésiter.
- **« Befund laut Heil- und Kostenplan » et « 1.1 », « 1.3 » (accueil) :** il doit chercher ces numéros sur son devis. L'aide « Die Nummer steht in Ihrem Plan neben jedem Zahn » est bonne, mais personne ne lui dit qu'une dent de devant demande **deux** Befunde.
- **« Festzuschuss » au lieu de « Kasse zahlt » :** sa question est « la caisse paie combien ». Sur la page Zahnkrone, la ligne s'appelle « Festzuschuss gesamt ». Sur la page Härtefall, la même idée s'appelle « Kasse zahlt ». Il fait le lien, mais avec un temps de retard.
- **« Härtefall » :** le mot lui dit vaguement « cas social ». Il ne sait pas qu'avec un salaire d'apprenti il pourrait y avoir droit.

## 3. Parcours écran par écran

**01-accueil-1 / suite1**
- **Compris :** le titre, le formulaire, le gros chiffre « Sie zahlen selbst 601 € ».
- **Ça coince :** 601 € est le cas de la « Beispiel Familie Weber » (Bonusheft 10 ans, 900 €). Le bloc d'exemple est en petit texte gris, alors que le chiffre est énorme. En 3 secondes, il risque de retenir « une couronne, ça fait ~600 € de ma poche ».
- **Ça coince :** s'il remplit ici (1.1, « Nein oder unter 5 Jahre », 750 €), il obtient 750 − 239,03 = **511 €**. C'est faux pour une dent de devant (la vraie réponse est 430 €), et rien ne l'avertit.
- « Ohne Bonusheft wären es 661 € » et « Im Härtefall (100 %) 502 € » sont compris comme des variantes. C'est bien.

**01-accueil-suite2 à suite6**
- **Compris :** le texte d'explication, « Den Rest dieser Antwort lesen », la liste « Zahnersatz → Zahnkrone » (il clique dessus : son Google parlait de Zahnkrone), la FAQ, la mention « Werte 2026, an der Quelle geprüft am 26. November 2026 » qui rassure.
- **Bémol :** la page est longue et ressemble à un annuaire. Les blocs Augen/MRT/Kinderwunsch le surprennent sur un site au logo de dent.

**01-accueil-replis**
- La liste des Befunde (1.1 à 2.7) est longue et technique. Il y voit « 1.3 · Verblendung einer Krone im sichtbaren Bereich » et se demande s'il doit choisir 1.1 ou 1.3. Il ne peut en choisir qu'un.
- Les « Details » sont utiles : « wer Keramik, Gold oder ein Implantat wählt, bekommt denselben Betrag ».

**02-menu**
- **Compris :** les rubriques. « Zahnkrone » est trouvé en 2 secondes.
- Le menu est long. Les sections « Zuschuss », « Augen, MRT » et « Kinderwunsch » ne le concernent pas, mais ne gênent pas.

**03-zahnkrone (exemple Weber)**
- **Compris :** le titre « Zahnkrone: was die Kasse zahlt und was Sie zahlen » répond mot pour mot à sa question.
- **Ça coince :** encore 601 €, avec « Im sichtbaren Bereich » sur « Nein » par défaut. Il doit comprendre que ce n'est pas son cas.
- Le texte explique bien les deux Befunde (1.1 + 1.3) et dit « Der Rechner zählt beide Befunde für Sie zusammen ». C'est exactement l'info qui manque sur l'accueil.

**04-härtefall (exemple)**
- **Ça coince (incohérence) :** il lit en gros « Geben Sie Ihre eigenen Angaben ein, um die Antwort zu sehen. », mais juste dessous il voit « Ihre Einkommensgrenze 2.570,75 € », « Kasse zahlt 298,79 € », « Sie zahlen 601 € ». Il se demande si on lui donne une réponse ou non.
- **Ça coince :** « Weitere Angaben ändern (freiwillig, mit Beispielwerten vorbelegt) » cache le Befund, le Bonusheft et le montant du devis. Pour lui, ce n'est pas « freiwillig » : sans ça, le calcul porte sur 900 € et 10 ans de Bonusheft.
- **Ça coince :** la question « Bürgergeld, Grundsicherung, Sozialhilfe oder BAföG? » le laisse en plan. Il est apprenti, ne reçoit rien de tout ça, et ne sait pas si son statut compte.
- « Angehörige, die mit Ihnen im Haushalt leben » : s'il vit en colocation ou chez ses parents, il hésite sur quoi mettre.

**05-künstliche Befruchtung**
- Hors sujet pour lui. Il remarque que la « Familie Weber » avec « eine Tochter (12), Bonusheft seit 10 Jahren » sert aussi d'exemple pour une FIV, ce qui paraît collé partout sans réflexion.
- La carte « Härtefall » (dentaire) dans les « Passende Rechner » d'une page FIV le surprend.

**06-zahnspange**
- Hors sujet. Page claire : « 20 % » en gros, l'encadré orange de condition est bien visible, le lien « Ihren Anteil in Euro rechnen » est clair.

**07-zahnbrücke (cas d'une autre personne)**
- Résultat lisible : « Sie zahlen selbst 1.228 € », Befunde ventilés, « Festzuschuss gesamt 921,71 € (Bonus 70 %) ». Le format est le même que pour la couronne, donc il est déjà familier.

**08-zahnkrone (SON cas)**
- **Compris :** « Sie zahlen selbst **430 €** » / « Befund 1.1 239,03 € » / « Befund 1.3 80,66 € » / « Festzuschuss gesamt 319,69 € (ohne Bonus, 60 %) ». Il comprend : la caisse paie ~320 €, lui ~430 €. **Sa question est réglée.**
- **Ça coince :** « Im Härtefall bliebe **217 €** ». Il a un salaire d'apprenti et se dit « c'est peut-être moi ? ». Mais il n'y a ni lien ni explication à côté, et pas de carte Härtefall dans les « Passende Rechner » de cette page (Stiftzahn, Zahnbrücke, Bonusheft).
- **Petit grain :** le texte sous le calculateur cite « mit zehn Jahren Bonus 100,83 € » pour 1.3. Lui voit 80,66 €. Il comprend après coup (60 % contre 75 %), mais ça le fait douter une seconde.
- Les « Details » sont rassurants : « Eine Vollkeramikkrone erhält denselben Festzuschuss; der Rest ist Ihr Anteil ».

**09-härtefall (cas d'une autre personne)**
- Le verdict « Ja: Regelversorgung ganz bezahlt » est très clair, c'est le meilleur écran de verdict.
- **Ça coince pour Jonas :** le menu « Befund » ne permet qu'un seul choix. Il ne peut pas saisir 1.1 + 1.3. S'il vient vérifier son droit au Härtefall, le montant « Sie zahlen » sera faux pour sa dent de devant.

**10-vollprothese (cas d'une autre personne)**
- Clair : « Ohne Bonusheft zahlen Sie 524 € », puis « Mit 5 Jahren… Sie sparen 96 € ». C'est une bonne idée, qui **manque sur la page Zahnkrone** : Jonas, sans Bonusheft, aimerait voir ce que l'heft lui aurait fait gagner, et surtout savoir s'il vaut la peine de le commencer.

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour Jonas ? | Évidence /5 |
|---|---|---|---|---|
| Calculateur de l'accueil | Oui, immédiat | Oui, mais un seul Befund | Piège : 511 € au lieu de 430 € | 3 |
| Calculateur Zahnkrone | Oui (Google, liste, menu) | Oui, sauf les numéros 15-25/34-44 | Oui, réponse exacte | 4 |
| Ventilation 1.1 / 1.3 / Festzuschuss | Oui | Oui | Oui | 4 |
| « Im Härtefall bliebe 217 € » | Oui | À moitié | Potentiellement très utile, mais sans suite | 2 |
| Calculateur Härtefall | Par le menu seulement | Moyen (« freiwillig », BAföG, Haushalt) | Ne gère pas 1.1 + 1.3 | 2 |
| Details / Quellen | Oui | Oui | Rassurant (matériau sans effet sur le montant) | 4 |
| FAQ « Welche Zähne gelten als sichtbarer Bereich? » | Seulement en défilant loin | Oui | Utile, mais trop loin du champ concerné | 2 |
| Menu ☰ | Oui | Oui | Oui | 4 |
| Bonus « Sie sparen » (page Vollprothese) | Non (absent de Zahnkrone) | – | Manque | – |

## 5. Enchaînement et navigation

- Fil d'Ariane, menu et liens de l'accueil fonctionnent ; Zahnkrone est trouvé vite.
- **Rupture :** l'accueil ne renvoie pas vers Zahnkrone quand on choisit une couronne. Le calculateur générique et le calculateur spécialisé donnent deux réponses différentes pour le même devis, sans le signaler.
- **Rupture :** la ligne Härtefall du résultat ne mène nulle part. La page Härtefall, elle, repart sur l'exemple Weber (900 €, 10 ans) caché dans un repli « freiwillig ».
- Les mêmes libellés n'ont pas le même nom selon la page : « Festzuschuss der Kasse » / « Festzuschuss gesamt » / « Kasse zahlt », et « Sie zahlen selbst » / « Sie zahlen ».
- L'exemple Weber revient sur chaque page, y compris FIV et Zahnspange : effet copier-coller.

## 6. Difficultés classées

**1. Le calculateur de l'accueil donne un faux montant pour une dent de devant (01-accueil).**
- **Vécu :** il tape 1.1, pas de Bonusheft, 750 €, obtient 511 €, et ferme content, mais avec 81 € de trop.
- **Recommandation :** quand on choisit 1.1, afficher sous le champ : « Frontzahn oder sichtbarer Bereich? Dann kommt 1.3 dazu → **Zahnkrone-Rechner** ». Mieux encore, ajouter directement la question « Im sichtbaren Bereich? » quand 1.1 est choisi.

**2. Le gros chiffre de l'exemple (601 €) est pris pour une réponse (01, 03).**
- **Vécu :** « une couronne = 600 € », avant même d'avoir rien tapé.
- **Recommandation :** mettre la mention d'exemple au-dessus du chiffre, en gras, et adoucir le chiffre (gris), par exemple : « **Beispiel** (nicht Ihr Ergebnis): Familie Weber zahlt 601 € ».

**3. « Im Härtefall bliebe 217 € » ne mène nulle part (08).**
- **Vécu :** « je suis apprenti, je gagne peu, c'est pour moi ? » Pas de lien, pas de seuil. Il pourrait rater 213 € d'économie.
- **Recommandation :** ajouter juste dessous « Wenig Einkommen? Allein lebend bis 1.582 € brutto im Monat → **Härtefall prüfen** », avec un lien qui pré-remplit son devis.

**4. La page Härtefall ne gère pas couronne + Verblendung, et son repli est mal nommé (04, 09).**
- **Vécu :** il ne peut choisir qu'un Befund ; « freiwillig, mit Beispielwerten vorbelegt » lui fait croire qu'il peut ignorer ce repli.
- **Recommandation :** permettre plusieurs Befunde (ou reprendre ceux de la page Zahnkrone) et renommer le repli : « **Ihr Heil- und Kostenplan** (Befund, Bonusheft, Betrag) – bitte prüfen ».

**5. « 15-25, 34-44 » incompréhensible (03, 08).**
- **Vécu :** hésitation de quelques secondes ; il répond « Ja » à l'intuition.
- **Texte de remplacement :** « Zahn vorne sichtbar? (Schneide-, Eckzahn oder vorderer Backenzahn: Nr. 15–25 oben, 34–44 unten) ».

**6. Incohérence sur la page Härtefall vide (04).**
- **Vécu :** on lui dit « Geben Sie Ihre eigenen Angaben ein… », mais on lui montre « Sie zahlen 601 € ».
- **Recommandation :** tant qu'il n'a rien saisi, masquer ou griser les lignes chiffrées, ou les étiqueter « Beispiel Weber ».

**7. Le vocabulaire « Festzuschuss » face à sa question « la caisse paie combien ? » (08).**
- **Recommandation :** renommer la ligne en « **Kasse zahlt** (Festzuschuss): 319,69 € », comme sur la page Härtefall, et harmoniser partout.

**8. Pas de « ce que le Bonusheft t'aurait fait gagner » sur Zahnkrone (08 comparé à 10).**
- **Vécu :** il n'a pas de Bonusheft et ne sait pas si ça vaut le coup de le commencer.
- **Recommandation :** reprendre les lignes de la page Vollprothese : « Mit 5 Jahren Bonusheft (70 %): … · Sie sparen … € ».

## 7. À garder

- Les titres-questions : « Zahnkrone: was die Kasse zahlt und was Sie zahlen ».
- Le résultat en gros chiffre avec sa ventilation par Befund ; le calcul se vérifie à la main (750 − 319,69 ≈ 430).
- Sur la page Zahnkrone, la prise en compte automatique de 1.3 avec la question « sichtbar ».
- « Die Nummer steht in Ihrem Plan neben jedem Zahn » : bonne aide pour lire son devis.
- Les « Details » qui disent que le matériau ne change pas la subvention.
- Le verdict Härtefall « Ja: Regelversorgung ganz bezahlt » : un modèle de clarté.
- La ligne « Sie sparen … € » de la page Vollprothese.
- Les signes de confiance : indépendance affichée, sources, « geprüft am 26. November 2026 ».

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10

*(Facilité : sur Zahnkrone, il trouve 430 € seul en moins d'une minute, avec une hésitation sur 15-25/34-44. S'il reste sur l'accueil, il obtient un chiffre faux sans le savoir. Utilité : sa réponse exacte est là ; la piste Härtefall, potentiellement la plus utile pour un apprenti, est mal raccordée.)*

Limite du test : tout repose sur les captures. Je n'ai pas vu si les cartes « Passende Rechner » sont cliquables (rien ne l'indique visuellement), ni la fin des pages coupées.
