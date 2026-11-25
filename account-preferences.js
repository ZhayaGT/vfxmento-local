import {preferenceAllowed,preferenceKeys,validPreference,favoritePreferenceKey,favoritePreferenceChanged} from './account-preference-schema.js';
import {createPreferenceScheduler} from './account-preference-scheduler.js';
let userId=null,version=0,values={},pending={},tokens={},sending=null,active=false,cloudEnabled=false;
let immediateKeys=new Set();
const scheduler=createPreferenceScheduler(()=>flush());
const raw=globalThis.Storage?{get:Storage.prototype.getItem,set:Storage.prototype.setItem,remove:Storage.prototype.removeItem}:{};
const storage=(()=>{try{return globalThis.localStorage;}catch{return null;}})();
const get=key=>raw.get.call(storage,key),set=(key,value)=>raw.set.call(storage,key,value),cacheKey=id=>'vfx-account-preferences:'+id;
export const preferenceSync={status:'loading',updatedAt:null,flush:()=>flush(),saveCurrent:()=>saveCurrentPreferences()};
export async function saveCurrentPreferences(){
 if(sending)await sending;
 if(!active||!cloudEnabled)return {saved:false,status:preferenceSync.status,message:cloudEnabled?'账号设置尚未就绪，请刷新后重试。':'请登录并在“管理空间”启用云存储；使用习惯仍保存在本机。'};
 readJournal();
 try{for(const [key,value]of Object.entries(values))if(validPreference(key,value))journal(key,value,immediateKeys.has(key));cache();}
 catch{status('unavailable');return {saved:false,status:'unavailable',message:'本地设置暂时无法读取，请重试。'};}
 await flush();
 const saved=preferenceSync.status==='saved';
 return {saved,status:preferenceSync.status,message:saved?'本地使用习惯已保存到云端“账号设置”。':preferenceSync.status==='pending'?'使用习惯已留在本机，云端正在等待同步，请稍后重试。':'使用习惯保存未完成，本机内容保留，请重试。'};
}
export async function reloadAfterAccountChange({prepare=()=>globalThis.texforge?.prepareAccountReload?.(),reload=()=>location.reload(),onError=()=>status('unavailable')}={}){
 try{if(await prepare()===false)return false;reload();return true;}catch(error){onError(error);return false;}
}
function status(value){preferenceSync.status=value;dispatchEvent(new CustomEvent('account-preferences-status',{detail:{...preferenceSync,flush:undefined}}));}
function cache(){try{set(cacheKey(userId),JSON.stringify({values,pending:{},version}));}catch{}}
const journalPrefix=()=>cacheKey(userId)+':pending:';
// Each changed key is durable independently; another tab cannot overwrite a whole pending batch.
function journal(key,value,immediate=false){const record=JSON.stringify({value,token:[...crypto.getRandomValues(new Uint32Array(4))].join('-'),...(immediate?{immediate:true}:{})});set(journalPrefix()+key,record);tokens[key]=record;pending[key]=value;if(immediate)immediateKeys.add(key);}
function readJournal(){
 const next={},nextTokens={};immediateKeys=new Set();for(let i=0;i<storage.length;i++){const name=storage.key(i);if(!name?.startsWith(journalPrefix()))continue;const key=name.slice(journalPrefix().length);try{const record=get(name),item=JSON.parse(record);if(validPreference(key,item.value)){next[key]=item.value;nextTokens[key]=record;if(item.immediate&&favoritePreferenceKey(key))immediateKeys.add(key);}}catch{}}
 pending=next;tokens=nextTokens;for(const [key,value]of Object.entries(pending)){if(value===null)delete values[key];else values[key]=value;}
}
function initializeGuestPreferences(){
 // Public tools also have signed-out visitors. Keep their local changes in a
 // separate namespace; never expose or migrate a previously signed-in account.
 userId='guest';version=0;cloudEnabled=false;values={};pending={};tokens={};
 try{const cached=JSON.parse(get(cacheKey(userId))||'null');for(const [k,v]of Object.entries(cached?.values||{}))if(validPreference(k,v)&&v!==null)values[k]=v;}catch{}
 readJournal();active=true;cache();status('local-only');installOpenStates();
 const changed=()=>{void reloadAfterAccountChange();};
 addEventListener('vfx-account-change',changed);
 addEventListener('storage',e=>{if(e.key==='vfx-account-change')changed();else if(e.key?.startsWith(journalPrefix())){readJournal();cache();}});
}
async function request(body,path='/api/account-preferences'){const r=await fetch(path,{method:body?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(10000)});const data=await r.json();if(!r.ok)throw Object.assign(Error(data.error||'设置同步失败'),{status:r.status});return data;}
function syncPending(){if(!active||!cloudEnabled)return;if(immediateKeys.size)void flush({immediateOnly:true});else if(Object.keys(pending).length)scheduler.schedule();}
function remember(key,value){if(!active||!validPreference(key,value))return;if((values[key]??null)===value)return;const immediate=immediateKeys.has(key)||favoritePreferenceChanged(key,values[key]??null,value);try{journal(key,value,immediate);}catch{status('unavailable');return;}if(value===null)delete values[key];else values[key]=value;cache();status(cloudEnabled?'pending':'local-only');syncPending();}
async function flush({immediateOnly=false}={}){
 if(!active||!cloudEnabled||sending)return sending;
 readJournal();if(!Object.keys(pending).length){scheduler.cancel();status('saved');return;}
 scheduler.cancel();
 const owner=userId;const batch=Object.fromEntries(Object.entries(pending).filter(([key])=>!immediateOnly||immediateKeys.has(key))),batchTokens={...tokens};
 if(!Object.keys(batch).length){syncPending();return;}
 let completed=false;
 sending=(async()=>{try{
  status('saving');let data;
  for(let attempt=0;attempt<3;attempt++){
   try{data=await request({userId:owner,version,changes:batch});break;}
   catch(e){if(e.status!==409||attempt===2)throw e;const remote=await request();if(remote.userId!==owner)throw Object.assign(Error('账号已变化'),{status:401});version=remote.version;values={...remote.values,...values};}
  }
  if(!active||owner!==userId)return;
  for(const k of Object.keys(batch))if(get(journalPrefix()+k)===batchTokens[k])raw.remove.call(storage,journalPrefix()+k);
  version=data.version;values={...data.values};readJournal();
  preferenceSync.updatedAt=data.updatedAt;cache();scheduler.succeeded();completed=true;status(Object.keys(pending).length?'pending':'saved');
 }catch(e){if(e.status===428){cloudEnabled=false;scheduler.cancel();status('local-only');}else if([401,403].includes(e.status)){active=false;scheduler.cancel();status('signed-out');}else{status(e.status===429?'pending':'error');scheduler.failed();}}
 finally{sending=null;if(completed&&active&&cloudEnabled&&Object.keys(pending).length&&preferenceSync.status==='pending')syncPending();}})();return sending;
}
export async function initializePreferences(){
 // QA and shared/embedded viewers must never adopt a user's test settings.
 const query=new URLSearchParams(location.search);if(query.has('qa')||query.has('share')){status('disabled');return;}
 if(!storage){status('unavailable');return;}
 // Fail closed for account preferences: an unavailable account must not read another user's legacy values.
 Storage.prototype.getItem=function(key){return this===storage&&preferenceAllowed(String(key))?(active?values[String(key)]??null:null):raw.get.call(this,key);};
 Storage.prototype.setItem=function(key,value){if(this===storage&&preferenceAllowed(String(key))){remember(String(key),String(value));return;}return raw.set.call(this,key,value);};
 Storage.prototype.removeItem=function(key){if(this===storage&&preferenceAllowed(String(key))){remember(String(key),null);return;}return raw.remove.call(this,key);};
 try{
  const remote=await request();userId=remote.userId;version=remote.version;cloudEnabled=remote.consent?.accepted!==false;values=remote.values;preferenceSync.updatedAt=remote.updatedAt;
  let cached;try{cached=JSON.parse(get(cacheKey(userId))||'null');}catch{}
  for(const [k,v]of Object.entries(cached?.pending||{}))if(validPreference(k,v)&&get(journalPrefix()+k)===null)journal(k,v);
  readJournal();
  // One-time migration belongs only to the first verified account on this browser.
  if(!get('vfx-preferences-migration-owner')){set('vfx-preferences-migration-owner',userId);if(!remote.version)for(const key of preferenceKeys){const v=get(key);if(v!==null&&validPreference(key,v)&&!(key in pending))journal(key,v);}}
  for(const [k,v]of Object.entries(pending)){if(v===null)delete values[k];else values[k]=v;}
  active=true;
  cache();status(!cloudEnabled?'local-only':Object.keys(pending).length?'pending':'saved');syncPending();
  // Revalidate only on an explicit account-change event, never on an idle timer or tab visibility.
  const verify=async()=>{active=false;scheduler.cancel();try{const data=await request(null,'/api/account');if(data.user?.id!==userId){await reloadAfterAccountChange();}else{active=true;syncPending();}}catch(e){if(e.status===428){cloudEnabled=false;scheduler.cancel();status('local-only');}else if([401,403].includes(e.status))status('signed-out');else status('unavailable');}};
  addEventListener('vfx-account-change',verify);addEventListener('storage',e=>{if(e.key==='vfx-account-change')void verify();else if(active&&e.key?.startsWith(journalPrefix())){readJournal();if(Object.keys(pending).length){status(cloudEnabled?'pending':'local-only');syncPending();}else{scheduler.cancel();if(!sending)status('saved');}}});addEventListener('online',()=>{syncPending();});
  const consentChanged=async()=>{try{const data=await request();if(data.userId!==userId)return;cloudEnabled=data.consent?.accepted===true;if(!cloudEnabled){scheduler.cancel();status('local-only');}else{readJournal();status(Object.keys(pending).length?'pending':'saved');syncPending();}}catch{cloudEnabled=false;scheduler.cancel();}};addEventListener('vfx-cloud-consent-change',consentChanged);addEventListener('storage',e=>{if(e.key==='vfx-cloud-consent-change')void consentChanged();});
  installOpenStates();
 }catch(e){if(e.status===401)initializeGuestPreferences();else status('unavailable');}
}
function installOpenStates(){
 const page=location.pathname.replace(/[^a-z0-9/_-]/gi,'_').slice(0,80)||'/',seen=new WeakSet();
 const digest=text=>{let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0).toString(16);};
 const key=el=>'ui-state:'+page+':'+(el.id||'details-'+digest((el.parentElement.closest('[id]')?.id||'')+':'+el.querySelector('summary')?.textContent));
 const scan=()=>{for(const el of document.querySelectorAll('details')){if(seen.has(el)||!preferenceAllowed(key(el)))continue;seen.add(el);const k=key(el),value=values[k];if(value==='true'||value==='false')el.open=value==='true';el.addEventListener('toggle',()=>remember(k,String(el.open)));}};
 const observer=new MutationObserver(scan);observer.observe(document.documentElement,{childList:true,subtree:true});scan();
}
export function restorePreferenceControls(){
 if(!active)return;const bound=new WeakSet(),restored=new Set(),page=location.pathname.replace(/[^a-z0-9/_-]/gi,'_').slice(0,80)||'/',key=name=>'ui-state:'+page+':'+name;
 const groups=[{name:'model-module',selector:'button[data-module]',value:b=>b.dataset.module,allowed:['modeling','deform','fracture','reducer','fluid-fire']},{name:'review-settings-tab',selector:'button[id^="settings-tab-"]',value:b=>b.id,allowed:['settings-tab-common','settings-tab-traits','settings-tab-advanced']},{name:'texture-library',selector:'#btn-collapse-lib,#btn-reopen-lib',value:b=>b.id,allowed:['btn-collapse-lib','btn-reopen-lib']}];
 const selects=['display-mode','wire-mode','camera-projection'];
 function scan(){
  for(const group of groups){const buttons=[...document.querySelectorAll(group.selector)];for(const b of buttons){if(bound.has(b))continue;bound.add(b);b.addEventListener('click',()=>{if(!b.disabled&&group.allowed.includes(group.value(b)))remember(key(group.name),group.value(b));});}
   if(!restored.has(group.name)&&buttons.length){restored.add(group.name);const saved=values[key(group.name)],target=buttons.find(b=>group.value(b)===saved);if(target&&!target.disabled&&group.allowed.includes(saved)&&!new URLSearchParams(location.search).has('tool'))target.click();}
  }
  for(const id of selects){const select=document.querySelector('select#'+id);if(!select||bound.has(select))continue;bound.add(select);const k=key(id),value=values[k];if(value!==undefined&&[...select.options].some(o=>o.value===value)){select.value=value;select.dispatchEvent(new Event('change',{bubbles:true}));}select.addEventListener('change',()=>remember(k,select.value));}
 }
 const observer=new MutationObserver(scan);observer.observe(document.documentElement,{childList:true,subtree:true});scan();
}
