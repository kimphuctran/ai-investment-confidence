const model = {
  title: 'AI forecasts and investment confidence',
  area: 'Computational economics',
  question: 'When would a factory commit to a machine it cannot easily resell?',
  description: 'A factory is considering a dedicated testing line. Its usual forecast puts the annual return at 6%. Managers gradually give an AI forecast more weight as they review the evidence over twelve quarters.',
  reference: 'Human-Centered Computational Economics under Fundamental Uncertainty (HCCE-FU). The exercise separates the return an AI model predicts from the confidence a manager places in that prediction when a commitment is hard to reverse.',
  controls: [
    ['AI return estimate', '%', 0, 24, 1, 16],
    ['Long-run confidence', '%', 0, 100, 5, 75],
    ['Demand uncertainty', '%', 0, 100, 5, 60],
    ['Sunk cost share', '%', 0, 100, 5, 50]
  ],
  presets: [
    ['Evidence builds', [16, 75, 60, 50]],
    ['Low confidence', [16, 40, 60, 50]],
    ['Slow commitment', [20, 50, 80, 60]]
  ],
  chart: 'Does the expected return clear the hurdle?',
  x: 'Quarter',
  y: 'Annual return (%)',
  formula: 'Rₜ = 6 + c(1 − 0.75ᵗ)(A − 6)   •   H = 8 + 10uq',
  notes: [
    'A is the AI estimate in percentage points. Confidence c, uncertainty u and sunk share q are fractions. Managers close one quarter of the gap to their target confidence each period. Confidence measures managerial reliance on the forecast. The probability of a correct prediction is unspecified.',
    'The hurdle combines an 8% financing rate with a premium of up to ten percentage points for uncertainty and irreversible costs. The first quarter with R above H triggers a simulated commitment. Later values show the same evaluation rule if the project were still open. All inputs are illustrative.'
  ],
  exercise: 'Compare the first two presets with the same AI estimate. Reduce the sunk cost share to zero. Can uncertainty alone still delay the decision in this model?',
  run([estimate, confidence, uncertainty, sunk]) {
    const labels = Array.from({length: 13}, (_, t) => t);
    const hurdle = 8 + 10 * (uncertainty / 100) * (sunk / 100);
    const gain = (estimate - 6) * confidence / 100;
    const curve = labels.map(t => 6 + gain * (1 - 0.75 ** t));
    const first = curve.findIndex(rate => rate > hurdle + 1e-10);
    const limit = 6 + gain;
    const pct = n => n.toFixed(2) + '%';
    const q12 = curve[curve.length - 1];
    let verdict, detail;
    if (first >= 0) {
      verdict = 'First commitment in quarter ' + first;
      detail = 'The blended return moves from ' + pct(curve[first-1]) + ' to ' + pct(curve[first]) +
        ' as managers give the AI estimate more weight. It now exceeds the ' + pct(hurdle) + ' hurdle.';
    } else if (limit > hurdle + 1e-10) {
      verdict = 'The return clears the hurdle after quarter 12';
      detail = 'The return approaches ' + pct(limit) + ', above the ' + pct(hurdle) +
        ' hurdle. Confidence builds too slowly to clear it by quarter 12, when the return is ' + pct(q12) + '.';
    } else {
      verdict = 'The project stays below or at the hurdle';
      detail = 'At the chosen confidence target the return approaches ' + pct(limit) +
        '. Financing and the sunk cost premium require more than ' + pct(hurdle) + ', so waiting alone cannot trigger a commitment.';
    }
    return {
      metrics: [
        ['Blended return', pct(q12), 'At the end of quarter 12'],
        ['Required return', pct(hurdle), 'Financing plus uncertainty premium'],
        ['Commitment', first >= 0 ? 'Q' + first : limit > hurdle + 1e-10 ? 'After Q12' : 'None', 'First quarter above the hurdle']
      ],
      verdict, detail, labels,
      lines: [
        ['Blended return', curve],
        ['Hurdle', labels.map(() => hurdle)],
        ['Financing rate', labels.map(() => 8)]
      ]
    };
  }
};
if(typeof module!=='undefined')module.exports=model;
