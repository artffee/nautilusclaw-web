const el=id=>document.getElementById(id)
const panel=el('panel'),box=el('inside'),tts=window.speechSynthesis
let bg=typeof location==='undefined'?navigator.language.startsWith('bg'):location.pathname.startsWith('/moon-bg'), step=0, hero=0, place=0, choice=0, age=1, stream, pin='', timer, paused=false, ending=0, online=false
const t=(en,bu)=>bg?bu:en
function add(tag,label,parent=box){
 const node=document.createElement(tag);node.textContent=label;parent.append(node);return node
}
function button(label,fn,parent){
 const b=add('button',label,parent);b.onclick=fn;return b
}
function stop(){tts?.cancel();stream?.getTracks().forEach(track=>track.stop());stream=null}
panel.onclose=()=>{stop();box.replaceChildren()}
function open(label){stop();box.replaceChildren();add('h2',label);if(!panel.open)panel.showModal()}
function go(n){stop();step=n;render()}
function render(){
 document.documentElement.lang=bg?'bg':'en'
 el('lang').textContent=bg?'EN':'БГ'
 el('adult').textContent=t('Grown-ups','Родители')
 el('home').textContent=t('Start over','Отначало')
 el('voice').textContent=t('▷ Read aloud','▷ Прочети ми')
 el('voice').hidden=!tts||paused
 el('home').hidden=!step||paused
 const actions=el('actions');actions.replaceChildren()
 const act=(label,fn)=>button(label,fn,actions)
 const names=[t('Pip','Пип'),t('Lulu','Лулу'),t('Bo','Бо')]
 const who=names[hero],where=[t('the shell garden','градината с миди'),t('the blue cave','синята пещера')][place]
 const page=(heading,copy)=>{
 el('kicker').textContent=t('Moon Reef','Лунният риф')+'  ·  '+(step?step+' / 4':t('NautilusClaw Kids','Наутилус за деца'))
 el('title').textContent=heading;el('story').textContent=copy
 }
 if(paused)return page(t('Time to rest','Време за почивка'),t('A grown-up can start another story.','Помоли възрастен за още една приказка.'))
 if(!step){
 page(t('Who’s still awake?','Кой още не спи?'),t('I’m Pip. The moon lost its lullaby. Pick a friend to help me find it.','Аз съм Пип. Луната изгуби приспивната си песен. Избери ми помощник.'))
 ;[t('Pip the octopus','Октоподът Пип'),t('Lulu the turtle','Костенурката Лулу'),t('Bo the whale','Китът Бо')].forEach((label,i)=>act(label,()=>{hero=i;online=false;ending=i%2;go(1)}))
 }else if(step===1){
 page(t('A silver thread','Сребърна нишка'),t(who+' found a silver thread of music in the waves. Where did it lead?',who+' откри сребърна нишка от музика сред вълните. Накъде водеше тя?'))
 ;[t('The shell garden','Градината с миди'),t('The blue cave','Синята пещера')].forEach((label,i)=>act(label,()=>{place=i;go(2)}))
 }else if(step===2){
 page(t('One missing note','Една нота липсва'),t('In '+where+', '+who+' heard '+(place?'an echo':'two shells')+' sing “la, la …” and stop. How could we finish the tune?','В '+where+' '+who+' чу как '+(place?'едно ехо':'две миди')+' запя'+(place?'':'ха')+' „ла, ла…“ и замлъкна'+(place?'':'ха')+'. Как да довършим песента?'))
 ;[t('Hum a tiny note','Да затананикаме тихичко'),t('Tap a soft rhythm','Да почукаме в ритъм')].forEach((label,i)=>act(label,()=>{choice=i;go(3)}))
 }else if(step===3){
 const lesson=[t('Can you copy that sound?','Можеш ли да повториш звука?'),t('Two notes and one more. How many is that?','Две ноти и още една. Колко станаха?'),t('An echo is sound bouncing back. What could it bounce off here?','Ехото е отразен звук. От какво може да се отрази тук?')][age]
 page(t('The moon listens','Луната слуша'),who+(choice?t(' tapped: tap, tap, tip.',' почука — туп, туп, тип.'):t(' hummed: la, la, loo.',' запя — ла, ла, лу.'))+' '+lesson)
 act(t('Finish the story','Край на приказката'),()=>go(4))
 act(t('Try the other sound','Да опитаме другия звук'),()=>{choice=1-choice;render()})
 }else{
 const answer=[ '',t('Three notes! ','Три ноти! '),place?t('The cave wall answered. ','Стената на пещерата отвърна. '):t('The hard shells reflected the sound. ','Твърдите черупки отразиха звука. ')][age]
 page(t('Goodnight, ','Лека нощ, ')+who,answer+t('The moon tucked the last '+(choice?'tap':'note')+' under its pillow. ','Луната скри '+(choice?'последния удар':'последната нота')+' под възглавницата си. ')+(ending?t('One by one, the stars closed their eyes.','Една по една звездите затвориха очи.'):t('The sea pulled up a blanket of foam and fell asleep.','Морето се зави с одеяло от пяна и заспа.'))+(online?t('\nAI selected this ending.','\nФиналът е избран от ИИ.'):''))
 act(t('Visit a different place','Към друго място'),()=>{online=false;ending=hero%2;go(1)})
 }
}
el('lang').onclick=()=>{bg=!bg;go(step)}
el('home').onclick=()=>go(0)
el('voice').onclick=()=>{
 if(tts.speaking||tts.pending){tts.cancel();return}
 const speech=new SpeechSynthesisUtterance(el('title').textContent+'. '+el('story').textContent)
 speech.lang=bg?'bg-BG':'en-US';speech.rate=.88
 const voice=tts.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(bg?'bg':'en'))
 if(!voice){open(t('Device voice','Глас на устройството'));add('p',t('A local English voice isn’t available. Check your device voices or read together.','Няма наличен местен български глас. Проверете гласовете на устройството или четете заедно.'));return}
 speech.voice=voice;tts.speak(speech)
}
tts?.getVoices()
el('adult').onclick=()=>{
 open(t('For grown-ups','За родители'))
 const a=11+Math.floor(Math.random()*9)
 add('p',pin?t('Enter the session PIN.','Въведете ПИН кода за тази сесия.'):t('A grown-up should set a 4-digit PIN. It resets on reload.','Възрастен задава 4-цифрен ПИН. При презареждане той се изтрива.'))
 function field(label){const input=add('input','',add('label',label));input.inputMode='numeric';input.type='password';input.maxLength=4;return input}
 const sum=pin?null:field(a+' × 7 = ')
 const code=field(t('Session PIN','ПИН за сесията'))
 const msg=add('p','')
 button(t('Unlock','Отключи'),()=>{
 if(pin?code.value!==pin:Number(sum.value)!==a*7||!/^\d{4}$/.test(code.value)){msg.textContent=t('Check the numbers.','Проверете числата.');return}
 pin=code.value;controls()
 })
}
function controls(){
 open(t('Family settings','Семейни настройки'))
 add('p',t('This story keeps choices in memory only. Controls apply here until reload.','Изборите остават само в паметта. Настройките важат тук до презареждане.'))
 const select=add('select','',add('label',t('Learning level ','Възраст ')))
 for(const label of ['3–5','6–8','9–12'])add('option',label,select)
 select.selectedIndex=age;select.onchange=()=>{age=select.selectedIndex;render()}
 button(paused?t('Resume','Продължи'):t('Pause now','Пауза'),()=>{paused=!paused;clearTimeout(timer);panel.close();go(step)})
 if(paused)return
 button(t('Pause in 10 minutes','Пауза след 10 минути'),()=>{
 clearTimeout(timer);timer=setTimeout(()=>{paused=true;panel.close();go(step)},600000);panel.close()
 })
 add('p',t('Colour hunt · Hold an object in the centre. Only the centre colour is sampled. No photo is saved or sent.','Лов на цветове · Поставете предмет в центъра. Измерваме само цвета в средата. Не записваме и не изпращаме снимки.'))
 button(t('Start camera once','Включи камерата веднъж'),camera)
 if(step===3)aiOption()
}
async function camera(){
 open(t('Find a colour','Открий цвят'))
 add('p',t('Try a book, a spoon or a toy. Which two objects are the same colour?','Опитай с книга, лъжица или играчка. Кои два предмета са с еднакъв цвят?'));const video=add('video','');video.muted=true;video.playsInline=true
 try{
 const media=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false})
 if(!panel.open||!video.isConnected||document.hidden){media.getTracks().forEach(track=>track.stop());return}
 stream=media;video.srcObject=media;await video.play()
 const c=document.createElement('canvas'),ctx=c.getContext('2d');c.width=c.height=1
 const result=add('p','')
 button(t('What colour is it?','Какъв е цветът?'),()=>{
 ctx.drawImage(video,video.videoWidth/2-12,video.videoHeight/2-12,24,24,0,0,1,1)
 const [r,g,b]=ctx.getImageData(0,0,1,1).data
 const high=Math.max(r,g,b),delta=high-Math.min(r,g,b)
 const hue=((high===r?(g-b)/delta:high===g?2+(b-r)/delta:4+(r-g)/delta)*60+360)%360
 const i=high<45?0:delta<30?(high>200?1:2):hue<18||hue>=340?3:hue<45?4:hue<72?5:hue<165?6:hue<250?7:8
 result.textContent=t(['Black','White','Grey','Red','Orange','Yellow','Green','Blue','Purple or pink'],['Черно','Бяло','Сиво','Червено','Оранжево','Жълто','Зелено','Синьо','Лилаво или розово'])[i]+t(' · Find something else like it!',' · Намери още нещо в този цвят!')
 result.style.borderBottom='14px solid rgb('+[r,g,b].join(',')+')'
 })
 button(t('Stop camera','Спри камерата'),()=>{stop();panel.close()})
 }catch{stop();if(video.isConnected){video.remove();add('p',t('Camera unavailable. Can you spot something blue?','Камерата е недостъпна. Виждаш ли нещо синьо?'))}}
}
function aiOption(){
 add('p',t('Optional AI preview · Sends only the friend, place and sound choices to the server and AI provider to pick a written ending. Requires a private adult access code.','По желание · За избор на написан финал изпращаме до сървъра и доставчика на ИИ само избрания герой, място и звук. Нужен е частен код за възрастни.'))
 const key=add('input','',add('label',t('Preview code','Код за достъп')));key.type='password';key.autocomplete='off'
 const msg=add('p','')
 const b=button(t('Choose with AI','Избери с ИИ'),async()=>{
 if(!key.value)return
 b.disabled=true
 try{
 const response=await fetch('/api/moon',{method:'POST',credentials:'omit',headers:{Authorization:'Bearer '+key.value,'Content-Type':'application/json'},body:JSON.stringify({hero,place,choice}),signal:AbortSignal.timeout(9000)})
 const data=await response.json()
 if(!response.ok||![0,1].includes(data.ending))throw Error()
 if(panel.open&&b.isConnected){ending=data.ending;online=true;panel.close();go(4)}
 }catch{msg.textContent=t('AI unavailable. The regular story still works.','ИИ е недостъпен. Приказката продължава и без него.')}
 finally{key.value='';b.disabled=false}
 })
}
function leave(){stop();panel.close()}
window.addEventListener('pagehide',leave)
document.addEventListener('visibilitychange',()=>{if(document.hidden)leave()})
render()
