import {PLANES,SCENES,newHistory,commit,undo,transform} from './model.mjs?v=754e7d7c704f';

const $=id=>document.getElementById(id);
const ns='http://www.w3.org/2000/svg';
let history=newHistory();
let selected='portal';
const shape={
  horizon:'M-120 0H760V360H-120Z',
  portal:'M70 24H570V338H70Z M215 132V338H425V132Q320 42 215 132Z',
  screen:'M160 44L315 84V320H160Z M365 60L490 39V320H365Z',
  wing:'M-45 0H95L146 360H-45Z M685 0H545L494 360H685Z'
};

function svg(tag,attrs,parent) {
  const n=document.createElementNS(ns,tag);
  for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,String(v));
  parent.append(n);
  return n;
}

function element(tag,value,parent) {
  const e=document.createElement(tag);
  e.textContent=value;
  parent.append(e);
  return e;
}

function menu(id,min,max,labels) {
  const target=$(id);
  for(let n=min;n<=max;n++) {
    const o=element('option',labels?labels[n]:String(n),target);
    o.value=String(n);
  }
}

function render() {
  const state=history.present;
  const sorted=transform(state);
  const p=state.planes.find(x=>x.id===selected);
  $('scene').value=state.scene;
  $('plane').value=selected;
  $('view').value=state.viewpoint;
  $('offset').value=p.offset;
  $('rank').value=p.rank;
  $('visible').checked=p.visible;
  $('undo').disabled=history.past.length===0;
  $('scene-title').textContent=SCENES[state.scene].title;
  $('view-readout').textContent='Viewpoint '+state.viewpoint+' · '+sorted.filter(x=>x.visible).length+'/4 visible';
  $('layers').replaceChildren();
  $('readout').replaceChildren();
  for (const plane of sorted) {
    if (plane.visible) {
      const g=svg('g',{'data-plane':plane.id,transform:'translate('+plane.x+' 0)'},$('layers'));
      svg('path',{d:shape[plane.id],fill:plane.color,'fill-rule':'evenodd',stroke:'#201b20','stroke-width':1},g);
      if (plane.id==='screen') {
        for (let x=176;x<310;x+=25) {
          svg('path',{d:'M'+x+' 91V319',stroke:'#eee2c9','stroke-opacity':'.25','stroke-width':2},g);
        }
      }
      if (plane.id==='horizon') {
        svg('path',{d:'M-120 290H760V360H-120Z',fill:'#211e25','fill-opacity':'.24'},g);
      }
    }
    const tr=document.createElement('tr');
    const header=element('th',plane.id,tr);
    header.scope='row';
    for (const value of [plane.rank,plane.offset,state.viewpoint*(plane.rank+1),plane.x,plane.visible?'Yes':'No']) {
      element('td',String(value),tr);
    }
    tr.dataset.plane=plane.id;
    $('readout').append(tr);
  }
  $('status').textContent=SCENES[state.scene].title+' · '+selected+' selected · '+history.past.length+' undo steps.';
}

function apply(action) {
  history=commit(history,action);
  render();
}

menu('view',-12,12);
menu('offset',-30,30);
menu('rank',0,3,['0 · farthest','1 · behind','2 · ahead','3 · nearest']);
for (const [id,scene] of Object.entries(SCENES)) {
  const option=element('option',scene.title,$('scene'));
  option.value=id;
}
for (const id of PLANES) {
  const option=element('option',id,$('plane'));
  option.value=id;
}
$('scene').addEventListener('change',()=>apply({type:'scene',value:$('scene').value}));
$('plane').addEventListener('change',()=>{selected=$('plane').value;render();});
$('view').addEventListener('change',()=>apply({type:'view',value:Number($('view').value)}));
$('offset').addEventListener('change',()=>apply({type:'offset',id:selected,value:Number($('offset').value)}));
$('rank').addEventListener('change',()=>apply({type:'rank',id:selected,value:Number($('rank').value)}));
$('visible').addEventListener('change',()=>apply({type:'visible',id:selected,value:$('visible').checked}));
$('undo').addEventListener('click',()=>{history=undo(history);render();});
$('reset').addEventListener('click',()=>{history=newHistory(history.present.scene);selected='portal';render();});
render();
