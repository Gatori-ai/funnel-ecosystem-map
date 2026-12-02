import React, {useState,useRef,useEffect,useCallback,memo,createContext,useContext} from 'react';
import {createRoot} from 'react-dom/client';
import {ReactFlow,ReactFlowProvider,Background,Controls,MiniMap,Handle,Position,applyNodeChanges,applyEdgeChanges,addEdge,useReactFlow} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './style.css';
import {starter,kindList,kindColor,kindLabel,statusLabel,arrange,toCanvas,toModel,toFileText,fromFile} from './graph.js';
import {validateGraph,statuses,limits} from '../server/schema.js';

const name='Project Mapping System';

const key='funnel-ecosystem-prototype-v1';
const clone=x=>JSON.parse(JSON.stringify(x));
function readSaved(){try{const value=JSON.parse(localStorage.getItem(key));if(value){validateGraph(toModel(value));return value;}}catch{}return clone(starter);}
// The map's own kinds, status names and layout, read by every card.
const MapMeta=createContext({});
const BusinessNode=memo(function BusinessNode({data,selected}){
  const map=useContext(MapMeta);
  const vertical=map.layout==='TB';
  return <article className={`business-node ${selected?'chosen':''}`} style={{'--node-color':kindColor(map,data.kind)}}>
    <Handle type="target" position={vertical?Position.Top:Position.Left}/>
    <div className="node-top"><span>{kindLabel(map,data.kind)}</span><span className={`node-status ${data.status}`}>{statusLabel(map,data.status)}</span></div>
    <strong>{data.label}</strong><p>{data.description}</p>
    {data.owner&&<div className="node-owner">{data.owner}</div>}
    <Handle type="source" position={vertical?Position.Bottom:Position.Right}/>
  </article>;
});
const nodeTypes={business:BusinessNode};

function App(){
  const [graph,setGraph]=useState(readSaved);
  const [selection,setSelection]=useState(null);
  const [notice,setNotice]=useState('');
  const [storage,setStorage]=useState('Saved in this browser');
  const [present,setPresent]=useState(false);
  const [panelOpen,setPanelOpen]=useState(false);
  const [newKind,setNewKind]=useState('');
  const [history,setHistory]=useState({past:[],future:[]});
  const [showData,setShowData]=useState(false);
  const [saveName,setSaveName]=useState('');
  const [mapFile,setMapFile]=useState(null);
  const fileSync=useRef(null);
  const [library,setLibrary]=useState(()=>{try{return JSON.parse(localStorage.getItem(key+'-library'))||[];}catch{return [];}});
  const graphRef=useRef(graph),importRef=useRef();
  const {fitView,screenToFlowPosition}=useReactFlow();
  graphRef.current=graph;
  const direction=graph.layout||'LR';
  const mapMeta=React.useMemo(()=>({kinds:graph.kinds,statuses:graph.statuses,layout:graph.layout}),[graph.kinds,graph.statuses,graph.layout]);
  const fit=()=>setTimeout(()=>fitView({padding:0.2,duration:300,maxZoom:1}),80);
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(graph));if(!mapFile)setStorage('Saved in this browser');}catch{if(!mapFile)setStorage('Browser storage unavailable. Export to keep your map.');}},[graph,mapFile]);
  // Local mode: keep the map file and the canvas in step. Edits here are written to the file;
  // edits to the file (by the person's AI assistant or an editor) appear here.
  useEffect(()=>{if(!mapFile)return;const text=toFileText(graph);if(text===fileSync.current)return;const timer=setTimeout(()=>{fileSync.current=text;fetch('/api/map',{method:'PUT',headers:{'Content-Type':'application/json'},body:text}).then(async r=>{if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||'Could not save.');setStorage(`Saved to ${mapFile}`);}).catch(e=>setStorage(`Not saved to ${mapFile}: ${e.message}`));},400);return()=>clearTimeout(timer);},[graph,mapFile]);
  useEffect(()=>{
    let events;
    // The first load lays the file out fresh; later changes keep cards where they are on screen.
    const apply=(text,label)=>{const data=JSON.parse(text);const model=validateGraph(data);const next=fromFile(model,data,label?graphRef.current.nodes:[]);const grew=next.nodes.length!==graphRef.current.nodes.length;fileSync.current=toFileText(next);checkpoint();setGraph(next);setSelection(null);if(label)setNotice(label);if(grew)fit();};
    fetch('/api/map').then(r=>r.ok?r.json():null).then(info=>{
      if(!info||typeof info.file!=='string')return;
      setMapFile(info.file);setPanelOpen(true);setStorage(`Saved to ${info.file}`);
      if(info.text){try{apply(info.text);fit();}catch(e){setNotice(`${info.file} could not be read: ${e.message}`);}}
      else if(info.error){fileSync.current=toFileText(graphRef.current);setNotice(`${info.file} has a problem, so the editor kept this map and left the file alone. ${info.error}`);}
      events=new EventSource('/api/map/events');
      events.onmessage=m=>{const msg=JSON.parse(m.data);if(msg.error){setNotice(`${info.file} changed but has a problem, so the map stays as it was. ${msg.error}`);return;}try{apply(msg.text,`Map updated from ${info.file}.`);}catch(e){setNotice(`${info.file} could not be read: ${e.message}`);}};
    }).catch(()=>{});
    return()=>events?.close();
  },[]);
  const checkpoint=useCallback(()=>setHistory(h=>({past:[...h.past.slice(-29),clone(graphRef.current)],future:[]})),[]);
  function commit(next){checkpoint();setGraph(next);setSelection(null);}
  function undo(){if(!history.past.length)return;const previous=history.past.at(-1);setHistory(h=>({past:h.past.slice(0,-1),future:[clone(graph),...h.future]}));setGraph(previous);setSelection(null);}
  function redo(){if(!history.future.length)return;const next=history.future[0];setHistory(h=>({past:[...h.past,clone(graph)],future:h.future.slice(1)}));setGraph(next);setSelection(null);}
  const onNodesChange=useCallback(changes=>setGraph(g=>({...g,nodes:applyNodeChanges(changes,g.nodes)})),[]);
  const onEdgesChange=useCallback(changes=>setGraph(g=>({...g,edges:applyEdgeChanges(changes,g.edges)})),[]);
  function connect(params){checkpoint();setGraph(g=>({...g,edges:addEdge({...params,id:crypto.randomUUID(),type:'smoothstep',label:'',markerEnd:{type:'arrowclosed',color:'#6e675b'}},g.edges)}));}
  function editNode(field,value){setGraph(g=>({...g,nodes:g.nodes.map(n=>n.id===selection?.id?{...n,data:{...n.data,[field]:value}}:n)}));}
  function remove(){checkpoint();setGraph(g=>({...g,nodes:g.nodes.filter(n=>selection.type!=='node'||n.id!==selection.id),edges:g.edges.filter(e=>selection.type==='edge'?e.id!==selection.id:e.source!==selection.id&&e.target!==selection.id)}));setSelection(null);}
  function addKind(){const label=newKind.trim();if(!label)return;const list=kindList(graph);if(list.length>=limits.kinds){setNotice(`A map holds up to ${limits.kinds} categories.`);return;}const base=label.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'kind';let id=base,i=2;while(list.some(k=>k.id===id))id=`${base}-${i++}`;checkpoint();setGraph(g=>({...g,kinds:[...kindList(g),{id,label}],nodes:g.nodes.map(n=>n.id===selection?.id?{...n,data:{...n.data,kind:id}}:n)}));setNewKind('');}
  function addCard(){if(graph.nodes.length>=limits.nodes){setNotice(`A map holds up to ${limits.nodes} cards.`);return;}checkpoint();const id=crypto.randomUUID();const bounds=document.querySelector('.canvas').getBoundingClientRect();setGraph(g=>({...g,nodes:[...g.nodes,{id,type:'business',position:screenToFlowPosition({x:bounds.x+bounds.width/2,y:bounds.y+bounds.height/2}),data:{label:'New piece',kind:kindList(graph).some(k=>k.id==='offer')?'offer':kindList(graph)[0].id,description:'',owner:'',status:'idea'}}]}));setSelection({type:'node',id});}
  function layout(value=direction){checkpoint();setGraph(g=>arrange(g,value));fit();}
  function download(){const blob=new Blob([toFileText(graph)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=(graph.title||'business-map').replace(/[^a-z0-9]/gi,'-').toLowerCase()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  async function importMap(event){const file=event.target.files[0];if(!file)return;try{if(file.size>500000)throw new Error('Choose a JSON map under 500 KB.');const data=JSON.parse(await file.text());const canvasFormat=data.nodes?.[0]?.data;const model=validateGraph(canvasFormat?toModel(data):data);const next=fromFile(model,data);commit(next);setNotice('Map imported.');fit();}catch(e){setNotice('Import failed: '+e.message);}event.target.value='';}
  function saveCopy(){const name=saveName.trim()||graph.title;const next=[{id:crypto.randomUUID(),name,graph:clone(graph)},...library].slice(0,12);try{localStorage.setItem(key+'-library',JSON.stringify(next));setLibrary(next);setSaveName('');setNotice('Saved a map snapshot in this browser.');}catch{setNotice('Could not save. Export your map instead.');}}
  const node=selection?.type==='node'?graph.nodes.find(n=>n.id===selection.id):null;
  const edge=selection?.type==='edge'?graph.edges.find(e=>e.id===selection.id):null;
  return <main className={`app ${panelOpen?'sidebar-open':'canvas-first'} ${present?'presenting':''}`}>
    <header className="header"><img className="brand-mark" src="/gatori-enso.png" alt="" width="40" height="40"/><div className="brand"><b>{name}</b><span>Brought to you by <a href="https://gatori.ai" target="_blank" rel="noreferrer">Gatori.ai</a></span></div><div className="document-title"><input aria-label="Map title" value={graph.title} maxLength={120} onFocus={checkpoint} onChange={e=>setGraph(g=>({...g,title:e.target.value}))}/><span>{storage}</span></div><div className="header-actions"><a className="about-link" href="/about.html">About</a><button aria-pressed={panelOpen} onClick={()=>{setPanelOpen(!panelOpen);fit();}}>Tools</button><button onClick={()=>importRef.current.click()}>Import</button><button onClick={download}>Export JSON</button><button className="dark" onClick={()=>{setPresent(!present);fit();}}>{present?'Back to editing':'Present'}</button></div></header>
    <aside className="conversation"><div className="panel-heading"><h1>Map tools</h1><p>{mapFile?'This map is a file on your computer.':'Saved in this browser.'}</p></div>
      {mapFile?<div className="local-mode"><h2>Your AI edits this map</h2><p>The map is saved in <code>{mapFile}</code> in this folder. Ask the AI assistant you opened the folder with (Claude Code, Codex, Cursor) to change it, in plain words:</p><blockquote>Add a referral loop after the workshop, and mark the podcast as live.</blockquote><p>Any map works: a funnel, a whole business, a website's pages, a launch plan, an app's screens, a process. Starting a new one? Tell your assistant everything about it in one go, messy is fine. It draws a first draft and asks only what is missing.</p><p>The canvas updates as soon as the file changes. Your own edits here are saved to the same file, so the assistant always reads the latest map.</p></div>:<div className="local-mode"><h2>Let your AI edit this map</h2><p>This copy is not connected to a map file, so the map is kept in this browser. To have your AI assistant draw and change it, start the editor from the folder: double-click <code>Start {name}</code>, or run <code>npm start</code>.</p><p>Import and Export JSON work here either way.</p></div>}
    </aside>
    <section className="workspace" aria-label="Map workspace"><div className="toolbar"><div className="tool-group"><button onClick={addCard}>+ Add card</button><button onClick={()=>layout()} disabled={!graph.nodes.length}>Arrange</button><select aria-label="Layout direction" value={direction} onChange={e=>layout(e.target.value)}><option value="LR">Left to right</option><option value="TB">Top to bottom</option></select></div><div className="tool-group"><button aria-label="Undo" onClick={undo} disabled={!history.past.length}>↶ Undo</button><button aria-label="Redo" onClick={redo} disabled={!history.future.length}>↷</button><button onClick={fit}>Fit map</button></div></div>
      <div className="canvas"><MapMeta.Provider value={mapMeta}><ReactFlow nodes={graph.nodes} edges={graph.edges} nodeTypes={nodeTypes} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={connect} onNodeDragStart={checkpoint} onNodesDelete={checkpoint} onEdgesDelete={checkpoint} onNodeClick={(_,n)=>!present&&setSelection({type:'node',id:n.id})} onEdgeClick={(_,e)=>!present&&setSelection({type:'edge',id:e.id})} onPaneClick={()=>setSelection(null)} nodesDraggable={!present} nodesConnectable={!present} elementsSelectable={!present} deleteKeyCode={present?null:['Backspace','Delete']} fitView fitViewOptions={{padding:0.2,maxZoom:0.9}} minZoom={0.12} maxZoom={1.8} defaultEdgeOptions={{type:'smoothstep'}}><Background color="#cfc2af" gap={24} size={1}/><Controls showInteractive={false}/><MiniMap nodeColor={n=>kindColor(graph,n.data.kind)} pannable zoomable/></ReactFlow></MapMeta.Provider>
      {!graph.nodes.length&&<div className="empty-state"><h2>Your next idea starts here.</h2><p>Describe it on the left, or add your first card.</p></div>}
      {(node||edge)&&!present&&<aside className="inspector" aria-label="Edit selected item"><div className="inspector-title"><h2>{node?'Edit card':'Edit connection'}</h2><button aria-label="Close editor" onClick={()=>setSelection(null)}>×</button></div><fieldset>{node?<><label>Name<input value={node.data.label} maxLength={100} onFocus={checkpoint} onChange={e=>editNode('label',e.target.value)}/></label><label>Category<select value={node.data.kind} onFocus={checkpoint} onChange={e=>editNode('kind',e.target.value)}>{kindList(graph).map(k=><option key={k.id} value={k.id}>{k.label}</option>)}</select></label><div className="new-kind"><input aria-label="New category" placeholder="New category" value={newKind} maxLength={40} onChange={e=>setNewKind(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addKind();}}}/><button type="button" onClick={addKind} disabled={!newKind.trim()}>Add</button></div><label>Description<textarea value={node.data.description} maxLength={2000} onFocus={checkpoint} onChange={e=>editNode('description',e.target.value)}/></label><label>Owner<input value={node.data.owner} maxLength={80} placeholder="Who looks after this?" onFocus={checkpoint} onChange={e=>editNode('owner',e.target.value)}/></label><label>Status<select value={node.data.status} onFocus={checkpoint} onChange={e=>editNode('status',e.target.value)}>{statuses.map(s=><option key={s} value={s}>{statusLabel(graph,s)}</option>)}</select></label></>:<label>Connection label<input value={edge.label||''} maxLength={100} onFocus={checkpoint} onChange={e=>setGraph(g=>({...g,edges:g.edges.map(x=>x.id===edge.id?{...x,label:e.target.value}:x)}))}/></label>}<button className="danger" onClick={remove}>Delete {node?'card':'connection'}</button></fieldset></aside>}
      </div><footer className="canvas-footer"><div className="legend">{kindList(graph).filter(k=>graph.nodes.some(n=>n.data.kind===k.id)).map(k=><span key={k.id}><i style={{background:kindColor(graph,k.id)}}/>{k.label}</span>)}</div><span>{graph.nodes.length} cards · {graph.edges.length} connections</span></footer>
    </section>
    <section className="library"><details><summary>Saved maps <span>{library.length}</span></summary><div className="save-row"><input aria-label="Snapshot name" placeholder="Name this snapshot" value={saveName} onChange={e=>setSaveName(e.target.value)}/><button onClick={saveCopy}>Save copy</button></div>{library.map(item=><button className="saved-map" key={item.id} onClick={()=>{commit(clone(item.graph));fit();}}>{item.name}<span>Open ↗</span></button>)}<p>Stored on this device. Export JSON to move a map elsewhere.</p></details><button className="text-button" onClick={()=>setShowData(!showData)}>{showData?'Hide':'View'} map data</button></section>
    {notice&&<div className="notice" role="status">{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss notification">×</button></div>}
    {showData&&<div className="data-panel"><button onClick={()=>setShowData(false)}>Close</button><pre>{JSON.stringify(toModel(graph),null,2)}</pre></div>}
    <input ref={importRef} type="file" accept=".json,application/json" hidden onChange={importMap}/>
  </main>;
}
createRoot(document.getElementById('root')).render(<ReactFlowProvider><App/></ReactFlowProvider>);
