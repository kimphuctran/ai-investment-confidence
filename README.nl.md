# AI-prognoses en investeringsvertrouwen

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim-Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Wanneer zou een fabriek investeren in een machine die moeilijk door te verkopen is?

Een fabriek overweegt een speciale testlijn. De gebruikelijke prognose gaat uit van 6% rendement per jaar. Gedurende twaalf kwartalen beoordelen managers de gegevens en laten ze de AI-prognose steeds zwaarder meewegen.

[Open het lab](https://kimphuctran.github.io/ai-investment-confidence/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/ai-investment-confidence/raw/refs/heads/master/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*AI, Confidence, and Irreversible Investment under Fundamental Uncertainty: A Computational Economics Framework*  
Kim-Phuc Tran · **In beoordeling**

[![Ligt het verwachte rendement boven de drempel?](preview.webp)](https://kimphuctran.github.io/ai-investment-confidence/?lang=nl)

### Achtergrond van het onderzoek

Het programma over AI en datawetenschap in de mode koppelde in **2019** vraagvoorspelling aan operationele beslissingen. Hoeveel vertrouwen in een voorspelling heeft een manager nodig om te investeren in een machine die moeilijk door te verkopen is?

## Een eerste experiment

Vergelijk de eerste twee scenario’s met dezelfde AI-schatting. Zet het aandeel verzonken kosten op nul. Kan onzekerheid alleen de beslissing in dit model nog vertragen?

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Gewogen rendement | Vereist rendement | Investering | Interpretatie |
|---|---:|---:|---:|---|
| Meer bewijs | 13.26% | 11.00% | K4 | Eerste investering in kwartaal 4 |
| Weinig vertrouwen | 9.87% | 11.00% | Geen | Het rendement blijft op of onder de drempel |
| Late investering | 12.78% | 12.80% | Na K12 | Het rendement komt na kwartaal 12 boven de drempel |

Het gewogen rendement stijgt van 10.34% naar 11.13% doordat managers de AI-schatting zwaarder laten meewegen. Het ligt nu boven de drempel van 11.00%.

## Onderzoeksvraag en aannames

Mensgerichte computationele economie onder fundamentele onzekerheid (HCCE-FU). Bij een moeilijk terug te draaien investering onderscheiden we het door AI voorspelde rendement van het vertrouwen dat een manager in die voorspelling heeft.

```text
Rₜ = 6 + c(1 − 0.75ᵗ)(A − 6)   •   H = 8 + 10uq
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Rendement volgens AI | 0–24 % | 16 % |
| Vertrouwen op lange termijn | 0–100 % | 75 % |
| Onzekerheid over de vraag | 0–100 % | 60 % |
| Aandeel verzonken kosten | 0–100 % | 50 % |

A is de AI-schatting in procentpunten. Vertrouwen c, onzekerheid u en het aandeel verzonken kosten q zijn fracties. Elke periode overbruggen managers een kwart van de afstand tot hun beoogde vertrouwen. Dit meet hoe sterk ze op de prognose steunen. De kans op een juiste voorspelling is niet gespecificeerd.

De drempel bestaat uit 8% financieringsrente plus maximaal tien procentpunten voor onzekerheid en onomkeerbare kosten. De simulatie investeert in het eerste kwartaal waarin R groter is dan H. Latere waarden tonen dezelfde regel als de beslissing nog open zou staan. Alle invoer is illustratief.

De cijfers komen uit gesimuleerde scenario’s die een onderzoeksvraag illustreren. Ze zijn geen empirische schattingen en tonen de effectiviteit in de praktijk niet aan.

## Uitvoeren en controleren

Sla `index.html` op en open het bestand in een browser. Alle berekeningen en exports gebeuren lokaal. Na het downloaden zijn geen installatie, account, internetverbinding of gegevensupload nodig.

Gebruik Node.js 18 of hoger om het model, de drie voorbeeldscenario’s en de 81 parametercombinaties te controleren.

```bash
node model.test.js
node scenarios.test.js
```

De zelfstandige pagina bevat dezelfde berekening als `model.js`. Voer na een wijziging in het model `node sync.js` uit om de ingesloten versie bij te werken. De tabel en de schermafbeelding in de README tonen de oorspronkelijke instellingen.

[Bekijk de onderzoekssoftware](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Verwante experimenten in deze repository

- [SCOPE-HCLM en veranderende goedkeuringsregels](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=nl) · Kan het risico van automatische goedkeuring stijgen als een manager meer orders beoordeelt? [Broncode en aannames](https://github.com/kimphuctran/ai-investment-confidence/tree/master/experiments/scope-hclm)  
  Bijbehorend manuscript · [*SCOPE-HCLM: Ontology-grounded risk assurance for business analytics under policy change*](https://github.com/kimphuctran/ai-investment-confidence/tree/master/experiments/scope-hclm#related-manuscript)

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
