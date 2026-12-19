import test from 'node:test'
import assert from 'node:assert/strict'
import {daily,puzzle,story} from '../junior-core.mjs'
test('daily mission is stable all day and visits every world and subject',()=>{
 const seen=new Set()
 for(let n=1;n<=16;n++){
 const d=daily(new Date(2026,11,n,0));assert.deepEqual(d,daily(new Date(2026,11,n,23,59)));seen.add(d.world+'-'+d.topic)
 }
 assert.equal(seen.size,16)
})
test('every age and topic has three distinct choices and one solution',()=>{
 for(let a=0;a<3;a++)for(let t=0;t<4;t++)for(let i=0;i<100;i++){
 const q=puzzle(t,a,i);assert.equal(new Set(q.choices).size,3);assert.ok(q.choices.includes(q.answer));assert.ok(q.hint)
 }
})
test('each story path changes the adventure and preserves the selected friend',()=>{
 let stories=new Set()
 for(let w=0;w<4;w++)for(let f=0;f<3;f++)for(let r=0;r<2;r++){
 const text=story(w,f,r).join(' ');assert.ok(text.includes(['Pip','Luna','Bolt'][f]));assert.ok(!text.includes('undefined'));stories.add(text)
 }
 assert.equal(stories.size,24)
})
