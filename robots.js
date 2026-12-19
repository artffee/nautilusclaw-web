import {pick,mix,assembly,circuit,rotate,connected,codeBoard,run} from './robot-core.mjs'
import {art,bot,piece,gear,paint} from './robot-art.mjs'
const $=id=>document.getElementById(id)
const bg=document.documentElement.lang==='bg',t=(en,bu)=>bg?bu:en
const stage=$('stage'),tools=$('tools'),hint=$('hint'),menu=$('menu'),tray=$('tray')
const parts=t(['boots','body','arms','head','antenna'],['крака','тяло','ръце','глава','антена'])
const names=['BOLT','PIXEL','SPARK','GEAR','LUNA','NEMO-7']
const shapes=t([['shoes','wheels','triangles','tracks'],['pulse','dial','heart','grille'],['claws','balls','blocks','points'],['two eyes','one eye','visor','uneven eyes'],['slanted','spring','twin','dish']],[['обувки','колела','триъгълници','вериги'],['пулс','циферблат','сърце','решетка'],['щипки','топки','блокчета','върхове'],['две очи','едно око','маска','различни очи'],['наклонена','пружина','двойна','чиния']])
let level=1,mode=0,round=0,epoch=0,unlocked=0,team=[],work=null
function button(parent,label,fn,html='',primary=false){
 const el=document.createElement('button')
 el.type='button';el.setAttribute('aria-label',label)
 if(html)el.innerHTML=html;else el.textContent=label
 if(primary)el.className='primary'
 el.onclick=fn;parent.append(el);return el
}
function layout(title,info,columns=3){
 epoch++
 stage.replaceChildren();tools.replaceChildren();tray.replaceChildren();tray.style.setProperty('--n',columns)
 $('task').textContent=title;$('how').textContent=info;hint.textContent=''
 $('mission').textContent=mode===6?t('Design studio','Ателие'):t('Challenge ','Задача ')+(round+1)+' / 5'
}
function label(text){
 const s=document.createElement('small');s.textContent=text;stage.append(s)
}
function retry(){hint.textContent=t('Take another look. Try a different one.','Погледни пак. Опитай с друг избор.')}
function finish(){
 epoch++
 tray.replaceChildren();tools.replaceChildren()
 for(const b of stage.querySelectorAll('button'))b.disabled=true
 hint.textContent=t('That works!','Браво, стана!')
 if(round===4){
  const k=unlocked%6,model=mode===0?work.model:assembly(3).model
  const robot={model,c:paint[k],name:names[k]}
  unlocked++;team.push(robot)
  stage.innerHTML=bot(model,robot.c,5,'finished')
  label(robot.name)
  $('task').textContent=t('Meet ','Запознай се с ')+robot.name+'!'
  $('how').textContent=t('Five challenges complete. Your robot is ready to customise.','Пет решени задачи. Можеш да промениш своя робот.')
  const collection=$('collection')
  if(collection.children.length>=6)collection.firstChild.remove()
  button(collection,robot.name,()=>studio(robot),bot(model,robot.c)+robot.name)
  if(team.length>6)team.shift()
  button(tools,t('Customise','Промени'),()=>studio(robot),'',true)
  button(tools,t('Play again','Играй пак'),()=>begin(mode))
 }else button(tools,t('Continue →','Напред →'),()=>{round++;play()},'',true)
}
function factory(){
 if(!round)work=assembly(level+2)
 const k=work.model[round],c=paint[unlocked%6]
 layout(t('Find the matching part','Намери същата част'),t('Match the drawing.','Избери частта от чертежа.'),level+2)
 $('mission').textContent=(round+1)+' / 5 · '+parts[round]
 stage.innerHTML=bot(work.model,c,round)+artPiece()
 function artPiece(){return piece(round,k,'#f9e9bd').replace('<svg ','<svg class="target" ').replace('aria-hidden="true"','role="img" aria-label="'+shapes[round][k]+'"')}
 stage.prepend(stage.lastElementChild)
 for(const v of work.trays[round])button(tray,shapes[round][v],()=>{
  if(v!==k)return retry()
  stage.innerHTML=bot(work.model,c,round+1,'finished')
  $('how').textContent=t('Part fitted.','Частта е на мястото си.')
  finish()
 },piece(round,v,c))
 button(tools,t('Hint','Подсказка'),()=>{hint.textContent=shapes[round][k]+' · '+t('Choice ','Избор ')+(1+work.trays[round].indexOf(k))})
}
function gears(){
 const list=mix([4,5,6,7,8,9].slice(level)).slice(0,level+2),target=list[pick(list.length)]
 layout(t('Missing gear','Липсващото колело'),t('Count the teeth and find the same gear.','Преброй зъбците и намери същото колело.'),list.length)
 stage.innerHTML=art(gear(target,'#aeccc9'),'0 0 100 100')
 stage.firstChild.setAttribute('aria-label',String(target));stage.firstChild.removeAttribute('aria-hidden')
 for(const v of list)button(tray,String(v),()=>v===target?finish():retry(),art(gear(v,'#ffc54d'),'0 0 100 100'))
 button(tools,t('Hint','Подсказка'),()=>{hint.textContent=target+t(' teeth',' зъбци')})
}
function detective(){
 const m=assembly(3).model,other=[...m],i=pick(5)
 other[i]=(m[i]+1+pick(3))%4
 const list=mix([i,...mix([0,1,2,3,4].filter(v=>v!==i)).slice(0,level+1)])
 layout(t('What changed?','Какво се промени?'),t('Look at both robots. Pick the part that changed.','Сравни роботите. Коя част е различна?'),list.length)
 stage.innerHTML='<div style="width:100%;display:flex">'+[m,other].map(a=>'<div style="width:50%" role="img" aria-label="'+a.map((k,j)=>shapes[j][k]).join(', ')+'">'+bot(a,paint[round])+'</div>').join('')+'</div>'
 for(const v of list)button(tray,parts[v],()=>v===i?finish():retry(),piece(v,m[v],paint[round])+'<small>'+parts[v]+'</small>')
 button(tools,t('Hint','Подсказка'),()=>{hint.textContent=shapes[i][m[i]]+' → '+shapes[i][other[i]]})
}
function board(n){
 const grid=document.createElement('div');grid.className='board';grid.style.setProperty('--n',n);stage.append(grid);return grid
}
function wires(){
 const n=level+2,a=circuit(n)
 layout(t('Connect the circuit','Свържи веригата'),t('Tap tiles to rotate the wires. Bring power from the first tile to the star.','Завъртай плочките с докосване. Свържи първата плочка със звездата.'))
 const grid=board(n)
 function draw(){
  const live=connected(a,n)
  a.forEach((v,i)=>{
   const b=grid.children[i]||button(grid,String(i+1),()=>{a[i]=rotate(a[i]);draw()})
   b.className=live.has(i)?'lit':''
   const paths=['M50 50V0','M50 50H100','M50 50V100','M50 50H0'].filter((_,j)=>v&(1<<j)).join('')
   b.innerHTML=art('<path stroke-width="12" d="'+paths+'"/><circle cx="50" cy="50" r="20" fill="#fff3cd"/><text x="50" y="61" stroke="none" fill="#173440" font-size="32" text-anchor="middle">'+(i===0?'ϟ':i===a.length-1?'★':'•')+'</text>','0 0 100 100')
   b.setAttribute('aria-label',(i+1)+' '+['↑','→','↓','←'].filter((_,j)=>v&(1<<j)).join(' ')+(live.has(i)?' ⚡':''))
  })
  if(live.has(a.length-1))finish()
 }
 draw()
 button(tools,t('Hint','Подсказка'),()=>{hint.textContent=t('Yellow tiles have power. Follow the open end.','Жълтите плочки имат ток. Продължи от свободния край.')})
}
function code(){
 const n=level+3,{path,safe}=codeBoard(n),program=[],arrows=['↑','→','↓','←']
 layout(t('Code my robot','Програмирай робота'),t('Plan a route to the star. Avoid dark squares, then press Run.','Подреди стрелките до звездата. Избягвай тъмните полета. Натисни „Старт“.'),4)
 const grid=board(n)
 function draw(pos=0){
  grid.replaceChildren()
  for(let i=0;i<n*n;i++){
   const el=document.createElement('div');el.className=safe.has(i)?'tile':'tile wall'
   el.textContent=i===pos?'🤖':i===n*n-1?'★':safe.has(i)?'·':'×';grid.append(el)
  }
  hint.textContent=program.map(d=>arrows[d]).join(' ')||'…'
 }
 draw()
 arrows.forEach((s,d)=>button(tray,s,()=>{if(program.length<path.length)program.push(d);draw()}))
 button(tools,t('Undo','Изтрий'),()=>{program.pop();draw()})
 button(tools,t('Run','Старт'),()=>{
  const {i,error}=run(program,n,safe);draw(i)
  if(!error&&i===n*n-1)return finish()
  hint.textContent+=error?t(' · Check the route.',' · Провери пътя.'):t(' · Add another step.',' · Добави стъпка.')
 },'',true)
 button(tools,t('Hint','Подсказка'),()=>{hint.textContent=path.map(d=>arrows[d]).join(' ')})
}
function memory(){
 const n=level+2,symbols=['★','●','▲','◆'],seq=Array.from({length:n+(round>2?1:0)},()=>pick(n))
 layout(t('Memory machine','Машина за памет'),t('Watch the lights, then tap them in order.','Виж кои лампички светват и ги натисни в същия ред.'))
 const grid=board(2);grid.className='memory'
 let progress=0
 const keys=symbols.slice(0,n).map((s,i)=>button(grid,s,()=>{
  if(i!==seq[progress])return retry()
  progress++;hint.textContent=progress+' / '+seq.length
  if(progress===seq.length)finish()
 }))
 function replay(){
  const token=++epoch;progress=0;keys.forEach(b=>{b.disabled=true;b.className=''})
  function light(j){
   if(token!==epoch)return
   if(j===seq.length){keys.forEach(b=>b.disabled=false);hint.textContent=t('Your turn!','Твой ред!');return}
   const b=keys[seq[j]];b.className='flash';hint.textContent=symbols[seq[j]]
   setTimeout(()=>{if(token===epoch){b.className='';hint.textContent='…';setTimeout(()=>light(j+1),250)}},850)
  }
  light(0)
 }
 keys.forEach(b=>b.disabled=true)
 button(tools,t('Show sequence','Покажи реда'),replay,'',true)
 button(tools,t('Hint','Подсказка'),()=>{hint.textContent=seq.map(i=>symbols[i]).join(' ')})
}
function studio(robot){
 mode=6;menu.selectedIndex=6
 const m=robot?[...robot.model]:assembly(3).model
 let c=robot?paint.indexOf(robot.c):pick(6)
 layout(t('Invent your robot','Измисли робот'),t('Tap any part to change it.','Натисни част, за да я смениш.'),2)
 function draw(){stage.innerHTML=bot(m,paint[c]);label(names[c])}
 draw()
 parts.forEach((p,i)=>button(tray,p,()=>{m[i]=(m[i]+1)%4;draw()}))
 button(tray,t('Colour','Цвят'),()=>{c=(c+1)%6;draw()})
 button(tools,t('Surprise me','Изненадай ме'),()=>studio())
}
function play(){[factory,gears,wires,memory,detective,code,studio][mode]()}
function begin(i){mode=i;menu.selectedIndex=i;round=0;play()}
menu.onchange=()=>begin(menu.selectedIndex)
Array.from($('ages').children).forEach((b,i)=>b.onclick=()=>{
 level=i;for(const btn of $('ages').children)btn.setAttribute('aria-pressed',String(btn===b))
 begin(mode)
})
$('reset').onclick=()=>begin(mode)
begin(globalThis.location?.hash==='#studio'?6:globalThis.location?.hash==='#code'?5:0)
if(globalThis.location?.hash==='#studio')addEventListener('pageshow',()=>{menu.selectedIndex=mode})
