document.getElementById('copyNote').onclick=async()=>{
 const note='NautilusClaw family feedback — '+document.getElementById('topic').value
 const status=document.getElementById('noteStatus')
 try{await navigator.clipboard.writeText(note);status.textContent='Copied. Nothing sent.'}catch{status.textContent=note}
}