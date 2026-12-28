export const PLANES = ['horizon','portal','screen','wing'];
export const SCENES = {
  ochre: {title:'Ochre Passage',colors:['#9a7850','#d4b88c','#a94f37','#392d2b'],offsets:[0,-8,12,0]},
  salt: {title:'Salt Screen',colors:['#b7b6a4','#e0d9c4','#557477','#4b5352'],offsets:[0,10,-10,0]},
  midnight: {title:'Midnight Aperture',colors:['#272c46','#d1ab73','#745a82','#121923'],offsets:[0,-12,6,4]},
  vermilion: {title:'Vermilion Fold',colors:['#a9503c','#e1bd8b','#ac713d','#492d36'],offsets:[0,8,-6,-4]}
};

const integer = (v,low,high) => Number.isInteger(v) && v >= low && v <= high;
const clone = state => ({scene:state.scene,viewpoint:state.viewpoint,planes:state.planes.map(p=>({...p}))});

export function createState(scene='ochre') {
  if (!Object.hasOwn(SCENES,scene)) throw new RangeError('Unknown scene.');
  return {
    scene,viewpoint:0,
    planes:PLANES.map((id,rank)=>({id,rank,offset:SCENES[scene].offsets[rank],visible:true}))
  };
}

export function validate(state) {
  if (!state || !Object.hasOwn(SCENES,state.scene) || !integer(state.viewpoint,-12,12) ||
      !Array.isArray(state.planes) || state.planes.length!==4) throw new TypeError('Invalid graphic state.');
  const ids=new Set();
  const ranks=new Set();
  for (const p of state.planes) {
    if (!PLANES.includes(p.id)||ids.has(p.id)||ranks.has(p.rank)||
        !integer(p.rank,0,3)||!integer(p.offset,-30,30)||typeof p.visible!=='boolean') {
      throw new TypeError('Invalid plane arrangement.');
    }
    ids.add(p.id);
    ranks.add(p.rank);
  }
  return state;
}

export function transform(state) {
  validate(state);
  return state.planes.slice().sort((a,b)=>a.rank-b.rank).map(p=>({
    ...p,
    x:p.offset+state.viewpoint*(p.rank+1),
    color:SCENES[state.scene].colors[PLANES.indexOf(p.id)]
  }));
}

export function edit(state,action) {
  validate(state);
  const next=clone(state);
  if (action.type==='scene') return createState(action.value);
  if (action.type==='view') {
    if (!integer(action.value,-12,12)) throw new RangeError('Viewpoint outside the graphic range.');
    next.viewpoint=action.value;
    return next;
  }
  const p=next.planes.find(x=>x.id===action.id);
  if (!p) throw new RangeError('Unknown plane.');
  if (action.type==='offset') {
    if (!integer(action.value,-30,30)) throw new RangeError('Offset outside the graphic range.');
    p.offset=action.value;
  } else if (action.type==='rank') {
    if (!integer(action.value,0,3)) throw new RangeError('Unknown depth.');
    const other=next.planes.find(x=>x.rank===action.value);
    other.rank=p.rank;
    p.rank=action.value;
  } else if (action.type==='visible') {
    if (typeof action.value!=='boolean') throw new TypeError('Expected visibility flag.');
    p.visible=action.value;
  } else throw new RangeError('Unknown edit.');
  return validate(next);
}

export const HISTORY_LIMIT=48;

export function commit(history,action) {
  const next=edit(history.present,action);
  if (JSON.stringify(next)===JSON.stringify(history.present)) return history;
  return {present:next,past:[...history.past,clone(history.present)].slice(-HISTORY_LIMIT)};
}

export function undo(history) {
  if (!history.past.length) return history;
  return {present:clone(history.past.at(-1)),past:history.past.slice(0,-1)};
}

export function newHistory(scene='ochre') {
  return {present:createState(scene),past:[]};
}
