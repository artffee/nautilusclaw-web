const refreshHome=()=>{const el=document.querySelector('#worldGrid');if(el)NC.buildWorlds(el);document.querySelectorAll("[data-resource]").forEach(a=>a.href="/"+a.dataset.resource+(NC.lang()==="bg"?"-bg":""))};
NC.nav(refreshHome);refreshHome();NC.initOffline();
