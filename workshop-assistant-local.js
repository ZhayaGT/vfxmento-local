import {describeProject,projectVersion,applyOperations} from './workshop-assistant-operations.js';
let database;
async function open(){
 if(!database)database=new Promise((resolve,reject)=>{const r=indexedDB.open('vfx-assistant-recovery',1);r.onupgradeneeded=()=>r.result.createObjectStore('snapshots');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(Error('无法保存工程恢复副本，请检查浏览器存储空间。'));r.onblocked=()=>reject(Error('恢复存储被占用，请关闭旧页面再试。'));}).catch(e=>{database=null;throw e;});return database;
}
export const recoveryStore={async get(key){const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction('snapshots'),r=tx.objectStore('snapshots').get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});},async put(key,value){const db=await open();return new Promise((resolve,reject)=>{const tx=db.transaction('snapshots','readwrite');tx.objectStore('snapshots').put(value,key);tx.oncomplete=()=>resolve();tx.onabort=tx.onerror=()=>reject(Error('恢复副本未能保存，原工程未修改。请检查本机存储空间。'));});}};
export function createOperationSession(adapter,getScope,store=recoveryStore){
 let applying=false;
 async function key(suffix){const scope=await getScope();if(!/^[a-f0-9]{64}$/.test(scope||''))throw Error('请登录后再使用代操作。');return scope+':'+adapter.module+':'+suffix;}
 async function capture(){
  if(!adapter.snapshot||!adapter.applyOperation)throw Error('当前工坊尚未接入代操作。');
  const {document,selectedIds}=await adapter.snapshot(),baseVersion=await projectVersion(document);
  if(/"(?:blob:|texforge-asset:)/.test(JSON.stringify(document)))throw Error('工程仍有未打包的本机素材，请先重新导入素材并保存完整工程。');
  const context=describeProject(adapter.module,document,baseVersion,selectedIds);
  if(context.selectedIds.length>8)throw Error('一次最多选择 8 个图层。');
  await store.put(await key('base:'+baseVersion),{before:document,context});return context;
 }
 async function prepare(item){
  const taskKey=await key('task:'+item.id),saved=await store.get(taskKey);
  if(saved){
   if(JSON.stringify(saved.plan)!==JSON.stringify(item.operations))throw Error('历史操作方案不一致。');
   if(await projectVersion(saved.before)!==item.operations.baseVersion||await projectVersion(saved.after)!==saved.afterVersion)throw Error('恢复副本或修改结果校验失败，原工程未修改。');
   return saved;
  }
  const base=await store.get(await key('base:'+item.operations.baseVersion));if(!base)throw Error('此设备缺少原工程恢复副本，不能应用历史操作；请在原设备恢复，或重新发起。');
  if(await projectVersion(base.before)!==item.operations.baseVersion)throw Error('恢复副本校验失败，原工程未修改。');
  const after=applyOperations(adapter.module,base.before,item.operations,base.context),afterVersion=await projectVersion(after);
  if(afterVersion===item.operations.baseVersion)throw Error('方案没有产生实际修改。');
  const record={...base,after,afterVersion,plan:item.operations,applied:false};await store.put(taskKey,record);return record;
 }
 async function apply(item){
  if(applying)throw Error('已有操作正在应用。');applying=true;
  try{
   const record=await prepare(item);if(record.applied)throw Error('此操作已经应用，请使用工坊撤销或提交新的需求。');
   const current=await adapter.snapshot();if(await projectVersion(current.document)!==record.context.baseVersion)throw Error('当前工程已改变，旧方案不会覆盖新修改。请重新发起代操作。');
   // Persist recovery and a conservative claim BEFORE touching editor state.
   const taskKey=await key('task:'+item.id);await store.put(taskKey,{...record,applied:true});
   try{await adapter.applyOperation(structuredClone(record.after),JSON.stringify(current.document));}
   catch(e){throw Error('未确认应用完成，恢复副本已保留。请先检查画布或撤销，再重新发起：'+e.message);}
   return record;
  }finally{applying=false;}
 }
 return {capture,prepare,apply};
}
