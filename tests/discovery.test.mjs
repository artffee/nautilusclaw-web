import {worlds,weekly,gameGuides} from '../discoveries.mjs'
import {STORIES} from '../story-data.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const src=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8')
class Node{
 children=[];style={}
 append(el){this.children.push(el)}
 replaceChildren(){this.children=[]}
 setAttribute(){}
 focus(){}
 scrollIntoView(){}
 querySelector(){return new Node()}
}
const code=src('discover.js').replace(/^import .*$/gm,'')
for(const lang of ['en','bg'])test(lang+' • all 48 age, route and ending combinations',()=>{
 const nodes={},data=new Map(),storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}
 const ctx=vm.createContext({worlds,weekly,gameGuides,STORIES,document:{documentElement:{lang},getElementById:id=>nodes[id]??=new Node(),createElement:()=>new Node()},location:{hash:''},window:{sessionStorage:storage,localStorage:storage}})
 const exec=s=>vm.runInContext(s,ctx)
 exec(code)
 for(let i=0;i<4;i++)for(let l=0;l<3;l++)for(let r=0;r<2;r++)for(let e=0;e<2;e++){
  const a=worlds[i][lang]
  const reader=()=>nodes.pages.children[0]
  const find=(el,label)=>el.children.find(b=>b.textContent===label)
  exec('state={i:'+i+',l:'+l+',r:-1,e:-1,q:0};render()')
  find(reader(),a[3+r][0]).onclick()
  for(let j=0;j<=l;j++){
   const p=reader().children.find(el=>el.className==='puzzle')
   find(p,a[j+5][2]).onclick()
   assert.equal(exec('state.q'),j)
   find(p,a[j+5][1]).onclick()
   p.children.at(-1).onclick()
  }
  find(reader(),a[8+e][0]).onclick()
  assert.ok(find(reader(),a[8+e][1]))
  assert.ok(exec('valid(state)'))
  assert.equal(JSON.parse(data.get('nc-discovery-v1')).e,e)
 }
 assert.equal(data.has('nc-explored-v1'),false)
 assert.equal(exec('valid({i:0,r:0,e:0,q:0,l:0})'),false)
 exec('cards()')
})
test('offline allowlist excludes private content and all API requests',()=>{
 const handlers={}
 const context=vm.createContext({self:{addEventListener:(k,fn)=>handlers[k]=fn,location:{origin:'https://test.local'}},URL})
 vm.runInContext(src('guest-sw.js'),context)
 for(const path of ['/app','/api/chat','/login','/parent','/billing','/for-grown-ups','/']){
 handlers.fetch({request:{method:'GET',url:'https://test.local'+path},respondWith(){assert.fail(path)}})
 }
 assert.equal(vm.runInContext("files.includes('/robots')&&files.includes('/discover-bg')",context),true)
 assert.equal(gameGuides.length,15)
 assert.equal(new Set([0,1,2,3].map(n=>weekly(1767571200000+n*604800000))).size,4)
})
