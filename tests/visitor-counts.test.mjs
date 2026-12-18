import test from 'node:test';
import assert from 'node:assert/strict';
import {ADULT_PATH,CONSENT_DAYS,CONSENT_KEY,analyticsContext,privacySignal,readConsent,sanitizePageview,writeConsent} from '../visitor-counts-core.mjs';

function storage(){
  const values=new Map();
  return {getItem:key=>values.has(key)?values.get(key):null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key),values};
}
const production={hostname:'nautilusclaw.com',pathname:ADULT_PATH,search:''};

test('visitor analytics needs an affirmative unexpired adult choice',()=>{
  const store=storage();
  assert.deepEqual(analyticsContext(production,{},store),{allowed:false,reason:'no-choice',choice:null});
  assert.equal(writeConsent(store,'accepted',1000),true);
  assert.equal(readConsent(store,1001),'accepted');
  assert.equal(analyticsContext(production,{},store,1001).allowed,true);
  assert.equal(readConsent(store,1000+CONSENT_DAYS*86400000+1),null);
});

test('rejection, child pages, previews and QA mode never load analytics',()=>{
  const store=storage();
  writeConsent(store,'rejected');
  assert.equal(analyticsContext(production,{},store).reason,'rejected');
  writeConsent(store,'accepted');
  assert.equal(analyticsContext({...production,pathname:'/stories'},{},store).reason,'child-page');
  assert.equal(analyticsContext({...production,hostname:'preview.vercel.app'},{},store).reason,'preview');
  assert.equal(analyticsContext({...production,search:'?analytics=off'},{},store).reason,'qa-disabled');
});

test('Global Privacy Control and Do Not Track override consent',()=>{
  const store=storage();writeConsent(store,'accepted');
  assert.equal(privacySignal({globalPrivacyControl:true}),'Global Privacy Control');
  assert.equal(analyticsContext(production,{globalPrivacyControl:true},store).reason,'privacy-signal');
  assert.equal(privacySignal({doNotTrack:'1'}),'Do Not Track');
  assert.equal(analyticsContext(production,{doNotTrack:'1'},store).allowed,false);
});

test('only a sanitized adult pageview can be sent',()=>{
  const input={type:'pageview',url:'https://nautilusclaw.com/for-grown-ups?campaign=x',route:'/for-grown-ups?campaign=x',referrer:'https://example.com/private',extra:'kept'};
  assert.deepEqual(sanitizePageview(input,production),{type:'pageview',url:'https://nautilusclaw.com/for-grown-ups',route:'/for-grown-ups',path:'/for-grown-ups',extra:'kept'});
  assert.equal(sanitizePageview({...input,type:'event'},production),null);
  assert.equal(sanitizePageview(input,{...production,pathname:'/learn'}),null);
});

test('malformed storage fails closed',()=>{
  const store=storage();store.setItem(CONSENT_KEY,'not-json');
  assert.equal(readConsent(store),null);
  assert.equal(analyticsContext(production,{},store).allowed,false);
});

test('guest and private routes never count even with previous adult consent',()=>{
 const store=storage();writeConsent(store,'accepted');
 for(const pathname of ['/','/moon','/moon-bg','/adventure','/stories','/learn','/recap','/app','/parent','/billing','/login']){
  const page={...production,pathname};
  assert.equal(analyticsContext(page,{},store).allowed,false);
  assert.equal(sanitizePageview({type:'pageview'},page),null);
 }
});
