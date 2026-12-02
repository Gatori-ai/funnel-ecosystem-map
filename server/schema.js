// The kinds a map uses when it names none of its own: the business set.
export const kinds = ['audience','content','capture','nurture','offer','delivery','team','system'];
export const statuses = ['idea','building','live'];
export const layouts = ['LR','TB'];
export const limits = {nodes:150, edges:300, kinds:12};
const text = (v,max) => typeof v==='string' && v.length<=max;
const idPattern = /^[a-zA-Z0-9_-]+$/;
// Each message names the card or connection and the field, so a person or an AI editing the file can fix it.
export function validateGraph(g) {
  if(!g || typeof g!=='object') throw new Error('The map must be a JSON object with title, nodes and edges.');
  if(!text(g.title,120)) throw new Error('title must be text of at most 120 characters.');
  if(!Array.isArray(g.nodes) || !Array.isArray(g.edges)) throw new Error('nodes and edges must both be lists.');
  if(g.nodes.length>limits.nodes || g.edges.length>limits.edges) throw new Error(`Use at most ${limits.nodes} cards and ${limits.edges} connections.`);
  let ownKinds = null;
  if(g.kinds!==undefined && !(Array.isArray(g.kinds) && !g.kinds.length)) {
    if(!Array.isArray(g.kinds) || g.kinds.length>limits.kinds) throw new Error(`kinds must be a list of at most ${limits.kinds} entries, or left out to use the business kinds.`);
    const seen = new Set();
    ownKinds = g.kinds.map((k,i)=>{
      const where=`Kind ${i+1}${k && typeof k.id==='string'?` ("${k.id}")`:''}`;
      if(!k || typeof k!=='object') throw new Error(`${where} must be an object with id and label.`);
      if(!text(k.id,40) || !idPattern.test(k.id)) throw new Error(`${where}: id may hold only letters, digits, underscores and hyphens, at most 40.`);
      if(seen.has(k.id)) throw new Error(`${where}: id is used twice.`);
      if(k.label!==undefined && (!text(k.label,40) || !k.label.trim())) throw new Error(`${where}: label must be text of 1 to 40 characters.`);
      seen.add(k.id);
      return {id:k.id,label:k.label??k.id};
    });
  }
  const allowed = ownKinds ? ownKinds.map(k=>k.id) : kinds;
  let statusLabels = null;
  if(g.statuses!==undefined) {
    if(!g.statuses || typeof g.statuses!=='object' || Array.isArray(g.statuses)) throw new Error('statuses must be an object that renames idea, building and live, for example {"live":"Done"}.');
    for(const key of Object.keys(g.statuses)) {
      if(!statuses.includes(key)) throw new Error(`statuses: "${key}" is not a status. Rename only idea, building and live.`);
      if(!text(g.statuses[key],30) || !g.statuses[key].trim()) throw new Error(`statuses.${key} must be text of 1 to 30 characters.`);
    }
    statusLabels = Object.fromEntries(statuses.filter(s=>g.statuses[s]).map(s=>[s,g.statuses[s]]));
  }
  if(g.layout!==undefined && !layouts.includes(g.layout)) throw new Error('layout must be "LR" (left to right) or "TB" (top to bottom).');
  const ids = new Set();
  g.nodes.forEach((n,i)=>{
    const where=`Card ${i+1}${n && typeof n.id==='string'?` ("${n.id}")`:''}`;
    if(!n || typeof n!=='object') throw new Error(`${where} must be an object.`);
    if(!text(n.id,80) || !idPattern.test(n.id)) throw new Error(`${where}: id may hold only letters, digits, underscores and hyphens, at most 80.`);
    if(ids.has(n.id)) throw new Error(`${where}: id is used twice.`);
    if(!text(n.label,100) || !n.label.trim()) throw new Error(`${where}: label must be text of 1 to 100 characters.`);
    if(!allowed.includes(n.kind)) throw new Error(`${where}: kind must be one of ${allowed.join(', ')}${ownKinds?'':'. To use other kinds, list them in the map\'s kinds field'}.`);
    if(!text(n.description,2000)) throw new Error(`${where}: description must be text of at most 2000 characters (use "" when empty).`);
    if(!text(n.owner,80)) throw new Error(`${where}: owner must be text of at most 80 characters (use "" when unknown).`);
    if(!statuses.includes(n.status)) throw new Error(`${where}: status must be one of ${statuses.join(', ')}. To show other words, rename them in the map's statuses field.`);
    ids.add(n.id);
  });
  const edges = new Set();
  g.edges.forEach((e,i)=>{
    const where=`Connection ${i+1}${e && typeof e.id==='string'?` ("${e.id}")`:''}`;
    if(!e || typeof e!=='object') throw new Error(`${where} must be an object.`);
    if(!text(e.id,80) || !e.id) throw new Error(`${where}: id must be text of 1 to 80 characters.`);
    if(edges.has(e.id)) throw new Error(`${where}: id is used twice.`);
    if(!ids.has(e.source)) throw new Error(`${where}: source "${e.source}" is not a card id.`);
    if(!ids.has(e.target)) throw new Error(`${where}: target "${e.target}" is not a card id.`);
    if(!text(e.label,100)) throw new Error(`${where}: label must be text of at most 100 characters (use "" when empty).`);
    edges.add(e.id);
  });
  return {
    title:g.title,
    ...(ownKinds?{kinds:ownKinds}:{}),
    ...(statusLabels&&Object.keys(statusLabels).length?{statuses:statusLabels}:{}),
    ...(g.layout?{layout:g.layout}:{}),
    nodes:g.nodes.map(({id,label,kind,description,owner,status})=>({id,label,kind,description,owner,status})),
    edges:g.edges.map(({id,source,target,label})=>({id,source,target,label})),
  };
}
const str = {type:'string'};
// What the hosted AI must return. kinds may be empty, which means the business kinds.
export const graphSchema = {type:'object',additionalProperties:false,required:['title','summary','kinds','nodes','edges'],properties:{
  title:str,summary:str,
  kinds:{type:'array',items:{type:'object',additionalProperties:false,required:['id','label'],properties:{id:str,label:str}}},
  nodes:{type:'array',items:{type:'object',additionalProperties:false,required:['id','label','kind','description','owner','status'],properties:{id:str,label:str,kind:str,description:str,owner:str,status:{type:'string',enum:statuses}}}},
  edges:{type:'array',items:{type:'object',additionalProperties:false,required:['id','source','target','label'],properties:{id:str,source:str,target:str,label:str}}},
}};
