import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
test('all story paths and levels, parent lock, stream cleanup and pause',async()=>{
 class Node{
  style={}
  children=[]
  isConnected=true
  append(n){this.children.push(n)}
  replaceChildren(){this.children=[]}
  showModal(){this.open=true}
  close(){this.open=false;this.onclose?.()}
  getContext(){return {drawImage(){},getImageData(){return {data:[255,0,0]}}}}
  async play(){}
 }
 const nodes={}
 const document={documentElement:{},getElementById:id=>nodes[id]??=new Node(),createElement:()=>new Node(),addEventListener(){}}
 let stopped=false
 const navigator={language:'en',mediaDevices:{getUserMedia:async()=>({getTracks:()=>[{stop(){stopped=true}}]})}}
 const ctx=vm.createContext({document,navigator,window:{addEventListener(){}},clearTimeout})
 vm.runInContext(readFileSync(new URL('../moon.js',import.meta.url),'utf8'),ctx)
 for(const lang of ['en','bg']){
 assert.equal(document.documentElement.lang,lang)
 for(let level=0;level<3;level++){
 vm.runInContext('age='+level,ctx)
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){
 for(const n of [i,j,k,0])nodes.actions.children[n].onclick()
 assert.match(nodes.kicker.textContent,/4 \/ 4/)
 assert.ok(nodes.story.textContent.includes(lang==='en'?'moon':'Луната'))
 nodes.home.onclick()
 }}
 nodes.lang.onclick()
 }
 nodes.adult.onclick()
 const all=()=>nodes.inside.children
 const find=s=>all().find(n=>n.textContent===s)
 const fields=all().filter(n=>n.children.length)
 fields[0].children[0].value=parseInt(fields[0].textContent)*7
 fields[1].children[0].value='1234'
 find('Unlock').onclick()
 await find('Start camera once').onclick()
find('What colour is it?').onclick();assert.ok(all().some(n=>n.textContent.startsWith('Red')))
 find('Stop camera').onclick()
 assert.ok(stopped)
 nodes.adult.onclick()
 find('Session PIN').children[0].value='0000'
 find('Unlock').onclick()
 assert.ok(!find('Pause now'))
 find('Session PIN').children[0].value='1234'
 find('Unlock').onclick()
 find('Pause now').onclick()
 assert.equal(nodes.actions.children.length,0)
})
