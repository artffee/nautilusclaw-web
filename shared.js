/* Local device storage. No personal data, no remote sync, no third-party calls. */
const NC = (() => {
 const key='nautilusclaw-v2:'; const defaults={language:'en',age:'6-8',limit:20,mic:false,pin:null};
 const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(key+k))??f}catch{return f}};
 const write=(k,v)=>{try{localStorage.setItem(key+k,JSON.stringify(v));return true}catch{return false}};
 const getSettings=()=>({...defaults,...read('settings',{})});
 const saveSettings=v=>write('settings',{...getSettings(),...v});
 const lang=()=>getSettings().language==='bg'?'bg':'en';
 const tr=(en,bg)=>lang()==='bg'?bg:en;
 const dateKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const progress=()=>{const raw=read('progress',{});return raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{}};
 const complete=id=>{if(!adventures.some(a=>a.id===id))return false;let p=progress();if(p[id])return true;p[id]=dateKey();return write('progress',p)};
 const time=()=>{let t=read('time',{});return t?.day===dateKey()&&Number.isFinite(t.seconds)?Math.max(0,t.seconds):0};
 const addTime=seconds=>write('time',{day:dateKey(),seconds:time()+Math.max(0,Math.min(15,seconds))});
 const resetProgress=()=>{try{localStorage.removeItem(key+'progress');localStorage.removeItem(key+'time');return true}catch{return false}};
 const state={notice:''};
 function translate(){
  document.documentElement.lang=lang();document.querySelectorAll('[data-en][data-bg]').forEach(e=>e.textContent=e.dataset[lang()]);
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang())));
 }
 function nav(onChange){
  translate();
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{saveSettings({language:b.dataset.lang});translate();onChange?.()}));
  window.addEventListener('storage',e=>{if(e.key===key+'settings'){translate();onChange?.()}});
 }
 function buildWorlds(el){el.replaceChildren();worlds.forEach(w=>{const a=document.createElement('a');a.className='world';a.href='/app?world='+w.id;a.style.setProperty('--world',w.color);const mark=document.createElement('div');mark.className='mark';mark.textContent=w.icon;mark.setAttribute('aria-hidden','true');const count=document.createElement('small');count.textContent=tr('5 adventures','5 приключения');mark.append(count);const d=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('p');h.textContent=w[lang()][0];p.textContent=w[lang()][1];d.append(h,p);const arrow=document.createElement('span');arrow.className='arrow';arrow.textContent=tr('Explore →','Изследвай →');a.append(mark,d,arrow);el.append(a)})}
 async function hashPIN(pin,salt){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
  const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:Uint8Array.from(salt.match(/../g),v=>parseInt(v,16)),iterations:180000,hash:'SHA-256'},k,256);
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
 }
 async function makePIN(pin){const salt=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');return{salt,hash:await hashPIN(pin,salt)}}
 function speak(text,report){
  if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance!=='function'){report(tr('Speech is unavailable on this device. Read the text instead.','Устройството не поддържа озвучаване. Прочети текста.'));return false}
  const code=lang()==='bg'?'bg':'en';const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(code));
  if(!voice){report(tr('No installed offline voice for this language. Add a local voice in your device settings.','Няма инсталиран офлайн глас за този език. Добави глас от настройките на устройството.'));return false}
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=voice.lang;u.voice=voice;u.rate=getSettings().age==='3-5'?.83:.95;u.onerror=()=>report(tr('Could not play the local voice.','Локалният глас не може да се възпроизведе.'));u.onend=()=>report('');speechSynthesis.speak(u);report(tr('Reading aloud…','Чете на глас…'));return true;
 }
 function initOffline(){if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('/sw.js').catch(()=>{});}
 return {getSettings,saveSettings,lang,tr,dateKey,progress,complete,time,addTime,resetProgress,translate,nav,buildWorlds,hashPIN,makePIN,speak,initOffline,state,key};
})();
