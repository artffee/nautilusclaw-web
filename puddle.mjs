// The little crew. All drawings and sound cues are made here on the device.
const crew=[
 ['Pip','Пип','a strawberry','ягодка','#fe9287','#9c4542'],
 ['Mimi','Мими','a pear','круша','#80dbbd','#1d7268'],
 ['Lulu','Лулу','a blueberry','боровинка','#bfa9fa','#6344a2']
]
const svg=body=>'<svg aria-hidden="true" viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>'
const face='<g fill="#183750"><ellipse cx="57" cy="72" rx="7" ry="10"/><ellipse cx="103" cy="72" rx="7" ry="10"/><path d="M71 83Q80 97 89 83" fill="none" stroke="#183750" stroke-width="4" stroke-linecap="round"/></g><g fill="white"><circle cx="55" cy="68" r="3"/><circle cx="101" cy="68" r="3"/></g><g fill="#f46a76" opacity=".8"><ellipse cx="42" cy="85" rx="9" ry="5"/><ellipse cx="118" cy="85" rx="9" ry="5"/></g>'
function friend(i){
 const [,,,,c,r]=crew[i]
 const body=[
 '<path d="M39 69Q18 76 16 54M121 69Q142 76 144 54" fill="none" stroke-width="7"/><path d="M10 55Q-4 32 11 22L20 39L31 24Q44 48 22 57ZM150 55Q164 32 149 22L140 39L129 24Q116 48 138 57Z"/><path d="M50 95Q20 95 18 115M65 99Q43 107 42 122M110 95Q140 95 142 115M95 99Q117 107 118 122" fill="none" stroke-width="8"/><rect x="28" y="34" width="104" height="75" rx="37"/>',
 '<ellipse cx="80" cy="70" rx="49" ry="60"/><g fill="#58b29b"><ellipse cx="32" cy="54" rx="19" ry="14" transform="rotate(42 32 54)"/><ellipse cx="128" cy="54" rx="19" ry="14" transform="rotate(-42 128 54)"/><ellipse cx="42" cy="106" rx="22" ry="16" transform="rotate(-39 42 106)"/><ellipse cx="118" cy="106" rx="22" ry="16" transform="rotate(39 118 106)"/></g><ellipse cx="80" cy="73" rx="46" ry="39"/>',
 '<path d="M40 89Q21 124 39 126T58 106Q61 133 78 132T95 107Q112 138 125 124T119 86Z"/><path d="M23 78C23 1 137 1 137 78Q138 110 107 103Q80 120 53 103Q21 111 23 78Z"/>'
 ][i]
 return svg('<ellipse cx="80" cy="129" rx="57" ry="6" fill="#225563" opacity=".14"/><g stroke="'+r+'" stroke-width="4" fill="'+c+'" stroke-linejoin="round" stroke-linecap="round">'+body+'</g><path d="M54 49Q63 40 77 41" fill="none" stroke="white" opacity=".65" stroke-width="6" stroke-linecap="round"/>'+face)
}
const shell=svg('<path d="M57 121C-5 75 4 41 35 44Q42 18 63 28Q80 5 97 28Q118 18 125 44C156 41 165 75 103 121Z" fill="#ffce88" stroke="#9e5133" stroke-width="5"/><path d="M35 44L67 110M63 28L76 109M97 28L85 109M125 44L94 110" stroke="#e78a58" stroke-width="6" fill="none"/><rect x="51" y="110" width="58" height="18" rx="9" fill="#ffac76" stroke="#9e5133" stroke-width="4"/>')
const snack=[
 '<path d="M37 67Q35 31 80 38Q135 29 121 79Q79 167 37 67" fill="#ff6967" stroke="#a13743" stroke-width="5"/><path fill="#fff2a1" d="M58 62h6v10h-6zM85 78h6v10h-6zM99 55h6v10h-6zM68 92h6v10h-6z"/>',
 '<path d="M59 49C63 17 96 17 101 49C104 69 132 76 122 106C113 135 45 132 38 104C30 76 55 71 59 49" fill="#c6e971" stroke="#52783a" stroke-width="5"/>',
 '<circle cx="80" cy="80" r="44" fill="#809bea" stroke="#3b4787" stroke-width="5"/><path d="M80 48L85 58L99 57L91 67L96 78L80 71L67 78L70 67L61 57L75 58Z" fill="#34497b"/>'
].map(x=>svg(x+'<path d="M80 41Q45 45 45 16Q70 12 80 31Q91 9 115 18Q110 47 80 41" fill="#469e66"/><ellipse cx="54" cy="78" rx="5" ry="9" fill="white" opacity=".6"/>'))
export function welcome(parent,bg){
 const strip=document.createElement('div')
 strip.className='little-crew'
 strip.innerHTML=[1,0,2].map(i=>'<span>'+friend(i)+'</span>').join('')
 strip.setAttribute('aria-hidden','true');parent.append(strip)
 return bg?'Игра на криеница':'Play peekaboo'
}
export function puddle({show,el,btn,screen,face,track,guide,say,record,hub,card,state,day,tr,bg}){
 let audio
 function ding(n){
  if(state.auto===false||!window.AudioContext)return
  try{
   audio??=new AudioContext()
   const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
   o.frequency.value=[392,494,587,784][n];g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.055,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.32)
   o.connect(g).connect(audio.destination);o.start();o.stop(t+.34)
  }catch{}
 }
 function play(i=day()%3,step=0){
  if(state.age!==0)return hub()
  const name=crew[i][+bg()],num=i+1
  const titles=[tr('Where’s '+name+'?','Къде е '+name+'?'),tr('Pop the bubbles!','Спукай мехурчетата!'),tr('Find the same snack','Намери същия плод'),tr('A hug from '+name+'!','Прегръдка от '+name+'!')]
  const hints=[tr('Tap the shell with two little eyes.','Докосни мидата с очички.'),tr('Tap each bubble. Pop, pop!','Докосни всяко мехурче. Пук, пук!'),tr('Can you find '+crew[i][2]+'?','Виждаш ли '+crew[i][3]+'?'),tr('You found me and fed me. Thank you!','Намери ме и ме нахрани. Благодаря!')]
  show('♥',titles[step],'',()=>state.age===0?play(i,step):hub())
  screen.lang=bg()?'bg':'en'
  screen.classList.add('nursery')
  guide(titles[step]+' '+hints[step])
  const stage=el('div','',screen,'pool')
  const pic=el('div','',stage,'pal')
  pic.innerHTML=friend(i)
  if(step===2)el('div','',stage,'wish').innerHTML=snack[i]
  const row=el('div','',stage,'toys')
  const caption=el('p',hints[step],screen,'little-tip')
  const option=(label,art,action,cls='')=>{
   const b=btn('',action,row,cls);b.setAttribute('aria-label',label);b.innerHTML=art;return b
  }
  function finish(){
   row.querySelectorAll('button').forEach(b=>b.disabled=true)
   track('puzzles');ding(step+1)
   if(step===2){track('missions');record(17+i);play(i,3);return}
   face('happy');stage.classList.add('found')
   const text=step===0?tr('Peekaboo!','Ку-ку!'):tr('You popped them all!','Всички се спукаха!')
   caption.textContent=text
   const next=btn('➜  '+tr('Next','Напред'),()=>play(i,step+1),screen,'primary next-toy')
   next.focus({preventScroll:true})
   say(text+' '+tr('Tap the arrow.','Докосни стрелката.'))
  }
  function retry(b){
   b.classList.add('wiggle')
   b.onanimationend=()=>b.classList.remove('wiggle')
   face('think');say(hints[step])
  }
  if(step===0){
   stage.classList.add('hiding')
   for(let j=0;j<2;j++){
    const right=j===(day()+i)%2
    const b=option(right?tr('Shell with eyes','Мида с очички'):tr('Empty shell','Празна мида'),shell,()=>right?finish():retry(b),right?'peek':'')
   }
  }else if(step===1){
   let popped=0
   for(let j=0;j<num;j++){
    const b=option(tr('Bubble ','Мехурче ')+(j+1),'',()=>{
     b.disabled=true;b.textContent='★';ding(popped);popped++
     if(popped===num)finish()
     else{caption.textContent='★ '.repeat(popped);say(String(popped))}
    },'pop')
   }
  }else if(step===2){
   for(const j of (i%2?[i,(i+1)%3]:[(i+1)%3,i])){
    const b=option(crew[j][2+Number(bg())],snack[j],()=>i===j?finish():retry(b),'treat')
   }
  }else{
   stage.classList.add('hug');face('happy')
   for(let j=0;j<6;j++)el('span',j%2?'♥':'✦',row).style.setProperty('--j',j)
   btn('↻  '+tr('Play again','Пак'),()=>play((i+1)%3),screen,'primary')
   btn('⚓ '+tr('My submarine','Подводница'),hub,screen)
   card(tr('Hide your face behind your hands. Peek out and make a silly sea creature face!','Скрий лицето си с ръце. Покажи се и направи смешна физиономия!'),bg())
  }
 }
 return play
}
