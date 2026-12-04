import {ADULT_PATH,CONSENT_KEY,analyticsContext,privacySignal,readConsent,sanitizePageview,writeConsent} from './visitor-counts-core.mjs';

const panel=document.querySelector('[data-visitor-consent]');
const accept=document.querySelector('[data-visitor-accept]');
const reject=document.querySelector('[data-visitor-reject]');
const settings=document.querySelector('[data-visitor-settings]');
const status=document.querySelector('[data-visitor-status]');
const message=document.querySelector('[data-visitor-message]');
let loaded=false;

function setStatus(text){if(status)status.textContent=text;}
function openPanel(){if(panel){panel.hidden=false;accept?.focus();}}
function closePanel(){if(panel)panel.hidden=true;}

function loadAnalytics(){
  if(loaded||!analyticsContext(location,navigator,localStorage).allowed)return false;
  loaded=true;
  window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};
  window.va('beforeSend',event=>sanitizePageview(event,location));
  const script=document.createElement('script');
  script.id='vercel-analytics-script';
  script.defer=true;
  script.src='/_vercel/insights/script.js';
  script.dataset.sdkn='nautilus-grownups-opt-in';
  document.head.append(script);
  setStatus('Optional adult-page counting is on for this browser. No child story or game page is measured.');
  return true;
}

function update(){
  const signal=privacySignal(navigator);
  const context=analyticsContext(location,navigator,localStorage);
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
  const choice=readConsent(localStorage);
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
  writeConsent(localStorage,'accepted');
  closePanel();
  loadAnalytics();
});

reject?.addEventListener('click',()=>{
  writeConsent(localStorage,'rejected');
  closePanel();
  setStatus('Visitor counting is off for this browser. You can change this with Visitor settings.');
});

settings?.addEventListener('click',()=>{
  const current=readConsent(localStorage);
  if(current==='accepted'){
    localStorage.removeItem(CONSENT_KEY);
    location.reload();
    return;
  }
  openPanel();
});

window.addEventListener('storage',event=>{if(event.key===CONSENT_KEY)update();});
update();
