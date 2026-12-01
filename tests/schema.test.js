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
