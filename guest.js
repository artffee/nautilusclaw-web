const bg=document.documentElement.lang==='bg',t=(en,bu)=>bg?bu:en
const panel=document.createElement('details')
panel.id='family-tools'
panel.innerHTML='<summary>'+t('Reading & offline options','Четене и офлайн достъп')+'</summary><div></div>'
const host=document.getElementById('reading-options')
if(host)host.append(panel);else document.body.prepend(panel)
const row=panel.lastChild
function control(name,fn){const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=fn;row.append(b);return b}
for(const [id,name] of [['nc-space',t('Roomier font & spacing','Шрифт и разстояние')],['nc-big',t('Larger text','Едър текст')],['nc-contrast',t('High contrast','Висок контраст')]]){
 const b=control(name,()=>{
  const on=document.documentElement.classList.toggle(id)
  b.setAttribute('aria-pressed',String(on))
  try{sessionStorage.setItem(id,String(on))}catch{}
 })
 b.setAttribute('aria-pressed','false')
 try{if(sessionStorage.getItem(id)==='true')b.click()}catch{}
}
const cards=document.createElement('a')
cards.href=bg?'/discover-bg#cards':'/discover#cards'
cards.textContent=t('Printable cards','Карти за печат')
row.append(cards)
if(!bg&&location.pathname!='/junior'){
 const junior=document.createElement('a')
 junior.href='/junior'
 junior.textContent='NEMO Junior'
 row.append(junior)
}
const status=document.createElement('p');status.setAttribute('role','status')
const cacheName='nautilus-guest-v1'
async function download(){
 try{
  status.textContent=t('Saving free activities…','Запазване на игрите…')
  await navigator.serviceWorker.register('/guest-sw.js')
  const reg=await navigator.serviceWorker.ready
  const channel=new MessageChannel()
  channel.port1.onmessage=({data})=>{
   status.textContent=data?t('Ready offline. Bookmark the activity shelf or add it to your home screen.','Готово за офлайн игра. Запази библиотеката или я добави към началния екран.'):t('Could not save all activities. Reconnect and try again.','Непълен запис. Опитай пак с интернет.')
  }
  reg.active.postMessage('save',[channel.port2])
 }catch{status.textContent=t('Offline storage unavailable.','Няма място за офлайн запис.')}
}
if('serviceWorker' in navigator&&'caches' in window){
 control(t('Save free activities offline','Запази за офлайн игра'),download)
 control(t('Remove offline copy','Изтрий офлайн копието'),async()=>{
  try{await caches.delete(cacheName);status.textContent=t('Offline copy removed.','Офлайн копието е изтрито.')}catch{status.textContent=t('Check browser storage.','Провери настройките на браузъра.')}
 })
}
row.append(status)
