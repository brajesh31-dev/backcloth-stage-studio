import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {PLANES,SCENES,createState,validate,edit,transform,newHistory,commit,undo,HISTORY_LIMIT} from '../site/model.mjs';

function permutations(items) {
  if (!items.length) return [[]];
  return items.flatMap((value,i)=>permutations(items.filter((_,j)=>i!==j)).map(r=>[value,...r]));
}
const ranks=permutations([0,1,2,3]);

test('four original presets have distinct identity, color and position',()=>{
  assert.equal(Object.keys(SCENES).length,4);
  for (const scene of Object.keys(SCENES)) {
    const state=createState(scene);
    assert.deepEqual(state.planes.map(p=>p.id),PLANES);
    assert.deepEqual(state.planes.map(p=>p.rank),[0,1,2,3]);
    assert.equal(state.viewpoint,0);
    assert.ok(state.planes.every(p=>p.visible));
    assert.deepEqual(transform(state).map(p=>p.x),state.planes.map(p=>p.offset));
  }
});

test('all 24 depth permutations, 25 viewpoints and 61 offsets, independent repeated-addition geometry',()=>{
  let cases=0;
  for (const order of ranks) {
    for(let view=-12;view<=12;view++) {
      for(let offset=-30;offset<=30;offset++) {
        const state=createState('ochre');
        state.viewpoint=view;
        state.planes.forEach((p,i)=>{
          p.rank=order[i];
          p.offset=(i%2)?-offset:offset;
        });
        const actual=transform(state);
        for(let depth=0;depth<4;depth++) {
          const i=order.indexOf(depth);
          const p=state.planes[i];
          let sum=p.offset;
          for(let step=0;step<=depth;step++) sum+=view;
          assert.equal(actual[depth].id,p.id);
          assert.equal(actual[depth].rank,depth);
          assert.equal(actual[depth].x,sum);
        }
        cases++;
      }
    }
  }
  assert.equal(cases,36600);
});

test('every occupied depth exchange keeps all four unique ranks',()=>{
  let cases=0;
  for (const order of ranks) {
    for (let i=0;i<4;i++) {
      for(let rank=0;rank<4;rank++) {
        const state=createState();
        state.planes.forEach((p,j)=>{p.rank=order[j]});
        const expected=order.slice();
        const j=order.indexOf(rank);
        [expected[i],expected[j]]=[expected[j],expected[i]];
        const after=edit(state,{type:'rank',id:PLANES[i],value:rank});
        assert.deepEqual(after.planes.map(p=>p.rank),expected);
        assert.deepEqual(state.planes.map(p=>p.rank),order);
        cases++;
      }
    }
  }
  assert.equal(cases,384);
});

test('all 16 visibility subsets preserve exact rank and offsets',()=>{
  for(let mask=0;mask<16;mask++) {
    let state=createState('salt');
    for(let i=0;i<4;i++) state=edit(state,{type:'visible',id:PLANES[i],value:Boolean(mask&(1<<i))});
    assert.deepEqual(transform(state).map(p=>p.visible),PLANES.map((_,i)=>Boolean(mask&(1<<i))));
    assert.deepEqual(transform(state).map(p=>p.x),[0,10,-10,0]);
  }
});

test('worked geometry and actual undo stack restore order and position',()=>{
  let h=newHistory();
  const initial=structuredClone(h.present);
  for(const action of [{type:'view',value:7},{type:'offset',id:'portal',value:20},{type:'rank',id:'portal',value:3},{type:'visible',id:'screen',value:false}]) {
    h=commit(h,action);
  }
  assert.deepEqual(transform(h.present).map(x=>[x.id,x.x,x.visible]),[
    ['horizon',7,true],['wing',14,true],['screen',33,false],['portal',48,true]
  ]);
  h=undo(h);
  assert.equal(transform(h.present)[2].visible,true);
  h=undo(h);
  assert.deepEqual(transform(h.present).map(x=>[x.id,x.x]),[['horizon',7],['portal',34],['screen',33],['wing',28]]);
  h=undo(undo(h));
  assert.deepEqual(h.present,initial);
  assert.equal(h.past.length,0);
});

test('no-op edits, preset change and bounded history',()=>{
  let h=newHistory();
  assert.equal(commit(h,{type:'view',value:0}),h);
  assert.equal(commit(h,{type:'rank',id:'portal',value:1}),h);
  const changed=commit(h,{type:'scene',value:'midnight'});
  assert.equal(changed.present.scene,'midnight');
  assert.deepEqual(undo(changed).present,h.present);
  for(let i=0;i<70;i++) h=commit(h,{type:'view',value:i%2?1:2});
  assert.equal(h.past.length,HISTORY_LIMIT);
  for(let i=0;i<HISTORY_LIMIT;i++) h=undo(h);
  assert.equal(h.past.length,0);
  assert.equal(undo(h),h);
});

test('out-of-bound actions, unknown identities and colliding ranks rejected',()=>{
  for(const action of [{type:'view',value:13},{type:'view',value:1.2},{type:'rank',id:'portal',value:-1},{type:'offset',id:'portal',value:31},{type:'rank',id:'not-plane',value:0},{type:'visible',id:'portal',value:1},{type:'scene',value:'__proto__'}]) {
    assert.throws(()=>edit(createState(),action));
  }
  const bad=createState();
  bad.planes[1].rank=0;
  assert.throws(()=>validate(bad),TypeError);
});

test('ten pages, nine canonical URLs, eleven original SVGs and exact assets',()=>{
  const base=new URL('../site/',import.meta.url);
  const read=name=>fs.readFileSync(new URL(name,base));
  const files=fs.readdirSync(base).filter(x=>x.endsWith('.html'));
  assert.equal(files.length,10);
  const canon=[];
  const references=new Set();
  for(const name of files) {
    const html=read(name).toString();
    const expected='https://brajesh31-dev.github.io/backcloth-stage-studio/'+(name==='index.html'?'':name);
    const actual=Array.from(html.matchAll(/<link rel="canonical" href="([^"]+)">/g),m=>m[1]);
    assert.deepEqual(actual,name==='404.html'?[]:[expected]);
    canon.push(...actual);
    assert.ok(html.includes("default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'"));
    for (const match of html.matchAll(/(?:href|src)="\.\/([^"#?]*)(?:\?v=([0-9a-f]{12}))?"/g)) {
      const f=match[1]||'index.html';
      assert.ok(read(f).length>0,f);
      if(match[2]) {
        assert.equal(crypto.createHash('sha256').update(read(f)).digest('hex').slice(0,12),match[2]);
        references.add(f);
      }
    }
  }
  assert.equal(canon.length,9);
  assert.equal(new Set(canon).size,9);
  const art=fs.readdirSync(new URL('art/',base));
  assert.equal(art.length,11);
  const hashes=art.map(x=>crypto.createHash('sha256').update(read('art/'+x)).digest('hex'));
  assert.equal(new Set(hashes).size,11);
  const app=read('lab.mjs').toString();
  assert.ok(app.includes('model.mjs?v='+crypto.createHash('sha256').update(read('model.mjs')).digest('hex').slice(0,12)));
  assert.equal(references.size,13);
  assert.ok(read('sitemap.xml').toString().includes(canon[0]));
});
