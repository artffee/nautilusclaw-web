import {test} from 'node:test'
import assert from 'node:assert/strict'
import {charts,clues,roomCount,audioPattern} from '../voyage-core.mjs'
test('eight bilingual worlds with three solvable clues at all levels',()=>{
 assert.equal(charts.length,8)
 for(let i=0;i<8;i++)for(let age=0;age<3;age++)for(let n=0;n<24;n++)for(const bg of [false,true]){
  const set=clues(i,age,n,bg)
  assert.equal(set.length,3)
  for(const q of set){assert.ok(q.q&&q.art&&q.hint&&q.answer);assert.equal(new Set(q.choices).size,3);assert.ok(q.choices.includes(q.answer))}
  assert.equal(set[2].answer,'★●▲◆'[(n+age+2)%4])
  assert.equal(audioPattern(age,n).length,3+age)
 }
})
test('repeat stamps do not unlock extra rooms',()=>{
 assert.deepEqual([[],[0],[0,0],[1,8],[1,8,2,9]].map(roomCount),[1,2,2,3,4])
})
test('daily mystery arithmetic and visual signals agree with the answers',()=>{
 for(let n=0;n<48;n++)for(const age of [0,1,2]){
  const [math,,signal]=clues(n%8,age,n,false)
  const [a,b]=math.art.split(/ [×+] /).map(s=>age===0?s.trim().split(' ').length:Number(s))
  assert.equal(Number(math.answer),age===2?a*b:a+b)
  const last=signal.art.trim().split(/ +/).at(-2)
  assert.equal(signal.answer,'★●▲◆'[('★●▲◆'.indexOf(last)+1)%4])
 }
})
