const refreshHome=()=>{const el=document.querySelector('#worldGrid');if(el)NC.buildWorlds(el)};
NC.nav(refreshHome);refreshHome();NC.initOffline();
