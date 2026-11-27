#!/bin/bash
# Passage unique : statique (si code changé), puis sous le verrou contrôles navigateur + captures. $1 = dossier du tour.
S=/Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/eigenanteilrechner.de
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique $S auto $S/reports/$1/captures \
  --langue=de-DE --site=eigenanteilrechner.de \
  /de/ /de/zahnkrone-kosten/ /de/zahnersatz-haertefall/ /de/kuenstliche-befruchtung-kosten/ /de/zahnspange-kosten/ \
  --neuf '/de/zahnbruecke-kosten/|choisir=#zahnbruecke-kosten-zahnbruecke-kosten-fehlend=2|taper=#zahnbruecke-kosten-zahnbruecke-kosten-verbl=2|choisir=#zahnbruecke-kosten-zahnbruecke-kosten-bonus=1|taper=#zahnbruecke-kosten-zahnbruecke-kosten-rechnung=2150' \
  --neuf '/de/zahnkrone-kosten/|choisir=#zahnkrone-kosten-zahnkrone-kosten-verbl=1|choisir=#zahnkrone-kosten-zahnkrone-kosten-bonus=0|taper=#zahnkrone-kosten-zahnkrone-kosten-rechnung=750' \
  --neuf '/de/zahnersatz-haertefall/|taper=#zahnersatz-haertefall-zahnersatz-haertefall-einkommen=1450|taper=#zahnersatz-haertefall-zahnersatz-haertefall-ang=0|ouvrir=details[data-repli]|choisir=#zahnersatz-haertefall-zahnersatz-haertefall-befund=15|choisir=#zahnersatz-haertefall-zahnersatz-haertefall-bonus=0|taper=#zahnersatz-haertefall-zahnersatz-haertefall-rechnung=1100' \
  --neuf '/de/vollprothese-ohne-bonusheft/|taper=#vollprothese-ohne-bonusheft-vollprothese-ohne-bonusheft-rechnung=1100' > $S/reports/logs/$1-passage.log 2>&1; echo "exit=$?" >> $S/reports/logs/$1-passage.log
