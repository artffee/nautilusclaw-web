import {welcome} from './puddle.mjs'
import {validLog,total,add,routes,trail} from './captain.mjs';
import {voyage} from './voyage.mjs';
import {worlds,topics,prizes,puzzle,daily,story} from './junior-core.mjs';
const $=id=>document.getElementById(id),screen=$('screen'),nemo=$('nemo'),key='nc-junior-1';
const fresh=()=>({age:1,color:0,mood:0,hat:0,done:[],tales:0,last:0});
let state=fresh(),persistent=false,reading=null,recognizer=null,voice=false,action=null,page=home;
try{
 const saved=localStorage.getItem(key);persistent=!!saved;
 const s=JSON.parse(saved||sessionStorage.getItem(key));
 if(s&&['age','color','mood','hat'].every(k=>Number.isInteger(s[k])&&s[k]>=0&&s[k]<=2)&&Array.isArray(s.done)&&s.done.every(i=>Number.isInteger(i)&&i>=0&&i<48)&&Number.isSafeInteger(s.tales)&&s.tales>=0&&Number.isSafeInteger(s.last))state=s;
}catch{}
if(!Array.isArray(state.paths)||!state.paths.every(i=>[0,1,2,3].includes(i)))delete state.paths;
if(![0,1,2].includes(state.ship?.paint)||![0,1,2,3].includes(state.ship?.decal))delete state.ship;
const v=state.voyage;
if(v&&(!Array.isArray(v.stamps)||!v.stamps.every(i=>Number.isInteger(i)&&i>=0&&i<20)||!Array.isArray(v.history)||!Array.isArray(v.records)||!v.records.every(r=>Array.isArray(r)&&r.every(Number.isInteger))||![v.decor,v.pet].every(i=>[0,1,2].includes(i))))delete state.voyage;
function save(){
 try{(persistent?localStorage:sessionStorage).setItem(key,JSON.stringify(state));$('storage').textContent=persistent?'Saved in this browser. Anyone using this device can view the log.':'Progress stays in this tab only.'}
 catch{$('storage').textContent='Saving is unavailable. You can still play.'}
}
function repeat(n,fn){return Array.from({length:n},(_,i)=>fn(i)).join('')}
$('rivets').innerHTML=repeat(20,i=>'<circle cx="230" cy="14" r="4.3" transform="rotate('+18*i+' 230 214)" stroke="#ffdc90" fill="#784c2c"/>');
$('bubbles').innerHTML=repeat(15,i=>'<circle cx="'+(i%2?70+i*5:392-i*4)+'" cy="'+(140+i*13)+'" r="'+(3+i%5)+'"/>');
const curves=['M155 238C108 241 136 304 91 287Q70 278 84 263','M175 260C132 285 165 350 115 318','M203 270C174 307 211 353 163 350','M219 282C221 315 193 340 217 368'];
$('arms').innerHTML=repeat(8,i=>'<g transform="'+(i>3?'translate(460 0) scale(-1 1)':'translate(0 0)')+'"><g class="arm" style="animation-delay:-'+i*.43+'s" fill="none" stroke-linecap="round">'+['#522f22','url(#gold)','var(--metal)','#ffdf99'].map((stroke,j)=>'<path d="'+curves[i%4]+'" stroke="'+stroke+'" stroke-width="'+[25,20,13,6][j]+'" '+(j===3?'stroke-dasharray="1 13"':'')+'/>').join('')+'</g></g>');
function paint(){
 const [light,dark]=[['#ffb170','#da5635'],['#80fff1','#098189'],['#e3bfff','#8e5aba']][state.color];
 document.body.style.setProperty('--shine',light);document.body.style.setProperty('--metal',dark);
 $('hat').innerHTML=['','<path d="M170 125L151 92Q230 47 309 92L290 125Z" fill="#fff3cd" stroke="#173644" stroke-width="5"/><path d="M169 112H291Q230 159 169 112" fill="#133b51"/><text x="230" y="106" text-anchor="middle" fill="#b4591d" font-size="27">★</text>','<path d="M230 40L238 60L260 60L243 75L249 97L230 84L211 97L217 75L200 60L222 60Z" fill="#ffda67" stroke="#964824" stroke-width="3"/>'][state.hat];
 $('age').selectedIndex=state.age;refresh?.();
}
let instruction='',landing=false
const young=()=>state.age===0&&state.auto!==false
const bulgarian=()=>screen.lang==='bg'
function stop(){
 if(window.speechSynthesis)speechSynthesis.onvoiceschanged=null
 if(reading){reading=null;speechSynthesis.cancel()}
 nemo.classList.remove('talk')
 $('read').textContent=bulgarian()?'🔊 Чуй':'🔊 Read aloud'
 if(recognizer){recognizer.abort();recognizer=null}
}
function read(){if(reading)return stop();speak(instruction||words())}
function words(){
 return [...screen.querySelectorAll('h1,p,.signal,.story,.journal li,#screen > strong,.row:not(.voy-nav) button,.choices button')].filter(e=>!e.closest('details:not([open])')).map(e=>e.innerText).concat($('feedback').innerText).join('\n')
}
function speak(text){
 stop()
 const bg=bulgarian(),local=x=>x.localService&&(bg?/^bg/i:/^en/i).test(x.lang)
 const engine=window.speechSynthesis,v=engine?.getVoices().find(local)
 if(!v){
  $('audio').textContent=bg?'Няма местен български глас.':'No local English voice available. You can still play.'
  if(engine)engine.onvoiceschanged=()=>{if(engine.getVoices().some(local))speak(text)}
  return
 }
 $('audio').textContent=''
 const chunks=text.match(/[^\n]{1,140}(?:\s|$)|[^\n]{1,140}/g)||[]
 function next(){
  if(!chunks.length)return stop()
  const u=new SpeechSynthesisUtterance(chunks.shift());reading=u;u.voice=v;u.lang=v.lang;u.rate=[.8,.88,.94][state.mood];u.pitch=[1,1.12,1.2][state.mood]
  u.onend=()=>{if(reading===u)next()}
  u.onerror=()=>{if(reading===u){stop();$('audio').textContent=bg?'Докосни Чуй.':'Tap Read aloud to hear NEMO.'}}
  try{speechSynthesis.resume();speechSynthesis.speak(u)}catch{u.onerror()}
 }
 nemo.classList.add('talk');$('read').textContent=bg?'■ Спри':'■ Stop';next()
}
$('read').onclick=read;window.addEventListener('pagehide',stop);
function face(mood=''){nemo.classList.remove('happy','think');if(mood)nemo.classList.add(mood);$('mouth').setAttribute('d',mood==='think'?'M220 224Q230 218 240 224':mood==='happy'?'M210 216Q230 245 250 216Z':'M216 218Q230 235 244 218')}
function el(tag,txt,parent=screen,cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e}
function btn(txt,fn,parent=screen,cls=''){
 const b=el('button',txt,parent,cls);b.onclick=fn
 if(txt&&/^[A-Za-zА-Яа-я]/.test(txt)&&!/^([A-Za-zА-Яа-я]|Do|Re|Mi|Sol|До|Ре|Ми|Сол)$/.test(txt)){
  const icon=[[/print|печат/i,'🖨'],[/story|bedtime|нощ/i,'📖'],[/game|игр/i,'🎲'],[/robot|робот/i,'🤖'],[/submarine|cabin|кают|подводница/i,'⚓'],[/passport|паспорт/i,'📔'],[/english|български/i,'🌐'],[/bubble|мехур/i,'🫧'],[/melody|мелодия/i,'🎵'],[/hint/i,'💡'],[/continue|напред|start|мисия/i,'▶'],[/letter/i,'🔤'],[/math/i,'🔢'],[/copy|save/i,'📄'],[/back/i,'↩']].find(([re])=>re.test(txt))
  b.dataset.symbol=icon?.[1]||'✦'
 }
 return b
}
function startButton(bg=false){
 landing=true
 const label=state.age===0?welcome(screen,bg):bg?'Започни мисията днес':'Start today’s mission'
 const button=btn(label,()=>trip.start(),screen,'primary launch')
 if(state.age===0)screen.querySelector('.little-crew').onclick=()=>button.click()
 button.dataset.symbol='▶'
 nemo.setAttribute('aria-label',label)
 instruction=bg?'Докосни светещия бутон или НЕМО, за да започнеш!':'Tap the glowing button or tap NEMO to start!'
 document.body.classList.add('landing')
}
function introduce(){
 const bg=bulgarian()
 $('back').textContent=bg?'🏠 Начало':'🏠 Home'
 $('read').textContent=bg?'🔊 Чуй':'🔊 Read aloud'
 $('custom').querySelector('summary').textContent=bg?'🎨 Украси':'🎨 Customize'
 $('model').textContent=bg?'🧊 Виж НЕМО в 3D':'🧊 See NEMO in 3D'
 $('style').textContent=bg?'🤖 Облечи НЕМО':'🤖 Dress NEMO'
 if(young()&&!$('settings').open&&!$('rest').open)speak(instruction||words())
}
function teach(text){instruction=text;if(state.auto!==false)speak(text)}
new MutationObserver(()=>{
 const f=$('feedback')
 if(f.textContent&&young()&&!$('settings').open)speak(f.innerText)
}).observe($('feedback'),{childList:true})
function link(txt,url,parent=screen){let a=el('a',txt,parent,'choice');a.href=url;return a}
function show(tag,title,desc,view){
 screen.classList.remove('nursery')
 document.body.classList.toggle('little',state.age===0)
 landing=false;instruction='';document.body.classList.remove('landing')
 $('custom').open=false;$('hull-tools').replaceChildren()
 nemo.setAttribute('aria-label','Read aloud')
 queueMicrotask(introduce)
 trip.clear();screen.lang='en';stop();action=null;face();$('audio').textContent=$('feedback').textContent='';screen.replaceChildren();page=view;$('back').hidden=view===home;
 el('div',tag,screen,'tag');const h=el('h1',title);h.tabIndex=-1;if(desc)el('p',desc);if(document.activeElement!==document.body)h.focus({preventScroll:true});
}
const grid=()=>el('div','',screen,'choices'),row=()=>el('div','',screen,'row');
function home(){
 const d=daily();
 show('NEMO Junior',state.age===0?'Peekaboo, little captain!':['Hello, Captain!','Ready, explorer?','Ahoy, clever clogs!'][state.mood],'',home)
 startButton()
 const nav=row();btn('My submarine',trip.hub,nav);btn('Playroom',trip.games,nav);btn('Български',()=>trip.enter(true),nav)
 const more=el('details','',screen,'more')
 el('summary','🗺 More adventures',more)
 if(state.age===0)btn('🔎 Secret mission',()=>trip.secret(),more,'choice')
 btn('Story missions',expeditions,more,'choice')
 btn((state.last===d.day?'Replay':'Try')+' a quick puzzle · '+worlds[d.world],()=>mission(d.world,d.topic,true),more,'choice')
 const g=el('div','',more,'choices')
 for(const [icon,label,fn] of [['🪐','Explore worlds',map],['🧠','Brain training',brain],['🐚','Math & letters',school],['🔬','Creative lab',lab],['📖','Make a story',()=>tale()],['⚙️','Build a robot',build]]){
 const b=btn('',fn,g,'choice');el('span',icon,b,'icon').ariaHidden='true';el('span',label,b)}
}
function map(){show('World map','Pick a destination','Every world has four missions and a story.',map);btn('Three-step story missions',expeditions,row());let g=grid();worlds.forEach((w,i)=>btn(w+' →',()=>island(i),g,'choice'))}
function island(i){show('World '+(i+1),worlds[i],'Choose your next discovery.',()=>island(i));let g=grid();topics.forEach((t,j)=>btn((state.done.includes(state.age*16+i*4+j)?'✓ ':'')+t,()=>mission(i,j),g,'choice'));btn('Make a story here',()=>tale(i),row());link('Visit the full adventure ↗',['/stories?story=planets','/adventure','/stories?story=forest','/robots'][i],row())}
function brain(){show('Observation station','Brain training','Look for patterns or test your memory.',brain);btn('Solve a pattern',()=>mission(1,3),screen,'primary');link('Play memory and focus games →','/brain-games')}
function school(){show('Learning deck','Math & letters','Try a short puzzle with me or open a full game.',school);let g=grid();['Math','Letters'].forEach((t,i)=>btn(t+' mission',()=>mission(2,i),g,'choice'));['math','alphabet','letters','patterns'].forEach((t,i)=>link(['Math reef','Alphabet garden','Letter detective','Pattern lagoon'][i],'/learn?game='+t,g))}
function lab(){show('Creative lab','What can we invent?','Try a science mission, create a story, or make something with paper.',lab);btn('Science mission',()=>mission(3,2),screen,'primary');btn('Invent a story',()=>tale(3),row());link('Choose a printable activity →','/discover#cards')}
function build(){show('Robot workshop','Build your crew','Change my shell and gear, or design a robot from scratch.',build);btn('Customize NEMO',style,screen,'primary');btn('Design a printable helper',robot,row());link('Open the robot studio →','/robots#studio');link('Play seven robot games →','/robots',row())}
function mission(w,t,isDaily=false){
 const d=daily(),q=puzzle(t,state.age,(isDaily?d.day:w*7+t)+state.age);
 show(worlds[w]+' · '+topics[t],q.prompt,'Pick one answer. Take as long as you like.',()=>mission(w,t,isDaily));
 const g=row(),options=q.choices.map((c,i)=>btn((i+1)+'.  '+c,()=>answer(i),g));
 const controls=row();btn('Hint',hint,controls);if(voice)btn('Speak',listen,controls);
 function hint(){face('think');$('feedback').textContent=['Take your time. ','Here’s a clue. ','A clue from my tentacles! '][state.mood]+q.hint}
 function answer(i){
 if(!action)return;stop();$('audio').textContent='';
 if(q.choices[i]!==q.answer){hint();return}
 action=null;face('happy');options.forEach((b,j)=>{b.disabled=true;b.setAttribute('aria-pressed',j===i)});controls.remove();
 const id=state.age*16+w*4+t,old=state.done.length;
 if(!state.done.includes(id))state.done.push(id);
 if(isDaily)state.last=d.day;track('puzzles',t===1?q.answer:undefined);track('missions');card(w===3?'Sketch a tool that could solve this puzzle. Explain your idea to someone.':routes[w][2]);
 const prize=old!==state.done.length&&prizes[old];
 $('feedback').textContent=['You got it! ','Discovery confirmed! ','Eight high-fives! '][state.mood]+'The answer is '+q.answer+'.'+(prize?' You unlocked the '+prize+'!':'');
 btn('Next mission →',()=>mission((w+(t===3?1:0))%4,(t+1)%4),$('feedback'));if(prize)btn('See my reward',style,$('feedback'));
 }
 action=answer;
}
function tale(w,f,r,resume=false){
 if(!resume&&f===undefined)track('stories');
 show('Story workshop',w===undefined?'Where do we begin?':f===undefined?'Who joins you?':r===undefined?'What will you do?':'The blue sparks',w===undefined?'You’re the captain in this story.':r===undefined?worlds[w]:'',()=>tale(w,f,r,true));
 if(r!==undefined){story(w,f,r).forEach(s=>el('p',s,screen,'story'));card('Draw the next page. What would '+['Pip','Luna','Bolt'][f]+' do if the sparks changed colour?');btn('Print story',()=>window.print(),row());btn('Try another ending',()=>tale(w,f),row());btn('New story',()=>tale(),row());face('happy');return}
 if(f!==undefined)el('p',story(w,f,0)[0],screen,'story');
 let g=grid();(w===undefined?worlds:f===undefined?['Pip the fox','Luna the turtle','Bolt the robot']:['Follow the sparks','Tap a rhythm']).forEach((s,i)=>btn(s,()=>{if(w===undefined)tale(i,undefined,undefined,true);else if(f===undefined)tale(w,i);else{state.tales++;save();tale(w,f,i)}},g,'choice'))
}
function style(){
 show('Workshop','Customize NEMO','Tap a part to try it on. Complete new missions to unlock more gear.',style);
 for(let [k,label,items] of [['color','Shell',['Copper','Lagoon','Violet']],['mood','Personality',['Gentle','Curious','Silly']],['hat','Gear',['Classic',...prizes.slice(0,2)]]]){
 el('strong',label);let g=row();items.forEach((s,i)=>{let locked=k==='hat'&&state.done.length<i;let b=btn(locked?s+' · '+i+' mission'+(i===1?'':'s'):s,()=>{state[k]=i;paint();save();style()},g);b.disabled=locked;b.setAttribute('aria-pressed',state[k]===i)})}
 if(state.done.length>=3){el('strong','Vehicles');let g=row();prizes.slice(2,state.done.length-1).forEach((p,i)=>btn((i?'🚀 ':'🛸 ')+p+' · Launch',()=>island(i?0:1),g))}
 btn('Back to the deck',home,row())
}
let session
if(!validLog(state.book))state.book=[];else state.book=state.book.filter(r=>r.day>daily().day-7&&r.day<=daily().day)
function track(kind,letter){
 const day=daily().day
 state.book=(state.book||[]).filter(r=>r.day>day-7&&r.day<=day)
 session=add(state.book,day,kind,letter,session)
 save()
}
function card(text,bg=false){
 const box=el('section','',screen,'paper')
 const title=bg?'Опитай без екран':'Try this away from the screen'
 el('strong',title,box);el('p',text,box)
 const bar=el('div','',box,'row'),status=el('small','',box)
 status.setAttribute('role','status')
 btn(bg?'Копирай':'Copy activity',async()=>{
  try{await navigator.clipboard.writeText(title+'\n'+text);status.textContent=bg?'Копирано':'Copied'}
  catch{status.textContent=bg?'Маркирай текста и го копирай.':'Select the activity text to copy it.'}
 },bar)
 btn(bg?'Печат':'Print activity',()=>{
  document.body.classList.add('card-print')
  try{window.print()}finally{document.body.classList.remove('card-print')}
 },bar)
}
function expeditions(){
 show('Field guide','Story missions','Solve three clues to uncover a story. Pick any starting point.',expeditions)
 const g=grid()
 routes.forEach(([place],i)=>btn(['🌙 ','🐚 ','🌿 ','🦕 '][i]+place,()=>journey(i),g,'choice'))
}
function journey(i,step=0,solved=false){
 const [place,title,task,short,long]=routes[i]
 if(step===3){
  show(place+' · Mission complete',title,short,()=>journey(i,3))
  if(state.age===2)el('p',long,screen,'story')
  face('happy');card(task);btn('Another story mission',expeditions,row());btn('My submarine',trip.hub,row());return
 }
 const q=trail(i,state.age,step)
 show(place+' · '+(step+1)+' of 3',q.title,['Prepare the equipment.','Collect a sample.','Read the last clue.'][step],()=>journey(i,step,solved))
 el('div',q.art,screen,'signal')
 const g=row()
 q.choices.forEach(a=>btn(a,()=>{
  if(a!==q.answer){face('think');$('feedback').textContent=q.hint;return}
  g.querySelectorAll('button').forEach(b=>b.disabled=true)
  if(!solved)track('puzzles',q.letter);face('happy')
  if(step===2){if(!solved)track('missions');trip.discover(i)}
  else $('feedback').textContent='You found a clue!'
  solved=true;btn(step===2?'Read the ending →':'Continue →',()=>{if(step===2)track('stories');journey(i,step+1)},$('feedback'))
 },g))
 btn('Back to story missions',expeditions,row())
}
function log(){
 const day=daily().day,book=(state.book||[]).filter(r=>r.day>day-7&&r.day<=day)
 const week=total(book,day),m=week.missions
 const count=(n,one,many=one+'s')=>n+' '+(n===1?one:many)
 const line=r=>count(r.missions,'mission')+' · '+count(r.puzzles,'puzzle')+' solved · '+count(r.stories,'story','stories')+' started'
 const badges=[m&&'Explorer',week.letters.length&&'Letter finder',week.stories&&'Story maker',week.puzzles>=3&&'Puzzle detective'].filter(Boolean)
 show('Captain’s log · Last 7 days','My discoveries','I’ve helped NEMO '+m+(m===1?' time':' times')+' in the last seven days.',log)
 el('strong',line(week))
 if(week.letters.length)el('p','Letters I practiced · '+week.letters.join('   '))
 if(badges.length)el('p','✦ '+badges.join('  ·  '),screen,'paper')
 el('p','Short missions and story workshop · '+count(state.done.length,'unique puzzle')+' · '+count(state.tales,'story','stories')+' made')
 worlds.forEach((w,i)=>{const items=topics.filter((t,j)=>state.done.includes(state.age*16+i*4+j));if(items.length)el('div',w+' — '+items.join(', '))})
 el('h2','Recent visits')
 const list=el('ol','',screen,'journal')
 if(!book.length)el('li','Finish a puzzle or start a story to begin your log.',list)
 for(const r of book.slice(0,5)){
  const item=el('li','',list)
  el('strong',r===session?'This visit':new Date(r.day*86400000).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short'}),item)
  el('span',line(r),item)
 }
 el('p','Last five active visits in seven days. A new page load starts a visit. '+(persistent?'Saved on this device.':'In this tab only. Grown-ups can enable saving.'),screen,'note')
 const g=row()
 btn('Print recap',()=>window.print(),g)
 btn('Save text recap',()=>{
  const text=[...screen.children].filter(x=>!x.matches('.row')).map(x=>x.innerText).join('\n')
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  const a=document.createElement('a');a.href=url;a.download='NEMO-recap.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
 },g)
 btn('Voyage passport',trip.passport,row());btn('Visit the workshop',style,row())
}
function robot(){
 show('Design lab','Meet your helper','Choose a job and a tool. NEMO will make a printable design brief.',robot)
 let job=0,tool=0
 const jobs=['guide lost whales','plant a moon garden','deliver forest mail'],tools=['a folding map','a little lantern','a pair of springy boots']
 const brief=el('p','',screen,'story')
 function paintBrief(){brief.textContent='My '+['copper','lagoon','violet'][state.color]+' robot carries '+tools[tool]+' to help it '+jobs[job]+'.'}
 paintBrief()
 const bar=row()
 btn('Change job',()=>{job=(job+1)%3;paintBrief()},bar)
 btn('Change tool',()=>{tool=(tool+1)%3;paintBrief()},bar)
 btn('Print design',()=>window.print(),bar)
 card('Draw your helper in action. Label the tool. How would the robot carry it safely?')
}
$('age').onchange=()=>{state.age=$('age').selectedIndex;save();page()};
$('back').onclick=home;$('style').onclick=style;$('log').onclick=log;
nemo.onclick=()=>{if(landing)return trip.start();face('happy');read()}
$('auto').onchange=()=>{state.auto=$('auto').checked;save();stop()}
$('review').onclick=()=>{$('settings').close();log()};
$('parents').onclick=()=>{stop();$('auto').checked=state.auto!==false;$('pause').value=state.pause||0;$('save').checked=persistent;save();$('settings').showModal()};
$('save').onchange=()=>{persistent=$('save').checked;try{(persistent?sessionStorage:localStorage).removeItem(key)}catch{}save()};
$('erase').onclick=()=>{if(!confirm('Clear Junior missions, rewards and style on this device?'))return;try{localStorage.removeItem(key);sessionStorage.removeItem(key)}catch{}persistent=false;state=fresh();trip.reset();breakTimer();paint();home();$('settings').close()};
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
$('voice').onclick=async()=>{
 if(voice){voice=false;$('voice').textContent='Enable on-device commands';$('support').textContent='Commands off.';page();return}
 try{
 if(!Recognition?.available||!('processLocally' in Recognition.prototype)||await Recognition.available({langs:['en-US'],processLocally:true})!=='available')throw Error();
 voice=true;$('voice').textContent='Turn off voice commands';$('support').textContent='Enabled for this visit. Tap Speak in a puzzle.';page()
 }catch{$('support').textContent='Local English recognition is unavailable. Use the answer buttons instead.'}
};
function listen(){
 stop();if(!voice||!action)return;
 try{const r=recognizer=new Recognition();r.lang='en-US';r.processLocally=true;r.continuous=false;
 r.onresult=e=>{if(r!==recognizer)return;const s=e.results[0][0].transcript.toLowerCase().replace(/[^a-z0-9]/g,'');const i=['one','two','three'].findIndex((v,i)=>s===v||s===String(i+1));$('audio').textContent=i<0?'Try saying one, two or three.':'';if(i>=0)action?.(i)};
 r.onerror=()=>{if(r===recognizer)$('audio').textContent='Couldn’t hear an answer. Tap a choice.'};r.onend=()=>{if(r===recognizer){recognizer=null;if($('audio').textContent==='Listening…')$('audio').textContent=''}};
 r.start();$('audio').textContent='Listening…'
 }catch{$('audio').textContent='Voice unavailable. Tap a choice.'}
}
const current=new Proxy({},{get:(_,key)=>state[key],set:(_,key,value)=>{state[key]=value;return true}});
const trip=voyage({track,card,startButton,teach,guide:text=>{instruction=text},state:current,show,btn,el,row,grid,face,save,screen,read});
let refresh,reminder;
$('model').onclick=async()=>{
 const b=$('model');b.disabled=true;
 try{
  if(refresh)nemo.classList.toggle('model');
  else refresh=(await import('./pilot.mjs')).pilot(nemo,current);
  if(!refresh)throw Error();
  b.setAttribute('aria-pressed',String(nemo.classList.contains('model')))
 }catch{$('audio').textContent='3D unavailable. You can still play.'}
 finally{b.disabled=false}
};
function breakTimer(){
 clearTimeout(reminder);
 if([10,20,30].includes(state.pause))reminder=setTimeout(()=>{stop();$('rest').showModal()},state.pause*60000)
}
$('pause').onchange=()=>{state.pause=Number($('pause').value);save();breakTimer()};
$('rest').onclose=breakTimer;
breakTimer();paint();
if(location.hash==='#little'){state.age=0;paint();trip.start()}else if(location.hash==='#voyage'||state.bg===true)trip.hub();else home();
