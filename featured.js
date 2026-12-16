const links=[['shadow','The shadow that ate a town'],['leaf','The leaf post office'],['duet','The quietest seat in the band'],['ink','The museum of splendid mistakes']]
const [id,title]=links[Math.floor((Date.now()+259200000)/604800000)%links.length]
const link=document.getElementById('featured-world')
link.textContent=title+' ↗'
link.href='/discover#'+id
