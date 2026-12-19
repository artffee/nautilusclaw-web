export function ship({state,el,btn,screen,save,tr,rooms,n,teach}){
 const s=state.ship??={paint:0,decal:0,light:true}
 const box=el('section','',screen,'dock')
 const sea=el('div','',box,'harbour')
 sea.innerHTML=`<svg viewBox="0 0 480 210" aria-hidden="true">
 <defs>
 <linearGradient id="depth" x2="0" y2="1"><stop stop-color="#29878a"/><stop offset="1" stop-color="#06283e"/></linearGradient>
 <linearGradient id="hull" x2="0" y2="1"><stop stop-color="#fff5c6"/><stop offset=".2" stop-color="var(--shell)"/><stop offset=".69" stop-color="var(--shell)"/><stop offset="1" stop-color="#13394b"/></linearGradient>
 <linearGradient id="brass" x2="0" y2="1"><stop stop-color="#fff6ca"/><stop offset=".46" stop-color="#edb35f"/><stop offset="1" stop-color="#945126"/></linearGradient>
 <radialGradient id="pane" cx=".35" cy=".2" r=".8"><stop stop-color="#fff"/><stop offset=".28" stop-color="var(--lamp)"/><stop offset="1" stop-color="#134a59"/></radialGradient>
 </defs>
 <rect width="480" height="210" fill="url(#depth)"/>
 <path fill="#d2fff9" opacity=".09" d="M75 0h110L20 210H0ZM207 0h35L84 210H34ZM350 0h60L256 210H125Z"/>
 <path d="M0 175Q52 143 129 186T340 181T480 169V210H0Z" fill="#062c3a"/>
 <g fill="none" stroke="#abebdc" opacity=".6"><circle cx="45" cy="106" r="6"/><circle cx="32" cy="88" r="3"/><circle cx="443" cy="60" r="8"/><circle cx="455" cy="39" r="4"/></g>
 <g class="vessel" stroke="#103747" stroke-width="3" stroke-linejoin="round" fill="url(#brass)">
 <path d="M111 103L63 70L80 114L65 159L112 139Z"/><rect x="51" y="106" width="56" height="15" rx="6"/>
 <ellipse cx="57" cy="113" rx="9" ry="33"/>
 <path d="M216 62V20H252V34H232V62Z"/><rect x="246" y="15" width="13" height="24" rx="5"/>
 <rect x="178" y="43" width="106" height="62" rx="25" fill="url(#hull)"/>
 <rect x="197" y="52" width="66" height="14" rx="7" fill="url(#pane)"/>
 <path class="beam" d="M392 110L480 69V154L392 124Z" fill="#ffe895" opacity=".32" stroke="none"/>
 <ellipse cx="396" cy="117" rx="13" ry="23" fill="url(#pane)"/>
 <path d="M90 116Q91 76 190 72H319C426 72 430 170 322 170H195Q91 164 90 116Z" fill="url(#hull)"/>
 <path d="M148 79Q110 114 150 163M334 76Q379 122 335 168" fill="none" stroke="#513e37" opacity=".45"/>
 <path d="M169 86H315" stroke="#fff4c2" opacity=".65" stroke-width="5" stroke-linecap="round"/>
 <g class="ports"></g>
 <text x="365" y="130" text-anchor="middle" fill="#fff4cb" stroke-width="1" font-size="29" class="decal"></text>
 <text x="237" y="159" fill="#102f39" stroke="none" text-anchor="middle" letter-spacing="4" font-size="10" font-weight="800">NAUTILUS</text></g></svg>`
 const ports=sea.querySelector('.ports')
 const note=el('p','',box,'port-note')
 note.setAttribute('role','status')
 const how=tr('Finish a new mystery or game to earn a star.','Завърши нова загадка или игра за звезда.')
 note.textContent='★ '+state.voyage.stamps.length+' · '+(n<4?how:tr('Tap a window to enter.','Докосни прозорче, за да влезеш.'))
 rooms.forEach(([icon,name,fn],i)=>{
  const x=164+i*51,locked=i>=n,need=i-n+1
  ports.insertAdjacentHTML('beforeend','<circle cx="'+x+'" cy="118" r="22"/><circle cx="'+x+'" cy="118" r="16" fill="'+(!locked?'url(#pane)':'#163345')+'"/>')
  const message=tr('Find '+need+' more '+(need===1?'star':'stars')+' to open the '+name+'! ','За „'+name+'“ ти трябват още '+need+(need===1?' звезда. ':' звезди. '))+how
  const b=btn(locked?'🔒':icon,locked?()=>{note.textContent=message;teach(message)}:fn,sea,'port')
  b.style.setProperty('--x',(x/4.8)+'%');b.style.left='var(--x)'
  b.setAttribute('aria-label',locked?name+' · '+message:tr('Enter ','Влез в ')+name)
  b.title=name
  if(locked)el('span','★'.repeat(need),b,'port-stars').ariaHidden='true'
 })
 const marks=(state.paths?.length>=2)?['★','⚓','♥','☀']:['★','⚓','♥']
 const bar=el('div','',document.getElementById('hull-tools'),'choices')
 const turn=btn(tr('↔ Turn ship','↔ Завърти'),()=>{sea.classList.toggle('turn');turn.setAttribute('aria-pressed',sea.classList.contains('turn'))},bar)
 const paint=btn('',()=>{s.paint=(s.paint+1)%3;update();save()},bar)
 const badge=btn('',()=>{s.decal=(s.decal+1)%marks.length;update();save()},bar)
 turn.setAttribute('aria-pressed','false');paint.title=tr('Change hull colour','Смени цвета');const light=btn(tr('💡 Lights','💡 Светлини'),()=>{s.light=!s.light;update();save()},bar)
 function update(){
  const p=[0,1,2].includes(s.paint)?s.paint:0,d=marks[s.decal]?s.decal:0
  sea.style.setProperty('--shell',['#ef894d','#4acbba','#b699ed'][p])
  sea.style.setProperty('--lamp',s.light?'#fff39c':'#5291ad')
  sea.querySelector('.beam').style.opacity=s.light?.32:0
  light.setAttribute('aria-pressed',s.light)
  const mark=marks[d]
  sea.querySelector('.decal').textContent=mark
  badge.textContent=tr('Sticker ','Знак ')+mark
  paint.textContent='🎨 '+tr(['Copper','Jade','Lilac'][p],['Мед','Нефрит','Люляк'][p])
 }
 update()

}
