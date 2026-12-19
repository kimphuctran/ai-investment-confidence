const model = {
  title: 'SCOPE-HCLM and changing approval rules',
  area: 'Business analytics',
  question: 'Can sending more orders to a manager raise the risk of automatic approval?',
  description: 'A purchasing team changes who may approve rush orders and pilot orders. Keep the AI scores fixed and compare what an audit of all approvals can establish with what separate audits by order type add.',
  reference: 'SCOPE-HCLM links permission to act with the evidence supporting that action. This example asks how much an earlier audit can establish about errors among orders eligible under a revised policy.',
  controls: [
    ['Rush orders sent to review', 'of 15', 0, 15, 1, 14],
    ['Pilot orders added', 'of 40', 0, 40, 1, 1],
    ['Possible new errors', 'orders', 0, 10, 1, 1],
    ['Error rate limit', '%', 1, 30, 1, 12]
  ],
  presets: [
    ['Audits disagree', [14, 1, 1, 12]],
    ['Original rules', [0, 0, 0, 10]],
    ['Wider delegation', [15, 9, 2, 12]]
  ],
  chart: 'Worst possible error rate among automatic approvals',
  x: 'Rush orders sent to a manager',
  y: 'Errors per 100 approvals',
  formula: 'Approvals = 45 + rush kept + pilots added   •   Risk bound = min(1, (old errors allowed + pilots added + new errors allowed) / approvals)',
  notes: [
    'Of 100 orders, the AI originally approved 45 routine and 15 rush orders. The pooled audit allows at most six mistaken approvals. Separate audits allow at most one routine and four rush errors. With group evidence, the old errors still possible are one plus the smaller of four and the number of rush orders kept.',
    'Any of the 40 previously excluded pilot orders could be wrong if approved. The new error allowance lets previously correct approvals become errors while group counts stay fixed. The curves show worst cases under these assumed limits. Human review outcomes are outside the calculation.'
  ],
  exercise: 'Start with Original rules and send one rush order to a manager. Why does the pooled bound rise? Keep increasing review and find where the bound using group audits starts to fall.',
  run([reviewed, pilots, shift, limit]) {
    // Error budgets can concentrate on the retained orders. Group information
    // limits that concentration as rush orders move to manual review.
    const assess = sent => {
      const kept = 15 - sent;
      const approvals = 45 + kept + pilots;
      const worst = old => Math.min(approvals, old + pilots + shift);
      const pooled = worst(6);
      const grouped = worst(Math.min(6, 1 + Math.min(4, kept)));
      return { approvals, pooled, grouped };
    };
    const labels = Array.from({length: 16}, (_, i) => i);
    const rows = labels.map(assess);
    const { approvals, pooled, grouped } = rows[reviewed];
    // Use counts for the decision so that equality at the limit is admissible.
    const passes = errors => 100 * errors <= limit * approvals;
    const rate = errors => (100 * errors / approvals).toFixed(2) + '%';
    const verdict = passes(pooled) ? 'Both audits support the revised rule'
      : passes(grouped) ? 'Only the group audits support the revised rule'
      : 'Neither audit establishes that the rule meets the limit';
    return {
      metrics: [
        ['Automatic approvals', String(approvals), 'Out of 100 purchase orders'],
        ['Pooled bound', rate(pooled), 'Using the original combined audit'],
        ['Group bound', rate(grouped), 'Adding evidence by order type']
      ],
      verdict,
      detail: 'Of ' + approvals + ' automatic approvals, up to ' + pooled + ' could be wrong under the pooled audit and ' +
        grouped + ' with group evidence. The ' + limit + '% limit allows at most ' +
        Math.floor(limit * approvals / 100) + ' errors. The rule keeps ' + (15 - reviewed) + ' rush orders.',
      labels,
      lines: [
        ['Pooled audit', rows.map(r => 100 * r.pooled / r.approvals)],
        ['Group audits', rows.map(r => 100 * r.grouped / r.approvals)],
        ['Error limit', labels.map(() => limit)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
