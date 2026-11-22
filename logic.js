(function(root){
const barriers=[{id:'ramp',name:'Missing curb ramp',cost:4500,priority:5},{id:'sidewalk',name:'Uneven sidewalk',cost:3000,priority:4},{id:'door',name:'Raised entrance threshold',cost:2500,priority:3},{id:'crossing',name:'Difficult crossing',cost:4000,priority:2},{id:'path',name:'Narrow pathway',cost:3500,priority:1}];
const routes=[{name:'Drop-off → main entrance',points:5,barriers:['ramp','door']},{name:'Bus stop → main entrance',points:4,barriers:['sidewalk','door']},{name:'Community center → school',points:3,barriers:['crossing','path']}];
function evaluate(ids, bs=barriers, rs=routes){const chosen=new Set(ids);const completed=rs.filter(r=>r.barriers.every(id=>chosen.has(id)));return {ids:[...ids],completed,score:completed.reduce((s,r)=>s+r.points,0),cost:bs.filter(b=>chosen.has(b.id)).reduce((s,b)=>s+b.cost,0)};}
function compare(budget, bs=barriers, rs=routes){budget=Math.max(0,Number(budget)||0);let selected=[],spent=0;for(const b of [...bs].sort((a,b)=>b.priority-a.priority)){if(spent+b.cost<=budget){selected.push(b.id);spent+=b.cost;}}const baseline=evaluate(selected,bs,rs);let best=evaluate([],bs,rs);for(let mask=0;mask<(1<<bs.length);mask++){const candidate=evaluate(bs.filter((_,i)=>mask&(1<<i)).map(b=>b.id),bs,rs);if(candidate.cost<=budget&&(candidate.score>best.score||(candidate.score===best.score&&candidate.completed.length>best.completed.length)||(candidate.score===best.score&&candidate.completed.length===best.completed.length&&candidate.cost<best.cost)))best=candidate;}return {baseline,best};}
const communityExample = {
  barriers: [
    {id: 'library-ramp', name: 'Missing library curb ramp', cost: 4500, priority: 6},
    {id: 'ymca-sidewalk', name: 'Uneven sidewalk near YMCA', cost: 3000, priority: 5},
    {id: 'library-door', name: 'Raised library entrance threshold', cost: 2500, priority: 4},
    {id: 'ymca-door', name: 'Heavy YMCA entrance door', cost: 3200, priority: 3},
    {id: 'campus-crossing', name: 'Difficult campus crossing', cost: 4000, priority: 2},
    {id: 'campus-path', name: 'Narrow campus entrance path', cost: 3500, priority: 1}
  ],
  routes: [
    {name: 'Bus stop to public library', points: 5, barriers: ['library-ramp', 'library-door']},
    {name: 'Drop-off to YMCA entrance', points: 4, barriers: ['ymca-sidewalk', 'ymca-door']},
    {name: 'Sidewalk to campus visitor center', points: 3, barriers: ['campus-crossing', 'campus-path']}
  ]
};
const api={barriers,routes,communityExample,evaluate,compare};if(typeof module!=='undefined')module.exports=api;root.LastCurb=api;
})(typeof globalThis!=='undefined'?globalThis:this);