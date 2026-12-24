# SCOPE-HCLM en veranderende goedkeuringsregels

[English](README.md) · [Français](README.fr.md) · **Nederlands** · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Kan het risico van automatische goedkeuring stijgen als een manager meer orders beoordeelt?

De inkoopafdeling wijzigt wie spoedorders en proeforders mag goedkeuren. Houd de AI-scores gelijk en vergelijk wat een gezamenlijke audit aantoont met de extra informatie uit audits per ordertype.

[Open het lab](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=nl) · [Download de zelfstandige versie](https://github.com/kimphuctran/ai-investment-confidence/raw/refs/heads/master/experiments/scope-hclm/index.html) · [Bekijk de berekening](model.js) · [Controleer de voorbeelden](model.test.js)

## Bijbehorend manuscript

*SCOPE-HCLM: Ontology-grounded risk assurance for business analytics under policy change*  
Kim Phuc Tran · **In beoordeling**

[![Hoogst mogelijke foutpercentage bij automatische goedkeuring](preview.webp)](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=nl)

### Achtergrond van het onderzoek

Het samenwerkingsproject over AI en verantwoord inkopen begon in **2020**. SCOPE-HCLM onderzoekt welke auditbevindingen geldig blijven als de inkoopafdeling de regels voor automatische goedkeuring wijzigt.

## Een eerste experiment

Begin met de oorspronkelijke regels en stuur één spoedorder naar de manager. Waarom stijgt de gezamenlijke bovengrens? Verhoog het aantal controles tot de grens op basis van groepsaudits begint te dalen.

Kies **Vastzetten om te vergelijken** voordat u een instelling wijzigt. Vergelijk de opgeslagen en actuele waarden boven de grafiek. Met **Numerieke resultaten bekijken** ziet u de meetpunten. Met **CSV exporteren** bewaart u de huidige reeks en met **JSON opslaan** de volledige vergelijking.

| Scenario | Automatisch goedgekeurd | Gezamenlijke bovengrens | Bovengrens per groep | Interpretatie |
|---|---:|---:|---:|---|
| Tegenstrijdige audits | 47 | 17.02% | 8.51% | Alleen de groepsaudits ondersteunen de nieuwe regel |
| Oorspronkelijke regels | 60 | 10.00% | 8.33% | Beide audits ondersteunen de nieuwe regel |
| Ruimere delegatie | 54 | 31.48% | 22.22% | Geen van beide audits toont aan dat de regel aan de grens voldoet |

Van 47 automatische goedkeuringen kunnen er volgens de gezamenlijke audit maximaal 8 fout zijn en volgens de groepsaudits 4. Bij 12% zijn hoogstens 5 fouten toegestaan. De regel behoudt 1 spoedorders.

## Onderzoeksvraag en aannames

SCOPE-HCLM koppelt de bevoegdheid om te handelen aan het onderliggende bewijs. Wat zegt een eerdere audit over fouten bij orders die onder de nieuwe regel in aanmerking komen?

```text
Approvals = 45 + rush kept + pilots added   •   Risk bound = min(1, (old errors allowed + pilots added + new errors allowed) / approvals)
```

| Invoer | Bereik | Beginwaarde |
|---|---:|---:|
| Te beoordelen spoedorders | 0–15 van 15 | 14 van 15 |
| Toegevoegde proeforders | 0–40 van 40 | 1 van 40 |
| Mogelijke nieuwe fouten | 0–10 orders | 1 orders |
| Maximaal foutpercentage | 1–30 % | 12 % |

Van 100 orders keurde AI eerst 45 gewone en 15 spoedorders goed. De gezamenlijke audit laat maximaal zes fouten toe. Aparte audits laten één fout bij gewone en vier bij spoedorders toe. Per groep blijven hoogstens één plus het minimum van vier en het aantal behouden spoedorders aan oude fouten mogelijk.

Elk van de 40 eerder uitgesloten proeforders kan ten onrechte worden goedgekeurd. De marge voor nieuwe fouten laat eerder juiste goedkeuringen fout worden bij vaste groepsgroottes. De curves tonen de ongunstigste gevallen binnen die grenzen. Menselijke beoordelingen tellen niet mee.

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

[Bekijk alle 17 interactieve onderzoekslabs](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=nl)
