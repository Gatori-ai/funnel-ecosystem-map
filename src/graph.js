import dagre from '@dagrejs/dagre';
import {kinds as businessKinds} from '../server/schema.js';

export const kinds = businessKinds;
// Gatori Ink card colors, in the order kinds are listed. A map with its own kinds takes them in turn.
export const palette = ['#5177a6','#836c9c','#42897b','#bd8a37','#ce704b','#658b53','#9b6982','#697d87'];
export const colors = Object.fromEntries(kinds.map((k,i)=>[k,palette[i]]));
// The kinds a map uses: its own list, or the business kinds.
export const kindList = graph => graph?.kinds?.length ? graph.kinds : kinds.map(id=>({id,label:id}));
export function kindColor(graph, kind) { const i = kindList(graph).findIndex(k=>k.id===kind); return i<0 ? '#6e675b' : palette[i%palette.length]; }
export function kindLabel(graph, kind) { return kindList(graph).find(k=>k.id===kind)?.label || kind; }
export const statusLabel = (graph, status) => graph?.statuses?.[status] || status;
const meta = graph => ({...(graph.kinds?.length?{kinds:graph.kinds}:{}),...(graph.statuses&&Object.keys(graph.statuses).length?{statuses:graph.statuses}:{}),...(graph.layout?{layout:graph.layout}:{})});
export function arrange(graph, direction = graph.layout || 'LR') {
  const g = new dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}));
  g.setGraph({rankdir:direction, nodesep:45, ranksep:90, marginx:40, marginy:40});
  graph.nodes.forEach(n => g.setNode(n.id,{width:230,height:180}));
  graph.edges.forEach(e => g.setEdge(e.source,e.target));
  dagre.layout(g);
  return {...graph,layout:direction,nodes:graph.nodes.map(n=>({...n,position:{x:g.node(n.id).x-115,y:g.node(n.id).y-90}}))};
}
export function toCanvas(graph, oldNodes = [], preserve = false) {
  const previous = new Map(oldNodes.map(n=>[n.id,n]));
  const next = arrange({title:graph.title,...meta(graph),nodes:graph.nodes.map(n=>({id:n.id,type:'business',position:{x:0,y:0},data:{label:n.label,kind:n.kind,description:n.description,owner:n.owner,status:n.status}})),edges:graph.edges.map(e=>({...e,type:'smoothstep',markerEnd:{type:'arrowclosed',color:'#6e675b'},style:{stroke:'#6e675b',strokeWidth:1.6}}))});
  if(!graph.layout) delete next.layout;
  if(preserve) {
    next.nodes = next.nodes.map(n=>previous.has(n.id)?{...n,position:previous.get(n.id).position}:n);
    const placed=next.nodes.filter(n=>previous.has(n.id));
    for(const n of next.nodes.filter(n=>!previous.has(n.id))) {
      while(placed.some(p=>Math.abs(p.position.x-n.position.x)<270&&Math.abs(p.position.y-n.position.y)<220)) n.position.y+=225;
      placed.push(n);
    }
  }
  return next;
}
export function toModel(graph) {
  return {title:graph.title,...meta(graph),nodes:graph.nodes.map(n=>({id:n.id,label:n.data.label,kind:n.data.kind,description:n.data.description||'',owner:n.data.owner||'',status:n.data.status||'idea'})),edges:graph.edges.map(e=>({id:e.id,source:e.source,target:e.target,label:typeof e.label==='string'?e.label:''}))};
}
// The file format: the map model plus each card's position. Used by Export JSON and by the local map file.
export function toFileText(graph) {
  const model = toModel(graph);
  model.nodes = model.nodes.map((n,i)=>({...n,position:{x:Math.round(graph.nodes[i].position.x),y:Math.round(graph.nodes[i].position.y)}}));
  return JSON.stringify({version:2,...model},null,2)+'\n';
}
// Reads a validated model back onto the canvas. Cards with a position keep it; cards the
// file names without one keep their place on screen, and new ones are placed beside the rest.
export function fromFile(model, data, oldNodes = []) {
  const next = toCanvas(model, oldNodes, true);
  next.nodes = next.nodes.map((n,i)=>{const p=data.nodes?.[i]?.position;return Number.isFinite(p?.x)&&Number.isFinite(p?.y)?{...n,position:{x:p.x,y:p.y}}:n;});
  return next;
}
export const examples = {
  funnel: 'Build a creator funnel: short videos and a podcast lead to a free guide. The guide starts a five-email welcome series, which invites people to a live workshop. Workshop attendees can join a membership or apply for private coaching. Membership includes a community and monthly sessions. Show the alternate paths.',
  website: 'Map the sitemap for a coaching website: a home page linking to About, Programs, Podcast and Contact. Programs has a page for each of three programs, and each program page ends in an application form. The podcast page lists episodes, and every episode links to the free guide signup. Lay it out top to bottom.',
  plan: 'Make a game plan for launching a new online course in eight weeks: decide the promise and price, outline the modules, record the lessons, build the sales page and checkout, write the launch emails, run a free live class, open the cart for one week, then onboard the first students. Show what depends on what and who owns each part.',
  ecosystem: 'Map an education business ecosystem. A founder creates a podcast and newsletter. Both attract entrepreneurs to workshops. Workshops lead to a membership and a certification program. An operations lead coordinates delivery, a community manager supports members, and a CRM connects registration, email, and customer records. Show business flows and supporting relationships.',
};
export const starter = toCanvas({title:'From first hello to belonging',nodes:[
  {id:'content',label:'Short-form content',kind:'content',description:'Share ideas that bring new people in.',owner:'',status:'idea'},
  {id:'podcast',label:'Podcast',kind:'content',description:'Build trust through longer conversations.',owner:'',status:'idea'},
  {id:'guide',label:'Free guide',kind:'capture',description:'Give people a useful first result.',owner:'',status:'idea'},
  {id:'email',label:'Welcome sequence',kind:'nurture',description:'Help subscribers take the next step.',owner:'',status:'idea'},
  {id:'workshop',label:'Live workshop',kind:'offer',description:'Teach the method together.',owner:'',status:'idea'},
  {id:'membership',label:'Membership',kind:'offer',description:'Continue learning with community.',owner:'',status:'idea'},
  {id:'coaching',label:'Private coaching',kind:'offer',description:'A path for more personal support.',owner:'',status:'idea'},
  {id:'community',label:'Community & sessions',kind:'delivery',description:'Deliver support and ongoing practice.',owner:'',status:'idea'},
],edges:[['content','guide'],['podcast','guide'],['guide','email'],['email','workshop'],['workshop','membership'],['workshop','coaching'],['membership','community']].map(([source,target],i)=>({id:`edge-${i}`,source,target,label:''}))});
