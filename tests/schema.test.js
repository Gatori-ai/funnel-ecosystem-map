import test from 'node:test';
import assert from 'node:assert/strict';
import {validateGraph} from '../server/schema.js';

const card={id:'a',label:'Offer',kind:'offer',description:'',owner:'',status:'idea'};

test('a valid map passes and keeps only the model fields',()=>{
  const map=validateGraph({title:'T',nodes:[{...card,position:{x:1,y:2}}],edges:[]});
  assert.deepEqual(map.nodes[0],card);
});

test('errors name the card or connection and the field to fix',()=>{
  assert.throws(()=>validateGraph({title:'T',nodes:[{...card,kind:'product'}],edges:[]}),/Card 1 \("a"\): kind must be one of/);
  assert.throws(()=>validateGraph({title:'T',nodes:[card,{...card}],edges:[]}),/Card 2 \("a"\): id is used twice/);
  assert.throws(()=>validateGraph({title:'T',nodes:[card],edges:[{id:'e1',source:'a',target:'b',label:''}]}),/Connection 1 \("e1"\): target "b" is not a card id/);
  assert.throws(()=>validateGraph({title:'T',nodes:[{...card,status:'done'}],edges:[]}),/status must be one of idea, building, live/);
});

test('a map can name its own kinds, rename statuses and set its layout',()=>{
  const page={...card,id:'home',kind:'page',status:'live'};
  const map=validateGraph({title:'Site',kinds:[{id:'page',label:'Page'},{id:'form'}],statuses:{live:'Published'},layout:'TB',nodes:[page],edges:[]});
  assert.deepEqual(map.kinds,[{id:'page',label:'Page'},{id:'form',label:'form'}]);
  assert.deepEqual(map.statuses,{live:'Published'});
  assert.equal(map.layout,'TB');
  assert.throws(()=>validateGraph({title:'Site',kinds:[{id:'page'}],nodes:[card],edges:[]}),/kind must be one of page\.$/);
  assert.throws(()=>validateGraph({title:'T',nodes:[{...card,kind:'page'}],edges:[]}),/list them in the map's kinds field/);
  assert.throws(()=>validateGraph({title:'T',statuses:{done:'Done'},nodes:[card],edges:[]}),/"done" is not a status/);
  assert.throws(()=>validateGraph({title:'T',layout:'RL',nodes:[card],edges:[]}),/layout must be/);
});

test('an empty kinds list means the business kinds',()=>{
  const map=validateGraph({title:'T',kinds:[],nodes:[card],edges:[]});
  assert.equal(map.kinds,undefined);
});
