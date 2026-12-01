export const kinds = ['audience','content','capture','nurture','offer','delivery','team','system'];
export const statuses = ['idea','building','live'];
const text = (v,max) => typeof v==='string' && v.length<=max;
// Each message names the card or connection and the field, so a person or an AI editing the file can fix it.
export function validateGraph(g) {
  if(!g || typeof g!=='object') throw new Error('The map must be a JSON object with title, nodes and edges.');
  if(!text(g.title,120)) throw new Error('title must be text of at most 120 characters.');
  if(!Array.isArray(g.nodes) || !Array.isArray(g.edges)) throw new Error('nodes and edges must both be lists.');
  if(g.nodes.length>60 || g.edges.length>120) throw new Error('Use at most 60 cards and 120 connections.');
  const ids = new Set();
  g.nodes.forEach((n,i)=>{
    const where=`Card ${i+1}${n && typeof n.id==='string'?` ("${n.id}")`:''}`;
    if(!n || typeof n!=='object') throw new Error(`${where} must be an object.`);
    if(!text(n.id,80) || !/^[a-zA-Z0-9_-]+$/.test(n.id)) throw new Error(`${where}: id may hold only letters, digits, underscores and hyphens, at most 80.`);
    if(ids.has(n.id)) throw new Error(`${where}: id is used twice.`);
    if(!text(n.label,100) || !n.label.trim()) throw new Error(`${where}: label must be text of 1 to 100 characters.`);
    if(!kinds.includes(n.kind)) throw new Error(`${where}: kind must be one of ${kinds.join(', ')}.`);
    if(!text(n.description,600)) throw new Error(`${where}: description must be text of at most 600 characters (use "" when empty).`);
    if(!text(n.owner,80)) throw new Error(`${where}: owner must be text of at most 80 characters (use "" when unknown).`);
    if(!statuses.includes(n.status)) throw new Error(`${where}: status must be one of ${statuses.join(', ')}.`);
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
  return {title:g.title,nodes:g.nodes.map(({id,label,kind,description,owner,status})=>({id,label,kind,description,owner,status})),edges:g.edges.map(({id,source,target,label})=>({id,source,target,label}))};
}
const str = {type:'string'};
export const graphSchema = {type:'object',additionalProperties:false,required:['title','summary','nodes','edges'],properties:{
  title:str,summary:str,nodes:{type:'array',items:{type:'object',additionalProperties:false,required:['id','label','kind','description','owner','status'],properties:{id:str,label:str,kind:{type:'string',enum:kinds},description:str,owner:str,status:{type:'string',enum:statuses}}}},
  edges:{type:'array',items:{type:'object',additionalProperties:false,required:['id','source','target','label'],properties:{id:str,source:str,target:str,label:str}}},
}};
