const model=require('./model.js');
const assert=require('node:assert/strict');
const values=r=>r.metrics.map(m=>m[1]);
const defaults=model.controls.map(c=>c[5]);
assert.deepEqual(defaults,model.presets[0][1]);
assert.deepEqual(model.presets.map(([,p])=>values(model.run(p))),[
  ['47','17.02%','8.51%'],
  ['60','10.00%','8.33%'],
  ['54','31.48%','22.22%']
]);
assert.match(model.run(defaults).verdict,/Only/);
assert.match(model.run([0,0,0,10]).verdict,/Both/);
assert.match(model.run([1,0,0,10]).verdict,/Only/);
assert.match(model.run([15,40,10,30]).verdict,/Neither/);
assert.deepEqual(values(model.run([15,0,0,1])),['45','13.33%','2.22%']);

// Independently enumerate feasible old errors. A worst case keeps every
// possible rush error in the automatically approved subset.
function enumerate(sent, groupEvidence) {
  let worst=0;
  for(let routine=0;routine<=6;routine++) {
    for(let rush=0;rush<=6-routine; rush++) {
      if(groupEvidence && (routine>1 || rush>4))continue;
      for(let removed=0;removed<=Math.min(rush,sent);removed++) {
        if(rush-removed<=15-sent)worst=Math.max(worst,routine+rush-removed);
      }
    }
  }
  return worst;
}
for(const n of [0,1,7,40])for(const shift of [0,1,10])for(const cap of [1,10,12,30]) {
  const {lines,labels}=model.run([0,n,shift,cap]);
  for(const sent of labels) {
    const count=60-sent+n;
    const risks=[false,true].map(grouped=>100*(enumerate(sent,grouped)+n+shift)/count);
    const current=model.run([sent,n,shift,cap]);
    assert.deepEqual(lines.map(([,ys])=>ys[sent]),[...risks,cap]);
    assert.deepEqual(values(current),[String(count),...risks.map(r=>r.toFixed(2)+'%')]);
    assert.ok(risks[0]>=risks[1] && risks[0]<=100);
    assert.match(current.verdict,risks[0]<=cap?/Both/:risks[1]<=cap?/Only/:/Neither/);
  }
}
