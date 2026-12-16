import {worlds,weekly,gameGuides} from './discoveries.mjs'
import {STORIES} from './story-data.mjs'
const $=id=>document.getElementById(id),root=$('pages'),lang=document.documentElement.lang,bg=lang==='bg',t=(en,bu)=>bg?bu:en
const key='nc-discovery-v1',badgeKey='nc-explored-v1'
function read(place,k){try{return JSON.parse(window[place].getItem(k))}catch{return null}}
function save(place,k,v){try{if(v===null)window[place].removeItem(k);else window[place].setItem(k,JSON.stringify(v));return true}catch{return false}}
const levels=['3–5','6–8','9–12']
let state=read('sessionStorage',key),level=1
const valid=s=>s&&[s.i,s.l,s.r,s.e,s.q].every(Number.isInteger)&&worlds[s.i]&&levels[s.l]&&[-1,0,1].includes(s.r)&&[-1,0,1].includes(s.e)&&s.q>=0&&s.q<=s.l+1&&(s.r!==-1||s.q===0)&&(s.e===-1||s.q===s.l+1)
if(!valid(state))state=null
if(state)level=state.l
const done=()=>{const ids=read('localStorage',badgeKey);return Array.isArray(ids)?worlds.filter(w=>ids.includes(w.id)).map(w=>w.id):[]}
function add(parent,tag,text='',cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=text;parent.append(e);return e
}
function action(parent,label,fn,cls=''){
 const b=add(parent,'button',label,cls);b.onclick=fn;return b
}
function download(name,paragraphs){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\ufeff'+paragraphs.join('\n\n')],{type:'text/plain;charset=utf-8'}))
 link.download=name+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
function focus(){const h=root.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});root.scrollIntoView({block:'start'})}}
function guide(w){
 const a=w[lang]
 return [a[0],t('Practice · ','Упражнение · ')+a[1],a[11],a[12],t('Off screen · ','Без екран · ')+a[10],t('Younger children can point or draw. Older children can explain what changed and suggest another ending.','По-малките могат да посочват или рисуват. По-големите могат да обяснят промяната и да предложат друг край.')]
}
function shelf(move=true){
 root.replaceChildren()
 const intro=add(root,'div','','intro')
 add(intro,'h2',t('Pick a world','Избери свят'))
 if(state)action(intro,t('Resume · ','Продължи · ')+worlds[state.i][lang][0],()=>render(),'hot')
 const line=add(intro,'div','','line')
 add(line,'span',t('Ages','Години'))
 levels.forEach((s,l)=>{const b=action(line,s,()=>{level=l;shelf(false);root.querySelector('[aria-pressed=true]').focus()});b.setAttribute('aria-pressed',String(level===l))})
 add(intro,'p',t('Read together. Each level adds a question. Starting a new story replaces the current bookmark in this tab.','Четете заедно. Всяко ниво добавя въпрос. Започнеш ли нова история, тя ще замени отметката в този раздел.'))
 const grid=add(root,'div','','grid')
 worlds.forEach((w,i)=>{
  const a=w[lang],c=add(grid,'article','','world')
  add(c,'span',w.icon,'icon').setAttribute('aria-hidden','true')
  add(c,'small',(weekly()===i?t('This week · ','Тази седмица · '):'')+a[1])
  add(c,'h3',a[0]);add(c,'p',a[2])
  if(done().includes(w.id))add(c,'strong',t('✓ Explored','✓ Разгледано'))
  action(c,t('Start story','Започни'),()=>{state={i,l:level,r:-1,e:-1,q:0};render()},'hot').setAttribute('aria-label',t('Start ','Започни ')+a[0])
  action(c,t('Parent guide ↓','За родители ↓'),()=>download(w.id+'-'+lang,guide(w)))
 })
 const tools=add(root,'div','','line')
 action(tools,t('Print curiosity cards','Отпечатай карти'),cards)
 action(tools,t('Clear bookmark & badges','Изчисти отметката и значките'),()=>{
  if(!confirm(t('Remove the Discovery bookmark and explored badges on this device?','Да премахна ли отметката и значките от тези истории на устройството?')))return
  state=null;const ok=save('sessionStorage',key,null),cleared=save('localStorage',badgeKey,null)
  shelf();$('status').textContent=ok&&cleared?t('Cleared.','Изчистено.'):t('Check browser storage settings.','Провери настройките на браузъра.')
 })
 const old=add(root,'details');add(old,'summary',t('Storybook Club · five more parent guides','Още пет ръководства на английски'))
 STORIES.forEach(s=>action(old,s.title+' ↓',()=>download(s.id,[s.title,s.skills,s.reflect,s.activity,'How might the other path change the story?'])))
 const games=add(root,'details');add(games,'summary',t('Parent guides · reef and games','Ръководства за игрите на английски'))
 gameGuides.forEach(lines=>action(games,lines[0]+' ↓',()=>download(lines[0].replaceAll(' ','-'),[...lines,'For younger players, model one turn and let them point. For older players, ask them to invent a new rule and explain it.'])))
 if(move)focus()
}
function cards(){
 root.replaceChildren();add(root,'h2',t('Take a question outside','Въпроси за навън'))
 const g=add(root,'div','','grid cards')
 for(const w of worlds){
  const c=add(g,'article','','world');const [title,skill,q1,q2,task]=guide(w)
  add(c,'h3',title);add(c,'strong',skill);for(const line of [task,q1,q2])add(c,'p',line)
 }
 if(!bg)for(const s of STORIES){
  const c=add(g,'article','','world')
  add(c,'h3',s.title);add(c,'strong',s.skills);add(c,'p',s.activity);add(c,'p',s.reflect)
 }
 action(root,t('Print or save PDF','Отпечатай или запази PDF'),()=>window.print(),'hot')
 action(root,t('Back to worlds','Към историите'),()=>shelf());focus()
}
function render(){
 const {i,l,r,e,q}=state,w=worlds[i],a=w[lang]
 $('status').textContent=save('sessionStorage',key,state)?'':t('Saving is blocked. You can still play.','Записът е блокиран. Можеш да играеш.')
 root.replaceChildren()
 const c=add(root,'article','','reader')
 add(c,'small',a[1]+' · '+levels[l]);add(c,'h2',a[0]);add(c,'p',a[2])
 function choose(start,field){
  for(const n of [0,1])action(c,a[start+n][0],()=>{state[field]=n;render()},'choice')
 }
 if(r<0)choose(3,'r')
 else{
  add(c,'h3',a[3+r][0]);add(c,'p',a[3+r][1])
  if(q<=l){
   const parts=a[5+q],panel=add(c,'section','','puzzle')
   add(panel,'small',t('Question ','Въпрос ')+(q+1)+' / '+(l+1));add(panel,'h3',parts[0])
   const status=add(panel,'p');status.setAttribute('role','status')
   const buttons=[]
   for(const n of (Math.random()<.5?[1,2]:[2,1])){
    const b=action(panel,parts[n],()=>{
     if(n===2){status.textContent=t('Try again. ','Опитай пак. ')+parts[3];return}
     buttons.forEach(x=>x.disabled=true);status.textContent=parts[3]
     action(panel,t('Continue →','Напред →'),()=>{state.q++;render()},'hot').focus()
    },'choice');buttons.push(b)
   }
  }else if(e<0){add(c,'h3',t('How should it end?','Как да завърши?'));choose(8,'e')}
  else{
   add(c,'h3',a[8+e][0]);add(c,'p',a[8+e][1])
   const g=add(c,'aside','','puzzle')
   add(g,'h3',t('What we practiced','Какво упражнихме'))
   const lines=[a[1],...a.slice(5,6+l).map(x=>x[3]),...guide(w).slice(2)]
   lines.forEach(line=>add(g,'p',line))
   const path=[a[0],a[2],...a[3+r],...a[8+e],...lines]
   action(c,t('Print story & recap','Отпечатай приказката'),()=>window.print(),'hot')
   action(c,t('Download story ↓','Изтегли приказката ↓'),()=>download(w.id+'-story-'+lang,path))
   action(c,t('Another ending','Друг край'),()=>{state.e=1-e;render()})
   action(c,t('Mark explored on this device','Отбележи на устройството'),()=>{
    const ok=save('localStorage',badgeKey,[...new Set([...done(),w.id])])
    $('status').textContent=ok?t('✓ Explored. Only the story ID is saved.','✓ Разгледано. Запазен е само кодът на историята.'):t('Browser storage unavailable.','Записът е блокиран.')
   })
  }
 }
 action(c,t('All worlds','Всички истории'),()=>shelf())
 focus()
}
shelf(false)
const requested=worlds.findIndex(w=>w.id===location.hash.slice(1))
if(location.hash==='#cards')cards()
else if(requested>=0){const card=root.querySelectorAll('.world')[requested];card.scrollIntoView();card.querySelector('button').focus({preventScroll:true})}

if(typeof document.addEventListener==='function')document.addEventListener('click',event=>{
 const link=event.target.closest('a')
 if(!link||link.pathname!==location.pathname||link.hash!=='#cards'||event.metaKey||event.ctrlKey||event.shiftKey)return
 event.preventDefault()
 const panel=link.closest('details')
 if(panel)panel.open=false
 cards()
})
