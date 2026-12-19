import {puddle} from './puddle.mjs'
import {ship} from './ship.mjs'
import {hands} from './captain.mjs'
import {charts,clues,roomCount,audioPattern} from './voyage-core.mjs'
export function voyage({startButton,teach,guide,track,card,state,show,btn,el,row,grid,face,save,home,screen,link,read,build}){
 const $=id=>document.getElementById(id),day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000};
 let won=false,bg=state.bg===true,active=()=>hub(),round=0,context,timers=[];
 const tr=(en,bu)=>bg?bu:en;
 const data=()=>state.voyage??={stamps:[],history:[],decor:0,pet:0,records:[],limit:0};
 function clear(){timers.forEach(clearTimeout);timers=[]}
 function open(tag,title,desc,view){
  won=false;clear();show(tag,title,desc,view);active=view;screen.lang=bg?'bg':'en';
  if(view===hub)return
  const r=row();r.classList.add('voy-nav');
  btn(tr('Cabins','Каюти'),hub,r);btn(tr('Passport','Паспорт'),passport,r);
  btn(bg?'English':'Български',()=>{bg=!bg;state.bg=bg;save();active()},r)
 }
 const info=txt=>{$('feedback').textContent=txt};
 function record(id){
  const v=data();if(!v.stamps.includes(id))v.stamps.push(id);
  v.records=v.records.filter(x=>x[0]>day()-7);
  if(!v.records.some(x=>x[0]===day()&&x[1]===id))v.records.push([day(),id]);
  face('happy');save()
 }
 function win(id,txt){
  if(!won&&id>=8&&id<=14)track('puzzles')
  won=true
  const fresh=!data().stamps.includes(id),before=roomCount(data().stamps)
  record(id)
  const more=roomCount(data().stamps)>before
  info(txt+' '+(more?tr(['','Aquarium open!','Pet bay open!','Observatory open!'][before],['','Аквариумът е отворен!','Роботите са тук!','Обсерваторията е отворена!'][before]):fresh?tr('Stamp earned!','Нов печат!'):tr('Welcome back!','Добре дошли!')));btn(tr('Visit my submarine','Към подводницата'),hub,$('feedback'))
 }
 const tiny=puddle({show,el,btn,screen,face,track,guide,say:text=>{guide(text);if(state.auto!==false)teach(text)},record,hub,card,state,day,tr,bg:()=>bg})
 function hub(){
  const v=data(),n=roomCount(v.stamps);
  open(tr('NEMO Junior · Voyage','НЕМО Джуниър · Плаване'),tr('My submarine','Моята подводница'), '',hub)
  startButton(bg)
  const rooms=[['🧭',tr('Bridge','Мостик'),atlas],['🐠',tr('Aquarium','Аквариум'),tank],['🤖',tr('Pet bay','Роботи'),pet],['🔭',tr('Observatory','Обсерватория'),planet]];
  ship({state,el,btn,screen,save,tr,rooms,n,teach})
  const nav=row()
  btn(tr('Play games','Към игрите'),games,nav)
  btn(tr('Bedtime story','За лека нощ'),()=>{track('stories');bedtime()},nav)
  btn(tr('Passport','Паспорт'),passport,nav)
  btn(bg?'English':'Български',()=>{bg=!bg;state.bg=bg;save();hub()},nav)
 }
 function atlas(){open(tr('Bridge','Мостик'),tr('Chart a course','Избери посока'),tr('Three clues await in every world.','Във всеки свят те чакат три улики.'),atlas);const g=grid();charts.forEach((w,i)=>btn(w[2]+' '+w[+bg]+(data().stamps.includes(i)?' ✓':''),()=>secret(i),g,'choice'))}
 function secret(i=day()%8,step=0,seed=day(),route=-1,solved=false){
  const w=charts[i],obj=w[3+Number(bg)],view=()=>secret(i,step,seed,route,solved),title=w[+bg];
  if(route<0){
   open(tr('Secret mission','Тайна мисия'),title,tr('A strange echo! We’re looking for '+obj+'. Which trail should we follow?','Чува се странно ехо! Търсим '+obj+'. Коя следа ще последваме?'),view);
   const paths=grid()
   btn(tr('Follow the bubbles','По мехурчетата'),()=>secret(i,0,seed,0),paths,'trail')
   btn(tr('Follow the melody','По мелодията'),()=>secret(i,0,seed,1),paths,'trail')
   if(state.age===0)guide(tr('Tap the bubbles or the music note.','Докосни мехурчетата или нотата.'))
   return
  }
  if(step===3){
   open(tr('Mystery solved','Загадката е решена'),tr('You found it!','Успя!'),tr('The '+(route?'melody':'bubble trail')+' led us to '+obj+'. You guided the rescue team home. Draw what happens next.','По '+(route?'мелодията':'мехурчетата')+' открихме '+obj+'. Ти върна екипа у дома. Нарисувай какво става после.'),view);
   if(!data().history.includes(seed))data().history=[seed,...data().history].slice(0,7);
   win(i,title+' ✓');card(tr(hands[i],'Нарисувай карта на света „'+title+'“. Скрий находката и дай две подсказки на приятел.'),bg);btn(tr('Print certificate','Отпечатай грамота'),certificate,row());return
  }
  const q=clues(i,state.age,seed+i+route,bg)[step];
  open(title+' · '+(step+1)+'/3',q.q,[tr('Power the searchlight.','Включи прожектора.'),tr('Check the field guide.','Провери в справочника.'),tr('Decode the beacon.','Разчети сигнала.')][step],view);
  el('div',q.art,screen,'signal');const g=row();
  q.choices.forEach(c=>btn(c,()=>{if(c!==q.answer){face('think');info(q.hint);return}
   if(!solved)track('puzzles')
   solved=true
   face('happy');g.querySelectorAll('button').forEach(b=>b.disabled=true);info(tr('Correct! The signal is clearer.','Точно така! Сигналът е по-ясен.'));btn(tr('Continue →','Напред →'),()=>{if(step===2)track('missions');secret(i,step+1,seed,route)},$('feedback'))
  },g))
 }
 function games(){
  open(tr('Playroom','Игротека'),tr('Choose a game','Избери игра'),tr('No timer. Try as often as you like.','Без таймер. Опитвай колкото пъти искаш.'),games);
  const g=grid();
  [tr('Spot the difference','Открий разликата'),tr('Musical memory','Музикална памет'),tr('Tell the time','Колко е часът'),tr('Shell shop','Магазин'),tr('Chess school','Училище по шах'),tr('Escape the sub','Бягство'),tr('Detective','Детектив'),tr('Draw a creature','Нарисувай герой'),tr('Build a planet','Създай планета'),tr('Robot coding','Програмирай робот')].forEach((label,i)=>btn(label,()=>{round++;[spot,music,clock,shop,chess,escape,detective,draw,planet,()=>location.assign(bg?'/robots-bg#code':'/robots#code')][i]()},g,'choice'))
 }
 function game(name,desc,fn){open(tr('Playroom','Игротека'),name,desc,fn);btn(tr('All games','Всички игри'),games,row())}
 function spot(){game(tr('Odd one out','Кое е различно?'),tr('Find the one fish swimming the other way.','Открий рибата, която плува наобратно.'),spot);
 const g=el('div','',screen,'shoal'),size=3+state.age,idx=(round*7+day())%(size*size);g.style.gridTemplateColumns='repeat('+size+',1fr)';
 for(let i=0;i<size*size;i++){let b=btn('🐟',()=>i===idx?win(8,tr('Sharp eyes!','Наблюдателно око!')):info(tr('Look at the tails.','Виж опашките.')),g);if(i===idx)b.style.transform='scaleX(-1)';b.setAttribute('aria-label',(i+1)+' '+(i===idx?tr('right','надясно'):tr('left','наляво')))}}
 function music(){
  game(tr('Echo the tune','Повтори мелодията'),tr('Watch the notes, then repeat them. Sound is optional.','Запомни нотите и ги повтори. Звукът е по избор.'),music);
  let seq=audioPattern(state.age,day()+round),pos=0,playing=false;
  const g=row(),notes=['Do','Re','Mi','Sol'].map((s,i)=>btn(bg?['До','Ре','Ми','Сол'][i]:s,()=>{if(playing)return;tone(i);if(i!==seq[pos]){pos=0;info(tr('Try again from the first note.','Започни от първата нота.'));return}pos++;info('♪ '.repeat(pos));if(pos===seq.length){win(9,tr('Perfect echo!','Точно ехо!'));pos=0}},g));
  function tone(i){try{context??=new AudioContext();context.resume();const o=context.createOscillator(),gain=context.createGain();o.frequency.value=[262,294,330,392][i];gain.gain.setValueAtTime(.13,context.currentTime);gain.gain.exponentialRampToValueAtTime(.001,context.currentTime+.4);o.connect(gain).connect(context.destination);o.start();o.stop(context.currentTime+.42)}catch{}}
  btn(tr('Play sequence','Чуй поредицата'),()=>{if(playing)return;playing=true;pos=0;info('');seq.forEach((n,j)=>{timers.push(setTimeout(()=>{tone(n);notes[n].classList.add('lit')},j*750),setTimeout(()=>{notes[n].classList.remove('lit');if(j===seq.length-1){playing=false;info(tr('Your turn!','Твой ред!'))}},j*750+540))})},screen,'primary')
 }
 function quiz(id,answers,correct,hint){const g=row();answers.forEach(a=>btn(a,()=>{if(a!==correct)return info(hint);g.querySelectorAll('button').forEach(b=>b.disabled=true);win(id,tr('Well spotted!','Браво!'))},g))}
 function clock(){game(tr('Ship’s clock','Корабен часовник'),tr('What time is it?','Колко е часът?'),clock);let h=1+(day()+round)%10,m=[0,30,15][state.age],v=h+':'+String(m).padStart(2,'0');
 let dial=el('div','',screen,'dial');for(let i=1;i<=12;i++){let x=el('span',i,dial);x.style.left=50+41*Math.sin(i*Math.PI/6)+'%';x.style.top=50-41*Math.cos(i*Math.PI/6)+'%'}
 for(let deg of [h*30+m/2,m*6])el('i','',dial).style.transform='rotate('+deg+'deg)';
 quiz(10,[v,(h+1)+v.slice(-3),h+':45'].sort(),v,tr('The short hand shows the hour.','Късата стрелка показва часа.'))}
 function shop(){let a=1+round%4,b=1+state.age*3;game(tr('Shell shop','Магазин'),tr('A pear costs '+a+' shells and a hat costs '+b+'. Pay the exact total.','Круша струва '+a+' миди, а шапка '+b+'. Плати точната сума.'),shop);let total=0,out=el('div','0 🐚',screen,'signal'),g=row();[1,2,5].forEach(n=>btn('+'+n,()=>{total+=n;out.textContent=total+' 🐚'},g));btn('↺',shop,g);btn(tr('Pay','Плати'),()=>total===a+b?win(11,tr('Exact change!','Точна сума!')):info(total>a+b?tr('Too many. Reset and try again.','Твърде много. Започни отначало.'):tr('Add more shells.','Добави още миди.')),row())}
 function chess(){game(tr('Rook practice','Ход с топ'),tr('Tap the square where the rook can capture the pawn in one move.','Докосни полето, където топът може да вземе пешка с един ход.'),chess);
 let g=el('div','',screen,'board');for(let i=0;i<16;i++){let b=btn(i===12?'♖':[0,6,9].includes(i)?'♟':'·',()=>i===0?win(12,tr('Straight up the file!','Направо нагоре!')):info(tr('A rook travels in straight lines, never diagonally.','Топът се движи направо, без диагонали.')),g);b.setAttribute('aria-label','abcd'[i%4]+(4-Math.floor(i/4))+' '+b.textContent)}}
 function escape(){game(tr('Escape the sub','Бягство от подводницата'),tr('Open the hatch. Enter the number of stars, then moons, then hearts.','Отвори люка. Въведи броя на звездите, после на луните и сърцата.'),escape);
 let code=[1+round%3,1+(round+2)%3,1+(round+1)%3],pos=0;el('div',code.map((n,i)=>['★','☾','♥'][i].repeat(n)).join('  '),screen,'signal');let g=row();[1,2,3].forEach(n=>btn(n,()=>{if(n!==code[pos])return info(tr('Count the next group again.','Преброй следващата група отново.'));if(++pos===3){g.remove();win(13,tr('Hatch open!','Люкът е отворен!'))}else info('✓ '.repeat(pos))},g))}
 function detective(){game(tr('Who left the tracks?','Чии са следите?'),tr('Two webbed feet. White feathers. A visitor who can fly and swim.','Два крака с ципи. Бели пера. Гостът може да лети и да плува.'),detective);quiz(14,['🐇','🦢','🐢'],'🦢',tr('Look for a bird.','Потърси птица.'))}
 function draw(){
  game(tr('Swimming sketch','Плуваща рисунка'),tr('Draw a creature with your finger or mouse, or try a fish stamp.','Нарисувай герой с пръст или мишка или избери рибка.'),draw);
  const c=el('canvas','',screen,'sketch'),ctx=c.getContext('2d');c.width=640;c.height=300;c.setAttribute('aria-label',tr('Drawing pad','Поле за рисуване'));
  let ink=false,pen=null;
  function point(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*300/r.height]}
  c.onpointerdown=e=>{if(pen!==null)return;pen=e.pointerId;c.setPointerCapture(pen);ctx.beginPath();ctx.moveTo(...point(e));ctx.lineWidth=9;ctx.lineCap='round';ctx.strokeStyle='#125568'};
  c.onpointermove=e=>{if(pen!==e.pointerId)return;ctx.lineTo(...point(e));ctx.stroke();ink=true};
  c.onlostpointercapture=()=>pen=null;
  const g=row();btn('🐠',()=>{ctx.font='114px sans-serif';ctx.fillText('🐠',250,190);ink=true},g);
  btn(tr('Clear','Изчисти'),draw,g);btn(tr('Swim!','Плувай!'),()=>{if(!ink)return info(tr('Add a fish first.','Първо добави рибка.'));c.classList.add('swim');win(15,tr('Off it goes!','Потегли!'))},g)
 }
 function planet(){
  game(tr('Build a planet','Създай планета'),tr('Choose a colour, add rings or moons, then launch.','Избери цвят, добави пръстени или луни и изстреляй планетата.'),planet);
  const sky=el('div','',screen,'sky'),orb=el('div','',sky,'orb'),moons=el('span','',sky),g=row();let i=0,m=0;
  btn(tr('Colour','Цвят'),()=>orb.style.backgroundColor=['#e77848','#35c3bf','#c19dec'][++i%3],g);
  btn(tr('Rings','Пръстени'),()=>orb.classList.toggle('rings'),g);
  btn(tr('Moons','Луни'),()=>moons.textContent='● '.repeat(++m%4),g);
  btn(tr('Launch','Старт'),()=>{orb.classList.add('swim');win(16,tr('In orbit!','В орбита!'))},screen,'primary')
 }
 function tank(){
  open(tr('Cabin 2','Каюта 2'),tr('Aquarium','Аквариум'),tr('Choose a home for the little fish.','Избери дом за рибките.'),tank);
  const v=data(),a=el('div','',screen,'sky tank');el('span','🐟 🐠 🐡',a,'swim');const g=row();
  const items=['🪸','🐚','🪨'];el('div',items[v.decor].repeat(3),a);
  items.forEach((s,i)=>btn(s,()=>{v.decor=i;save();tank()},g))
 }
 function pet(){
  open(tr('Cabin 3','Каюта 3'),tr('Pet bay','Роботи'),tr('Choose a robot friend and teach it a trick.','Избери робот за приятел и го научи на трик.'),pet);
  const v=data(),items=['🐶','🐱','🐰'],a=el('div',items[v.pet],screen,'signal'),g=row();
  items.forEach((s,i)=>btn(s,()=>{v.pet=i;save();pet()},g));
  btn(tr('Dance','Танцувай'),()=>{a.classList.toggle('swim');face('happy');info('♪ ♫ ♪')},row())
 }
 function passport(){
  const v=data(),next=charts.findIndex((w,i)=>!v.stamps.includes(i));
  open(tr('Captain’s log','Дневник'),tr('Voyage passport','Паспорт'),tr('Activities completed in the last seven days','Завършени дейности през последните седем дни')+' · '+v.records.filter(r=>r[0]>day()-7).length,passport);
  el('div',charts.map((w,i)=>v.stamps.includes(i)?w[2]:'○').join(' '),screen,'signal');
  el('p',tr('Worlds','Светове')+' '+v.stamps.filter(i=>i<8).length+'/8 · '+tr('Game stamps','Печати от игри')+' '+v.stamps.filter(i=>i>=8).length+'/12');
  if(next>=0)btn(tr('Try next · ','Следваща мисия · ')+charts[next][+bg],()=>secret(next),screen,'primary');
  const g=row();if(v.stamps.length)btn(tr('Certificate','Грамота'),certificate,g);
  btn(tr('Worksheet','Работен лист'),worksheet,g)
 }
 function printButton(){btn(tr('Print or save PDF','Отпечатай или запази PDF'),()=>window.print(),row())}
 function certificate(){
  open('NEMO Junior',tr('Explorer certificate','Грамота за изследовател'),tr('Awarded for curiosity and creative problem solving.','За любознателност и творческо мислене.'),certificate);
  el('h2','★ '+data().stamps.length+' · '+tr('Discovery stamps','Печати за открития'));
  charts.forEach((w,i)=>{if(data().stamps.includes(i))el('p',w[2]+' '+w[+bg])});printButton()
 }
 function worksheet(){
  const i=day()%8;open('NEMO Junior',charts[i][+bg],tr('Circle the answer to each clue.','Огради верния отговор на всяка загадка.'),worksheet);
  clues(i,state.age,day()+i,bg).forEach(q=>{el('strong',q.q);el('p',q.art+'   →   '+q.choices.join('   /   '))});
  el('p',tr('Draw the next destination below.','Нарисувай следващата спирка отдолу.'));printButton()
 }
 function bedtime(){
  const w=charts[day()%8];
  open(tr('Bedtime','За лека нощ'),tr('The quiet light','Тихата светлинка'),tr('On the way back from '+w[0]+', NEMO saw one tiny light blinking beneath the waves. A sleepy lanternfish had lost its way.','На връщане от „'+w[1]+'“ НЕМО видя светлинка под вълните. Една сънена рибка се беше изгубила.'),bedtime);
  el('p',tr('NEMO dimmed the lamps. One by one, little lights appeared in the dark. A whole family of lanternfish! The smallest light nestled between two bigger ones. NEMO closed his eyes and the sea rocked them all to sleep.','НЕМО приглуши лампите. В мрака една по една светнаха още светлинки. Цяло семейство рибки! Малката се сгуши между две по-големи. НЕМО затвори очи и морето ги залюля нежно, докато заспаха.'),screen,'story');
  btn(tr('Read aloud','Прочети на глас'),read,row());card(tr('Draw the family of lights. Which one would you follow home?','Нарисувай семейството от светлинки. Коя би те отвела у дома?'),bg)
 }
 return {start(){if(state.age===0)tiny();else secret()},discover(i){
  const done=state.paths??=[]
  const fresh=!done.includes(i)
  if(fresh)done.push(i)
  save()
  info(fresh&&done.length===2?'A new sticker is waiting on your submarine!':'Your story is ready!')
 },hub,secret,games,passport,clear,enter(value){bg=value;state.bg=bg;save();hub()},reset(){bg=false;clear()}}
}
