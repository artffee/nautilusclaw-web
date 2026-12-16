import test from 'node:test'
import assert from 'node:assert/strict'
import * as core from '../robot-core.mjs'
import * as art from '../robot-art.mjs'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
test('factory trays, circuits and coding routes',()=>{
 for(let n=2;n<=4;n++)for(let r=0;r<300;r++){
  const a=core.assembly(n)
  a.trays.forEach((v,i)=>{assert.equal(new Set(v).size,n);assert.ok(v.includes(a.model[i]))})
  const map=core.codeBoard(n+1)
  assert.deepEqual(core.run(map.path,n+1,map.safe),{i:(n+1)**2-1,error:false})
  const tiles=core.circuit(n)
  assert.ok(!core.connected(tiles,n).has(n*n-1))
  const seen=new Set([0])
  for(const i of seen)for(let d=0;d<4;d++){
   const j=core.step(i,d,n)
   if(j<0)continue
   const can=(v,k)=>{for(let p=0;p<4;p++){if((v&k)===k)return true;v=core.rotate(v)}return false}
   if(can(tiles[i],core.moves[d])&&can(tiles[j],core.moves[(d+2)%4]))seen.add(j)
  }
  assert.ok(seen.has(n*n-1))
 }
})
class Node {
 children=[];style={setProperty(){}}
 get firstChild(){return this.children[0]}
 get lastElementChild(){return this.children.at(-1)}
 set innerHTML(v){this.children=[];if(v.includes('<svg'))this.append(new Node())}
 append(n){this.children.push(n);n.parent=this}
 remove(){this.parent.children=this.parent.children.filter(x=>x!==this)}
 prepend(n){n.remove();this.children.unshift(n)}
 replaceChildren(){this.children=[]}
 setAttribute(){}
 removeAttribute(){}
 querySelectorAll(){return []}
}
const js=readFileSync(new URL('../robots.js',import.meta.url),'utf8').replace(/^import .*$/gm,'')
for(const lang of ['en','bg'])test(lang+' unlock all six, invent, switch activities and levels',()=>{
 const nodes={ages:new Node()}
 nodes.ages.children=[new Node(),new Node(),new Node()]
 const context=vm.createContext({...art,...core,document:{documentElement:{lang},getElementById:id=>nodes[id]??=new Node(),createElement:()=>new Node()}})
 const evaluate=src=>vm.runInContext(src,context)
 evaluate(js)
 for(let k=0;k<6;k++){
  nodes.ages.children[k%3].onclick()
  for(let i=0;i<5;i++){
   const index=evaluate('work.trays[round].indexOf(work.model[round])')
   nodes.tray.children[(index+1)%nodes.tray.children.length].onclick()
   assert.ok(nodes.hint.textContent)
   nodes.tray.children[index].onclick()
   if(i<4)nodes.tools.firstChild.onclick()
  }
  assert.equal(nodes.collection.children.length,k+1)
  nodes.tools.children[1].onclick()
 }
 nodes.collection.firstChild.onclick()
 assert.equal(nodes.tray.children.length,6)
 for(let i=0;i<7;i++){evaluate('begin('+i+')');assert.ok(nodes.task.textContent)}
 assert.doesNotMatch(js,/localStorage|fetch\(|sendBeacon|visitor-counts|sessionStorage/)
})
