import {ADULT_PATH,CONSENT_KEY,analyticsContext,privacySignal,readConsent,sanitizePageview,writeConsent} from './visitor-counts-core.mjs';

const panel=document.querySelector('[data-visitor-consent]');
const accept=document.querySelector('[data-visitor-accept]');
const reject=document.querySelector('[data-visitor-reject]');
const settings=document.querySelector('[data-visitor-settings]');
const status=document.querySelector('[data-visitor-status]');
const message=document.querySelector('[data-visitor-message]');
let loaded=false;
let storage;
try { storage=window.localStorage; } catch {}
function allowed(){return analyticsContext(location,navigator,storage).allowed;}

function setStatus(text){if(status)status.textContent=text;}
function openPanel(){if(panel){panel.hidden=false;accept?.focus();}}
function closePanel(){if(panel)panel.hidden=true;}

function loadAnalytics(){
  if(loaded||!analyticsContext(location,navigator,storage).allowed)return false;
  loaded=true;
  window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};
  window.va('beforeSend',event=>allowed()?sanitizePageview(event,location):null);
  const script=document.createElement('script');
  script.id='vercel-analytics-script';
  script.defer=true;
  script.src='/_vercel/insights/script.js';
  script.dataset.sdkn='nautilus-grownups-opt-in';
  script.referrerPolicy='no-referrer';
  script.onload=()=>{if(allowed())setStatus('Adult-page visitor counting is enabled. Stories and games are never measured.');};
  script.onerror=()=>{loaded=false;script.remove();if(allowed())setStatus('The visitor counter could not load. No page view was sent.');};
  setStatus('Loading the optional visitor counter…');
  document.head.append(script);
  return true;
}

function update(){
  const signal=privacySignal(navigator);
  const context=analyticsContext(location,navigator,storage);
  settings.hidden=context.reason==='preview'||context.reason==='qa-disabled';
  if(signal){
    closePanel();
    if(message)message.textContent=`${signal} is enabled, so visitor counting stays off.`;
    setStatus(`${signal} is respected. No visitor statistic is sent.`);
    return;
  }
  if(context.reason==='preview'||context.reason==='qa-disabled'){
    closePanel();
    setStatus('Visitor counting is disabled on this preview.');
    return;
  }
  const choice=readConsent(storage);
  if(choice==='accepted'){closePanel();loadAnalytics();return;}
  if(choice==='rejected'){
    closePanel();
    setStatus('Visitor counting is off for this browser. You can change this with Visitor settings.');
    return;
  }
  openPanel();
  setStatus('Visitor counting is off until a grown-up chooses.');
}

accept?.addEventListener('click',()=>{
  if(privacySignal(navigator)){update();return;}
  if(!storage||!writeConsent(storage,'accepted')){closePanel();setStatus('Browser storage is unavailable. Counting stays off.');return;}
  closePanel();
  loadAnalytics();
});

reject?.addEventListener('click',()=>{
  writeConsent(storage,'rejected');
  closePanel();
  setStatus('Visitor counting is off for this browser. You can change this with Visitor settings.');
});

settings?.addEventListener('click',()=>{
  const current=readConsent(storage);
  if(current==='accepted'){
    try{storage.removeItem(CONSENT_KEY);}catch{setStatus('Unable to clear settings. Check browser storage.');return;}
    location.reload();
    return;
  }
  openPanel();
});

window.addEventListener('storage',event=>{if(event.key===CONSENT_KEY||event.key===null)update();});
update();
