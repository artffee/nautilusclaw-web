export const CONSENT_KEY='nautilus-grownups-visitor-consent-v1';
export const CONSENT_DAYS=180;
export const PRODUCTION_HOSTS=new Set(['nautilusclaw.com','www.nautilusclaw.com']);
export const ADULT_PATH='/for-grown-ups';

export function privacySignal(navigatorLike={}){
  if(navigatorLike.globalPrivacyControl===true)return 'Global Privacy Control';
  const dnt=String(navigatorLike.doNotTrack??navigatorLike.msDoNotTrack??'').toLowerCase();
  return dnt==='1'||dnt==='yes'?'Do Not Track':'';
}

export function readConsent(storage,now=Date.now()){
  try{
    const raw=storage?.getItem(CONSENT_KEY);
    if(!raw)return null;
    const value=JSON.parse(raw);
    if(!['accepted','rejected'].includes(value?.choice)||!Number.isFinite(value?.expiresAt)||value.expiresAt<=now){
      storage?.removeItem(CONSENT_KEY);
      return null;
    }
    return value.choice;
  }catch{return null;}
}

export function writeConsent(storage,choice,now=Date.now()){
  if(!['accepted','rejected'].includes(choice))throw new TypeError('Unknown visitor-statistics choice.');
  const expiresAt=now+CONSENT_DAYS*24*60*60*1000;
  try{storage?.setItem(CONSENT_KEY,JSON.stringify({choice,expiresAt}));return true;}catch{return false;}
}

export function analyticsContext(locationLike,navigatorLike={},storage,now=Date.now()){
  const host=String(locationLike?.hostname||'').toLowerCase();
  const path=String(locationLike?.pathname||'').replace(/\/$/,'')||'/';
  const params=new URLSearchParams(locationLike?.search||'');
  const signal=privacySignal(navigatorLike);
  if(!PRODUCTION_HOSTS.has(host))return {allowed:false,reason:'preview'};
  if(path!==ADULT_PATH)return {allowed:false,reason:'child-page'};
  if(params.get('analytics')==='off')return {allowed:false,reason:'qa-disabled'};
  if(signal)return {allowed:false,reason:'privacy-signal',signal};
  const choice=readConsent(storage,now);
  return {allowed:choice==='accepted',reason:choice||'no-choice',choice};
}

export function sanitizePageview(event,locationLike){
  const host=String(locationLike?.hostname||'').toLowerCase();
  const path=String(locationLike?.pathname||'').replace(/\/$/,'')||'/';
  if(!event||event.type!=='pageview'||!PRODUCTION_HOSTS.has(host)||path!==ADULT_PATH)return null;
  const {referrer: _referrer, ...safe}=event;
  return {...safe,url:`https://nautilusclaw.com${ADULT_PATH}`,route:ADULT_PATH,path:ADULT_PATH};
}
