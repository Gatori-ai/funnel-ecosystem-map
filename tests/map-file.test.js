import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {mapFilePlugin} from '../server/map-file.js';

// Runs the plugin behind a plain HTTP server, the way Vite mounts it at /api/map.
async function serve(root) {
  let handler;
  const httpServer = http.createServer((req, res) => {
    if(!req.url.startsWith('/api/map')) { res.statusCode = 404; return res.end(); }
    req.url = req.url.slice('/api/map'.length) || '/';
    handler(req, res);
  });
  mapFilePlugin({root, file:'maps/map.json'}).configureServer({middlewares:{use:(_, h) => { handler = h; }}, httpServer});
  await new Promise(r => httpServer.listen(0, '127.0.0.1', r));
  return {url:`http://127.0.0.1:${httpServer.address().port}/api/map`, close:() => new Promise(r => httpServer.close(r))};
}

const map = {title:'Plan', kinds:[{id:'task',label:'Task'}], nodes:[{id:'a',label:'Start',kind:'task',description:'',owner:'',status:'idea'}], edges:[]};

test('the map file is written, read back, and refused when invalid', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pms-'));
  const server = await serve(root);
  try {
    let res = await fetch(server.url);
    assert.deepEqual(await res.json(), {file:path.join('maps','map.json'), text:null});
    res = await fetch(server.url, {method:'PUT', body:JSON.stringify(map)});
    assert.equal(res.status, 200);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root, 'maps', 'map.json'), 'utf8')), map);
    res = await fetch(server.url);
    assert.deepEqual(JSON.parse((await res.json()).text), map);
    res = await fetch(server.url, {method:'PUT', body:JSON.stringify({...map, nodes:[{...map.nodes[0], kind:'page'}]})});
    assert.equal(res.status, 400);
    assert.match((await res.json()).error, /Card 1 \("a"\): kind must be one of task/);
    res = await fetch(server.url, {headers:{origin:'https://elsewhere.example'}});
    assert.equal(res.status, 403);
  } finally { await server.close(); }
});
