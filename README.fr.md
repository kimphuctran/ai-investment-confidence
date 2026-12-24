# Prévisions de l’IA et confiance dans l’investissement

[English](README.md) · **Français** · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim-Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Quand une usine investirait-elle dans une machine difficile à revendre ?

Une usine envisage une ligne d’essais dédiée. Sa prévision habituelle donne un rendement annuel de 6 %. Sur douze trimestres, les responsables examinent les données et accordent peu à peu plus de poids à la prévision de l’IA.

[Ouvrir le laboratoire](https://kimphuctran.github.io/ai-investment-confidence/?lang=fr) · [Télécharger la version autonome](https://github.com/kimphuctran/ai-investment-confidence/raw/refs/heads/master/index.html) · [Examiner le calcul](model.js) · [Vérifier les exemples](model.test.js)

## Manuscrit associé

*AI, Confidence, and Irreversible Investment under Fundamental Uncertainty: A Computational Economics Framework*  
Kim-Phuc Tran · **En cours d’évaluation**

[![Le rendement attendu dépasse-t-il le seuil requis ?](preview.webp)](https://kimphuctran.github.io/ai-investment-confidence/?lang=fr)

### Origine de la recherche

Le programme lancé en **2019** sur l’IA et la science des données dans la mode reliait prévision de la demande et décisions opérationnelles. Quelle confiance accorder à une prévision avant d’acheter un équipement difficile à revendre ?

## Première expérience

Comparez les deux premiers scénarios à estimation de l’IA identique. Ramenez la part irrécupérable à zéro. L’incertitude seule peut-elle encore retarder la décision dans ce modèle ?

Avant de modifier un paramètre, choisissez **Épingler pour comparer**. Comparez les valeurs enregistrées aux valeurs actuelles au-dessus du graphique. **Afficher les résultats chiffrés** donne les points de la courbe. **Exporter en CSV** enregistre la série actuelle et **Enregistrer en JSON** conserve la comparaison détaillée.

| Scénario | Rendement pondéré | Rendement requis | Investissement | Interprétation |
|---|---:|---:|---:|---|
| Les preuves s’accumulent | 13.26% | 11.00% | T4 | Premier investissement au trimestre 4 |
| Faible confiance | 9.87% | 11.00% | Aucun | Le rendement reste inférieur ou égal au seuil |
| Décision tardive | 12.78% | 12.80% | Après T12 | Le rendement dépasse le seuil après le trimestre 12 |

Le rendement pondéré passe de 10.34 % à 11.13 % à mesure que les responsables donnent plus de poids à la prévision de l’IA. Il dépasse désormais le seuil de 11.00 %.

## Question de recherche et hypothèses

Économie computationnelle centrée sur l’humain en situation d’incertitude fondamentale (HCCE-FU). Pour un investissement difficile à annuler, l’exercice distingue le rendement prévu par l’IA de la confiance que le responsable accorde à cette prévision.

```text
Rₜ = 6 + c(1 − 0.75ᵗ)(A − 6)   •   H = 8 + 10uq
```

| Paramètre | Plage | Valeur initiale |
|---|---:|---:|
| Rendement estimé par l’IA | 0–24 % | 16 % |
| Confiance à long terme | 0–100 % | 75 % |
| Incertitude sur la demande | 0–100 % | 60 % |
| Part des coûts irrécupérables | 0–100 % | 50 % |

A désigne l’estimation de l’IA en points de pourcentage. La confiance c, l’incertitude u et la part irrécupérable q sont des fractions. À chaque période, les responsables comblent un quart de l’écart avec leur cible de confiance. La confiance indique à quel point ils se fient à la prévision. La probabilité qu’elle soit exacte reste inconnue.

Le seuil ajoute au taux de financement de 8 % une prime pouvant atteindre dix points pour l’incertitude et les coûts irréversibles. La simulation déclenche l’investissement au premier trimestre où R dépasse H. Les valeurs suivantes appliquent la même règle comme si la décision restait ouverte. Les données sont illustratives.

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

## Expériences associées dans ce dépôt

- [SCOPE-HCLM et évolution des règles d’approbation](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=fr) · Confier plus de commandes à un responsable peut-il rendre les approbations automatiques plus risquées ? [Code et hypothèses](https://github.com/kimphuctran/ai-investment-confidence/tree/master/experiments/scope-hclm)  
  Manuscrit associé · [*SCOPE-HCLM: Ontology-grounded risk assurance for business analytics under policy change*](https://github.com/kimphuctran/ai-investment-confidence/tree/master/experiments/scope-hclm#related-manuscript)

[Découvrir les 17 laboratoires interactifs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=fr)
