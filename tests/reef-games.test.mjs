import test from 'node:test'
import assert from 'node:assert/strict'
import {puzzle} from '../reef-games.mjs'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
test('all levels have solvable puzzles and exactly one valid choice at each step',()=>{
 for(let repeat=0;repeat<100;repeat++)for(let level=0;level<3;level++)for(let r=0;r<5;r++){
  const m=puzzle(0,level,r)
  assert.deepEqual(m.answer.map(i=>m.options[i]),m.sequence)
  assert.ok(new Set(m.sequence).size>1)
  const f=puzzle(1,level,r)
  assert.equal(f.options.filter(v=>v.right===f.options[f.answer[0]].right).length,1)
  const s=puzzle(2,level,r)
  assert.equal(s.rule,r%2)
  assert.deepEqual(s.options.filter(pair=>pair[s.rule]===s.reference[s.rule]),[s.options[s.answer[0]]])
  assert.notEqual(s.options[s.answer[0]][1-s.rule],s.reference[1-s.rule])
 }
})
class Node {
 children=[];style={setProperty(){}};classList={add(){}}
 append(n){this.children.push(n)}
 set innerHTML(s){this.children=Array.from(s.matchAll(/<i class=|<span>/g),()=>new Node())}
 replaceChildren(){this.children=[]}
 get firstChild(){return this.children[0]}
 setAttribute(){}
 focus(){}
}
const code=readFileSync(new URL('../reef-games.js',import.meta.url),'utf8').replace(/^import .*\n/,'')
for(const lang of ['en','bg'])test(lang+' play, hints, retries, reset and completion',()=>{
 const nodes={}
 const ctx=vm.createContext({document:{documentElement:{lang},getElementById:id=>nodes[id]??=new Node(),createElement:()=>new Node()},puzzle})
 vm.runInContext(code,ctx)
 for(const level of nodes.ages.children)for(const [g,mode] of nodes.modes.children.entries()){
  level.onclick();mode.onclick()
  for(let r=0;r<5;r++){
   assert.equal(vm.runInContext('round',ctx),r)
   nodes.help.onclick()
   if(!g){nodes.help.onclick();nodes.help.onclick()}
   const {answer}=vm.runInContext('q',ctx)
   nodes.board.children[(answer[0]+1)%nodes.board.children.length].onclick()
   assert.ok(nodes.note.textContent)
   assert.ok(nodes.next.hidden)
   for(const i of answer)nodes.board.children[i].onclick()
   assert.equal(nodes.next.hidden,false)
   nodes.next.onclick()
  }
  assert.equal(vm.runInContext('round',ctx),0)
  nodes.reset.onclick()
 }
})
test('no trackers, network calls or persistent scores',()=>{
 for(const file of ['brain-games.html','brain-games-bg.html','reef-games.js','reef-games.mjs']){
  assert.doesNotMatch(readFileSync(new URL('../'+file,import.meta.url),'utf8'),/visitor-counts|insights\/script|localStorage|sessionStorage|fetch\(|sendBeacon|XMLHttpRequest/)
 }
})
