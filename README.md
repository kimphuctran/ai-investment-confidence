# AI forecasts and investment confidence

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim-Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## When would a factory commit to a machine it cannot easily resell?

A factory is considering a dedicated testing line. Its usual forecast puts the annual return at 6%. Managers gradually give an AI forecast more weight as they review the evidence over twelve quarters.

[Run this lab](https://kimphuctran.github.io/ai-investment-confidence/) · [Download the standalone lab](https://github.com/kimphuctran/ai-investment-confidence/raw/refs/heads/master/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*AI, Confidence, and Irreversible Investment under Fundamental Uncertainty: A Computational Economics Framework*  
Kim-Phuc Tran · **Under review**

[![Does the expected return clear the hurdle? in the interactive lab](preview.webp)](https://kimphuctran.github.io/ai-investment-confidence/)

### Research origins

The AI and data science programme for the fashion industry began in **2019**. It connected demand forecasting with operational decisions. This study asks how much confidence a manager needs in a forecast before committing to equipment that is difficult to resell.

## A first experiment

Compare the first two presets with the same AI estimate. Reduce the sunk cost share to zero. Can uncertainty alone still delay the decision in this model?

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Blended return | Required return | Commitment | Interpretation |
|---|---:|---:|---:|---|
| Evidence builds | 13.26% | 11.00% | Q4 | First commitment in quarter 4 |
| Low confidence | 9.87% | 11.00% | None | The project stays below or at the hurdle |
| Slow commitment | 12.78% | 12.80% | After Q12 | The return clears the hurdle after quarter 12 |

The blended return moves from 10.34% to 11.13% as managers give the AI estimate more weight. It now exceeds the 11.00% hurdle.

## Research question and assumptions

Human-Centered Computational Economics under Fundamental Uncertainty (HCCE-FU). The exercise separates the return an AI model predicts from the confidence a manager places in that prediction when a commitment is hard to reverse.

```text
Rₜ = 6 + c(1 − 0.75ᵗ)(A − 6)   •   H = 8 + 10uq
```

| Input | Range | Initial value |
|---|---:|---:|
| AI return estimate | 0–24 % | 16 % |
| Long-run confidence | 0–100 % | 75 % |
| Demand uncertainty | 0–100 % | 60 % |
| Sunk cost share | 0–100 % | 50 % |

A is the AI estimate in percentage points. Confidence c, uncertainty u and sunk share q are fractions. Managers close one quarter of the gap to their target confidence each period. Confidence measures managerial reliance on the forecast. The probability of a correct prediction is unspecified.

The hurdle combines an 8% financing rate with a premium of up to ten percentage points for uncertainty and irreversible costs. The first quarter with R above H triggers a simulated commitment. Later values show the same evaluation rule if the project were still open. All inputs are illustrative.

The numbers describe synthetic scenarios. This interactive example illustrates a research question. It provides no empirical estimates or evidence of real-world effectiveness.

## Run and verify

Save `index.html` and open it in a browser. All computations and exports run locally. No installation, account, internet connection or data upload is required after download.

With Node.js 18 or later, run the model checks and a sweep over the three presets and 81 combinations of control settings.

```bash
node model.test.js
node scenarios.test.js
```

The standalone page embeds the same calculation as `model.js`. After editing the model, use `node sync.js` to refresh the embedded copy. The README table and screenshot reflect the original settings.

[Explore the research software collection](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

## Related experiments in this repository

- [SCOPE-HCLM and changing approval rules](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/) · Can sending more orders to a manager raise the risk of automatic approval? [Source and assumptions](https://github.com/kimphuctran/ai-investment-confidence/tree/master/experiments/scope-hclm)  
  Related manuscript · [*SCOPE-HCLM: Ontology-grounded risk assurance for business analytics under policy change*](https://github.com/kimphuctran/ai-investment-confidence/tree/master/experiments/scope-hclm#related-manuscript)

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
