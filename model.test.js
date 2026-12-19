const model=require('./model.js');
const assert=require('node:assert/strict');
const trial=(...args)=>model.run(args);
const values=(...args)=>trial(...args).metrics.map(m=>m[1]);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9);
assert.deepEqual(model.presets.map(p=>values(...p[1])[2]),['Q4','None','After Q12']);
const base=trial(16,75,60,50);
near(base.lines[0][1][1],7.875);
near(base.lines[1][1][0],11);
assert.ok(base.lines[0][1][3]<11&&base.lines[0][1][4]>11);
// A tie is insufficient. Here the first return is 6 + 8/4 = 8%.
assert.equal(values(14,100,0,0)[2],'Q2');
assert.equal(values(14,25,0,0)[2],'None');
assert.equal(values(0,100,0,0)[2],'None');
for(const u of [0,50,100]){
  assert.deepEqual(trial(16,75,u,0),trial(16,75,0,100));
  assert.deepEqual(trial(0,0,u,80),trial(24,0,u,80));
  for (const q of [0,50,100]){
    const [returns,hurdles]=trial(20,80,u,q).lines;
    for(let i=1;i<=12;++i){
      near(returns[1][i],0.75*returns[1][i-1]+0.25*(6+0.8*14));
      near(hurdles[1][i],8+u*q/1000);
    }
  }
}
