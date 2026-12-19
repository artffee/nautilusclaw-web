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
const v=state.voyage;
if(v&&(!Array.isArray(v.stamps)||!v.stamps.every(i=>Number.isInteger(i)&&i>=0&&i<17)||!Array.isArray(v.history)||!Array.isArray(v.records)||!v.records.every(r=>Array.isArray(r)&&r.every(Number.isInteger))||![v.decor,v.pet].every(i=>[0,1,2].includes(i))))delete state.voyage;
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
function stop(){if(reading){reading=null;speechSynthesis.cancel()}nemo.classList.remove('talk');$('read').textContent='▶ Read aloud';if(recognizer){recognizer.abort();recognizer=null}}
function read(){
 if(reading)return stop();stop();
 const bg=screen.lang==='bg',local=x=>x.localService&&(bg?/^bg/i:/^en/i).test(x.lang);
 const v=window.speechSynthesis?.getVoices().find(local);
 if(!v){$('audio').textContent=bg?'На това устройство няма български глас.':'No local English voice available yet. You can still read along.'
 if(window.speechSynthesis){speechSynthesis.onvoiceschanged=()=>{speechSynthesis.onvoiceschanged=null;if(speechSynthesis.getVoices().some(local)){$('audio').textContent='Voice ready. Tap Read aloud.'}}}
 return}
 $('audio').textContent='';const u=new SpeechSynthesisUtterance(screen.innerText+' '+$('feedback').innerText);reading=u;u.voice=v;u.lang=v.lang;u.rate=[.8,.88,.94][state.mood];u.pitch=[1,1.12,1.2][state.mood];
 u.onend=u.onerror=e=>{if(reading===u){stop();if(e.type==='error')$('audio').textContent='This voice is unavailable.'}};
 nemo.classList.add('talk');$('read').textContent='■ Stop';speechSynthesis.speak(u)
}
$('read').onclick=read;window.addEventListener('pagehide',stop);
function face(mood=''){nemo.classList.remove('happy','think');if(mood)nemo.classList.add(mood);$('mouth').setAttribute('d',mood==='think'?'M220 224Q230 218 240 224':mood==='happy'?'M210 216Q230 245 250 216Z':'M216 218Q230 235 244 218')}
function el(tag,txt,parent=screen,cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e}
function btn(txt,fn,parent=screen,cls=''){let b=el('button',txt,parent,cls);b.onclick=fn;return b}
function link(txt,url,parent=screen){let a=el('a',txt,parent,'choice');a.href=url;return a}
function show(tag,title,desc,view){
 trip.clear();screen.lang='en';stop();action=null;face();$('audio').textContent=$('feedback').textContent='';screen.replaceChildren();page=view;$('back').hidden=view===home;
 el('div',tag,screen,'tag');const h=el('h1',title);h.tabIndex=-1;if(desc)el('p',desc);if(document.activeElement!==document.body)h.focus({preventScroll:true});
}
const grid=()=>el('div','',screen,'choices'),row=()=>el('div','',screen,'row');
function home(){
 const d=daily();
 show('Submarine · Main deck',['Hello, Captain!','Ready, explorer?','Ahoy, clever clogs!'][state.mood],state.last===d.day?'Today’s mission is complete. Pick another adventure.':'A signal from '+worlds[d.world]+'! Will you help me solve a '+['math','letter','science','pattern'][d.topic]+' puzzle?',home);
 btn('NEMO’s secret mission →',()=>trip.secret(),screen,'primary');
 const nav=row();btn('My submarine',trip.hub,nav);btn('Playroom',trip.games,nav);btn('Български',()=>trip.enter(true),nav);
 btn(state.last===d.day?'Replay today’s mission  ↗':'Start today’s mission  →',()=>mission(d.world,d.topic,true),screen,'primary');
 let g=grid();
 for(const [icon,label,fn] of [['🪐','Explore worlds',map],['🧠','Brain training',brain],['🐚','Math & letters',school],['🔬','Creative lab',lab],['📖','Make a story',()=>tale()],['⚙️','Build a robot',build]]){
 const b=btn('',fn,g,'choice');el('span',icon,b,'icon').ariaHidden='true';el('span',label,b)}
}
function map(){show('World map','Pick a destination','Every world has four missions and a story.',map);let g=grid();worlds.forEach((w,i)=>btn(w+' →',()=>island(i),g,'choice'))}
function island(i){show('World '+(i+1),worlds[i],'Choose your next discovery.',()=>island(i));let g=grid();topics.forEach((t,j)=>btn((state.done.includes(state.age*16+i*4+j)?'✓ ':'')+t,()=>mission(i,j),g,'choice'));btn('Make a story here',()=>tale(i),row());link('Visit the full adventure ↗',['/stories?story=planets','/adventure','/stories?story=forest','/robots'][i],row())}
function brain(){show('Observation station','Brain training','Look for patterns or test your memory.',brain);btn('Solve a pattern',()=>mission(1,3),screen,'primary');link('Play memory and focus games →','/brain-games')}
function school(){show('Learning deck','Math & letters','Try a short puzzle with me or open a full game.',school);let g=grid();['Math','Letters'].forEach((t,i)=>btn(t+' mission',()=>mission(2,i),g,'choice'));['math','alphabet','letters','patterns'].forEach((t,i)=>link(['Math reef','Alphabet garden','Letter detective','Pattern lagoon'][i],'/learn?game='+t,g))}
function lab(){show('Creative lab','What can we invent?','Try a science mission, create a story, or make something with paper.',lab);btn('Science mission',()=>mission(3,2),screen,'primary');btn('Invent a story',()=>tale(3),row());link('Choose a printable activity →','/discover#cards')}
function build(){show('Robot workshop','Build your crew','Change my shell and gear, or design a robot from scratch.',build);btn('Customize NEMO',style,screen,'primary');link('Open the robot studio →','/robots#studio');link('Play seven robot games →','/robots',row())}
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
 if(isDaily)state.last=d.day;save();
 const prize=old!==state.done.length&&prizes[old];
 $('feedback').textContent=['You got it! ','Discovery confirmed! ','Eight high-fives! '][state.mood]+'The answer is '+q.answer+'.'+(prize?' You unlocked the '+prize+'!':'');
 btn('Next mission →',()=>mission((w+(t===3?1:0))%4,(t+1)%4),$('feedback'));if(prize)btn('See my reward',style,$('feedback'));
 }
 action=answer;
}
function tale(w,f,r){
 show('Story workshop',w===undefined?'Where do we begin?':f===undefined?'Who joins you?':r===undefined?'What will you do?':'The blue sparks',w===undefined?'You’re the captain in this story.':r===undefined?worlds[w]:'',()=>tale(w,f,r));
 if(r!==undefined){story(w,f,r).forEach(s=>el('p',s,screen,'story'));btn('Print story',()=>window.print(),row());btn('Try another ending',()=>tale(w,f),row());btn('New story',()=>tale(),row());face('happy');return}
 if(f!==undefined)el('p',story(w,f,0)[0],screen,'story');
 let g=grid();(w===undefined?worlds:f===undefined?['Pip the fox','Luna the turtle','Bolt the robot']:['Follow the sparks','Tap a rhythm']).forEach((s,i)=>btn(s,()=>{if(w===undefined)tale(i);else if(f===undefined)tale(w,i);else{state.tales++;save();tale(w,f,i)}},g,'choice'))
}
function style(){
 show('Workshop','Customize NEMO','Tap a part to try it on. Complete new missions to unlock more gear.',style);
 for(let [k,label,items] of [['color','Shell',['Copper','Lagoon','Violet']],['mood','Personality',['Gentle','Curious','Silly']],['hat','Gear',['Classic',...prizes.slice(0,2)]]]){
 el('strong',label);let g=row();items.forEach((s,i)=>{let locked=k==='hat'&&state.done.length<i;let b=btn(locked?s+' · '+i+' mission'+(i===1?'':'s'):s,()=>{state[k]=i;paint();save();style()},g);b.disabled=locked;b.setAttribute('aria-pressed',state[k]===i)})}
 if(state.done.length>=3){el('strong','Vehicles');let g=row();prizes.slice(2,state.done.length-1).forEach((p,i)=>btn((i?'🚀 ':'🛸 ')+p+' · Launch',()=>island(i?0:1),g))}
 btn('Back to the deck',home,row())
}
function log(){show('Captain’s log','My discoveries',state.done.length+' mission'+(state.done.length===1?'':'s')+' completed · '+state.tales+' '+(state.tales===1?'story':'stories')+' made',log);
 worlds.forEach((w,i)=>{let list=topics.filter((t,j)=>state.done.includes(state.age*16+i*4+j));el('p',w+' — '+(list.join(', ')||'Ready to explore'))});
 el('p','Showing worlds for ages '+$('age').value+'. Totals include all ages. '+(persistent?'Saved on this device.':'In this tab only.'),screen,'note');btn('Voyage passport',trip.passport,row());btn('Visit the workshop',style,row());btn('Print log',()=>window.print(),row())}
$('age').onchange=()=>{state.age=$('age').selectedIndex;save();page()};
$('back').onclick=home;$('style').onclick=style;$('log').onclick=log;
nemo.onclick=()=>{face('happy');if(!action&&page===home)$('feedback').textContent=['I have eight arms. Pick a mission and I’ll lend you a hand!','Can you spot the fish behind me?','Eight arms and I still can’t find my socks!'][state.mood];read()};
$('parents').onclick=()=>{stop();$('pause').value=state.pause||0;$('save').checked=persistent;save();$('settings').showModal()};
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
const trip=voyage({state:current,show,btn,el,row,grid,face,save,screen,read});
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
if(location.hash==='#voyage'||state.bg===true)trip.hub();else home();
