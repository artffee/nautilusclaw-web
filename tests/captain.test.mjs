import test from 'node:test'
import assert from 'node:assert/strict'
import {routes,trail,validLog,total,add} from '../captain.mjs'
test('each of 36 authored steps is solvable with one answer and a hint',()=>{
 assert.equal(routes.length,4)
 for(let w=0;w<4;w++)for(let age=0;age<3;age++)for(let step=0;step<3;step++){
  const q=trail(w,age,step)
  assert.ok(q.title&&q.art&&q.hint)
  assert.equal(new Set(q.choices).size,3)
  assert.equal(q.choices.filter(x=>x===q.answer).length,1)
  if(q.letter)assert.match(q.letter,/^[A-Z]$/)
 }
})
test('practice and stories stay distinct across visits and midnight',()=>{
 const a=[]
 let session=add(a,1,'missions')
 session=add(a,2,'puzzles','F',session)
 add(a,2,'puzzles','F',session)
 add(a,2,'stories')
 assert.equal(a.length,3)
 assert.deepEqual(total(a,7),{missions:1,puzzles:2,letters:['F'],stories:1})
 assert.equal(total(a,8).missions,0)
 assert.equal(total(a,9).letters.length,0)
 assert.ok(validLog(a))
 assert.ok(!validLog([null]))
})
