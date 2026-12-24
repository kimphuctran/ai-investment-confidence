# SCOPE-HCLM and changing approval rules

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Can sending more orders to a manager raise the risk of automatic approval?

A purchasing team changes who may approve rush orders and pilot orders. Keep the AI scores fixed and compare what an audit of all approvals can establish with what separate audits by order type add.

[Run this lab](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/) · [Download the standalone lab](https://github.com/kimphuctran/ai-investment-confidence/raw/refs/heads/master/experiments/scope-hclm/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*SCOPE-HCLM: Ontology-grounded risk assurance for business analytics under policy change*  
Kim Phuc Tran · **Under review**

[![Worst possible error rate among automatic approvals in the interactive lab](preview.webp)](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/)

### Research origins

The collaborative project on AI for responsible purchasing began in **2020**. SCOPE-HCLM examines which audit findings still apply when a purchasing team changes its rules for automatic approval.

## A first experiment

Start with Original rules and send one rush order to a manager. Why does the pooled bound rise? Keep increasing review and find where the bound using group audits starts to fall.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Automatic approvals | Pooled bound | Group bound | Interpretation |
|---|---:|---:|---:|---|
| Audits disagree | 47 | 17.02% | 8.51% | Only the group audits support the revised rule |
| Original rules | 60 | 10.00% | 8.33% | Both audits support the revised rule |
| Wider delegation | 54 | 31.48% | 22.22% | Neither audit establishes that the rule meets the limit |

Of 47 automatic approvals, up to 8 could be wrong under the pooled audit and 4 with group evidence. The 12% limit allows at most 5 errors. The rule keeps 1 rush orders.

## Research question and assumptions

SCOPE-HCLM links permission to act with the evidence supporting that action. This example asks how much an earlier audit can establish about errors among orders eligible under a revised policy.

```text
Approvals = 45 + rush kept + pilots added   •   Risk bound = min(1, (old errors allowed + pilots added + new errors allowed) / approvals)
```

| Input | Range | Initial value |
|---|---:|---:|
| Rush orders sent to review | 0–15 of 15 | 14 of 15 |
| Pilot orders added | 0–40 of 40 | 1 of 40 |
| Possible new errors | 0–10 orders | 1 orders |
| Error rate limit | 1–30 % | 12 % |

Of 100 orders, the AI originally approved 45 routine and 15 rush orders. The pooled audit allows at most six mistaken approvals. Separate audits allow at most one routine and four rush errors. With group evidence, the old errors still possible are one plus the smaller of four and the number of rush orders kept.

Any of the 40 previously excluded pilot orders could be wrong if approved. The new error allowance lets previously correct approvals become errors while group counts stay fixed. The curves show worst cases under these assumed limits. Human review outcomes are outside the calculation.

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

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
