import {puzzle} from './reef-games.mjs'
const $=id=>document.getElementById(id)
const bg=document.documentElement.lang==='bg',t=(en,bu)=>bg?bu:en
const names=t(['Fish','Octopus','Starfish','Jellyfish'],['Риба','Октопод','Морска звезда','Медуза'])
const colours=t(['Coral','Blue','Gold','Purple'],['Корал','Синьо','Златно','Лилаво'])
const palette=['#f87c60','#4da9dd','#ffcb50','#b69aee']
const games=t(['Memory tide','Odd fish','Switch the rule'],['Морска памет','Обратна посока','Смени правилото'])
const bodies=[
 '<path d="M25 42 5 25Q-1 48 5 74L25 57Q59 99 97 50Q65 1 25 42Z"/><path d="M44 31Q56 50 44 69" fill="none" stroke="#fff" stroke-width="6"/>',
 '<path d="M14 54C4 -7 96 -7 86 54Q102 75 90 83Q79 90 71 69Q75 97 56 85L50 71Q44 100 29 85L29 69Q14 96 5 78Q2 72 14 54Z"/>',
 '<path d="M50 4Q57 4 65 34Q125 28 74 61Q94 116 50 78Q5 116 26 61Q-25 28 35 34Q43 4 50 4Z"/>',
 '<path d="M21 52Q10 65 25 86M40 52Q31 75 45 93M59 52Q49 68 64 87M78 52Q69 70 84 80" fill="none" stroke="currentColor" stroke-width="9"/><path d="M7 56C7 -9 93 -9 93 56Q72 71 50 56Q28 71 7 56Z"/>'
]
function icon(n,c=n,right=true,tilt=0){
 const x=n?50:73,y=n===3?39:48
 return '<svg viewBox="0 0 100 100" aria-hidden="true" style="color:'+palette[c]+';transform:rotate('+tilt+'deg) scaleX('+(right?1:-1)+')"><g fill="currentColor" stroke="#113c42" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">'+bodies[n]+'</g><g fill="#113c42"><circle cx="'+(x-8)+'" cy="'+y+'" r="3.6"/><circle cx="'+(x+8)+'" cy="'+y+'" r="3.6"/><path d="M'+(x-5)+' '+(y+8)+'q5 6 10 0" fill="none" stroke="#113c42" stroke-width="3"/></g></svg>'
}
let game=0,level=1,round=0,q,progress,show,done
const board=$('board'),sample=$('sample'),note=$('note'),next=$('next'),help=$('help')
function buttons(id,labels,choose){
 labels.forEach((s,i)=>{
 const b=document.createElement('button');b.textContent=s;b.onclick=()=>choose(i);$(id).append(b)
 })
}
buttons('modes',games,i=>{game=i;start(0)})
buttons('ages',['3–5','6–8','9–12'],i=>{level=i;start(0)})
function start(n){
 round=n;q=puzzle(game,level,round);progress=0;show=game===0;done=false
 for(const [id,index] of [['ages',level],['modes',game]])Array.from($(id).children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
 $('counter').textContent=t('Round ','Кръг ')+(round+1)+' / 5'
 $('dots').innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<round?'won':i===round?'now':'')+'"></i>').join('')
 next.hidden=true;help.hidden=false;note.textContent=''
 draw()
}
function draw(){
 board.replaceChildren();sample.replaceChildren()
 const prompt=$('task')
 help.textContent=t('Hint','Подсказка')
 if(game===0){
  prompt.textContent=show?t('Remember the friends from left to right.','Запомни приятелите отляво надясно.'):t('Tap them in the same order.','Натисни ги в същия ред.')
  sample.innerHTML=q.sequence.map((n,i)=>'<span>'+(show||i<progress?icon(n):'?')+'</span>').join('')
  sample.setAttribute('aria-label',show?q.sequence.map(n=>names[n]).join(', '):progress+' / '+q.sequence.length)
  help.textContent=show?t('Hide and play','Скрий и играй'):t('Show again','Покажи пак')
  if(show)return
 }else if(game===1){
  prompt.textContent=t('Which fish swims the other way?','Коя рибка плува в обратна посока?')
 }else{
  prompt.textContent=q.rule?t('Match the colour.','Избери същия цвят.'):t('Match the animal.','Избери същото животно.')
  sample.innerHTML=icon(...q.reference)
  sample.setAttribute('aria-label',names[q.reference[0]]+', '+colours[q.reference[1]])
 }
 const cols=game===1?level+2:q.options.length
 board.style.setProperty('--cols',cols)
 board.className=game===1?'shoal':''
 q.options.forEach((v,i)=>{
  const b=document.createElement('button')
  b.innerHTML=game===0?icon(v):game===1?icon(0,v.colour,v.right,v.tilt):icon(...v)
  const label=game===0?names[v]:game===1?(v.right?t('Right','Надясно'):t('Left','Наляво')):names[v[0]]+', '+colours[v[1]]
  b.setAttribute('aria-label',label)
  if(game===2){const caption=document.createElement('small');caption.textContent=colours[v[1]];b.append(caption)}
  b.onclick=()=>guess(i,b)
  board.append(b)
 })
}
function guess(i,b){
 if(done||show)return
 if(i!==q.answer[progress]){
  note.textContent=t('Try another one.','Опитай с друг избор.')
  b.classList.add('retry');return
 }
 progress++
 if(game===0){
  sample.children[progress-1].innerHTML=icon(q.options[i])
  sample.setAttribute('aria-label',progress+' / '+q.sequence.length)
 }
 if(progress<q.answer.length){note.textContent=t('Yes! What comes next?','Точно така! Кой е следващият?');return}
 done=true;help.hidden=true;b.classList.add('correct')
 for(const option of board.children)option.disabled=true
 $('dots').children[round].className='won'
 note.textContent=round===4?t('Five rounds complete! Take a rest or try a different game.','Пет успешни кръга! Почини си или опитай друга игра.'):t('You found it!','Браво, справи се!')
 next.hidden=false;next.textContent=round===4?t('Play again','Играй пак'):t('Next round →','Следващ кръг →')
 next.focus({preventScroll:true})
}
help.onclick=()=>{
 if(!game){show=!show;progress=0;note.textContent='';draw();if(!show)board.firstChild.focus({preventScroll:true});return}
 if(game===1)note.textContent=t('Look at the eyes. Try row ','Гледай очите. Потърси на ред ')+(1+Math.floor(q.answer[0]/(level+2)))+'.'
 else note.textContent=t('Look for ','Потърси ')+(q.rule?colours[q.reference[1]]:names[q.reference[0]]).toLowerCase()+'.'
}
next.onclick=()=>{start((round+1)%5);$('task').focus({preventScroll:true})}
$('reset').onclick=()=>start(0)
start(0)
