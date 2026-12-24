# SCOPE-HCLM et évolution des règles d’approbation

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Confier plus de commandes à un responsable peut-il rendre les approbations automatiques plus risquées ?

Le service achats modifie les droits d’approbation des commandes urgentes et pilotes. À scores d’IA constants, comparez les conclusions d’un audit global à celles d’audits distincts par type de commande.

[Ouvrir le laboratoire](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/ai-investment-confidence/raw/refs/heads/master/experiments/scope-hclm/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*SCOPE-HCLM: Ontology-grounded risk assurance for business analytics under policy change*  
Kim Phuc Tran · **En cours d’évaluation**

[![Taux d’erreur maximal des approbations automatiques](preview.webp)](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=fr)

### Origine de la recherche

Le projet collaboratif sur l’IA et les achats responsables a débuté en **2020**. SCOPE-HCLM examine quels résultats d’audit restent valables lorsque les règles d’approbation automatique changent.

## Première expérience

Avec les règles initiales, confiez une commande urgente au responsable. Pourquoi la borne globale augmente-t-elle ? Augmentez le nombre de contrôles et repérez quand la borne par groupe commence à baisser.

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Approbations automatiques | Borne globale | Borne par groupe | Interprétation |
|---|---:|---:|---:|---|
| Audits divergents | 47 | 17.02% | 8.51% | Seuls les audits par groupe justifient la règle révisée |
| Règles initiales | 60 | 10.00% | 8.33% | Les deux audits justifient la règle révisée |
| Délégation élargie | 54 | 31.48% | 22.22% | Aucun audit ne garantit le respect de la limite |

Sur 47 approbations automatiques, jusqu’à 8 pourraient être erronées selon l’audit global et 4 selon les audits par groupe. Le seuil de 12 % autorise 5 erreurs au plus. La règle conserve 1 commandes urgentes.

## Question de recherche et hypothèses

SCOPE-HCLM relie l’autorisation d’agir aux preuves qui la justifient. Que révèle un audit antérieur sur les erreurs possibles parmi les commandes admissibles selon la nouvelle règle ?

```text
Approvals = 45 + rush kept + pilots added   •   Risk bound = min(1, (old errors allowed + pilots added + new errors allowed) / approvals)
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Commandes urgentes à réexaminer | 0–15 sur 15 | 14 sur 15 |
| Commandes pilotes ajoutées | 0–40 sur 40 | 1 sur 40 |
| Nouvelles erreurs possibles | 0–10 commandes | 1 commandes |
| Taux d’erreur maximal | 1–30 % | 12 % |

Sur 100 commandes, l’IA en approuvait 45 ordinaires et 15 urgentes. L’audit global autorise six erreurs au plus. Les audits distincts en autorisent une sur les commandes ordinaires et quatre sur les urgentes. Par groupe, il reste donc au plus une erreur plus le minimum entre quatre et le nombre d’urgentes conservées.

Chacune des 40 commandes pilotes exclues pourrait être approuvée à tort. La marge de nouvelles erreurs permet à des approbations correctes de devenir erronées à effectifs constants. Les courbes montrent les pires cas selon ces limites, hors résultats du contrôle humain.

Les chiffres proviennent de scénarios simulés qui illustrent une question de recherche. Ils ne constituent ni des estimations empiriques ni une preuve d’efficacité sur le terrain.

## Exécution et vérification

Enregistrez `index.html` et ouvrez-le dans un navigateur. Les calculs et les exports s’effectuent en local. Après téléchargement, aucune installation, connexion Internet, création de compte ou transmission de données n’est nécessaire.

Avec Node.js 18 ou une version ultérieure, vérifiez le modèle et testez les trois scénarios prédéfinis ainsi que les 81 combinaisons de paramètres.

```bash
node model.test.js
node scenarios.test.js
```

La page autonome reprend le calcul de `model.js`. Après toute modification du modèle, lancez `node sync.js` pour actualiser la copie intégrée. Le tableau et la capture d’écran du README correspondent aux paramètres initiaux.

[Parcourir les logiciels de recherche](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
