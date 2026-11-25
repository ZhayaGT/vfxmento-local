// Short-lived, same-origin handoff. Never uploads images or stores credentials.
const TTL=15*60*1000,MAX_BYTES=24*1024*1024;
async function database(){return new Promise((resolve,reject)=>{
  const req=indexedDB.open('vfx-panorama-transfer',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('images',{keyPath:'id'});
  req.onsuccess=()=>resolve(req.result);
  req.onerror=req.onblocked=()=>reject(Error('无法暂存全景图，请下载 PNG 后在贴图工坊导入。'));
});}
function transaction(db,mode,operation){return new Promise((resolve,reject)=>{
  const tx=db.transaction('images',mode),request=operation(tx.objectStore('images'));
  tx.oncomplete=()=>resolve(request?.result);
  tx.onerror=tx.onabort=()=>reject(Error('全景图本机传递失败，请下载 PNG 后手动导入。'));
});}
export async function savePanoramaTransfer(owner,blob){
  if(typeof owner!=='string'||!owner||!(blob instanceof Blob)||!['image/png','image/jpeg','image/webp'].includes(blob.type)||!blob.size||blob.size>MAX_BYTES)throw Error('全景图或账号信息无效，请下载 PNG 后手动导入。');
  const db=await database();
  try{
    const records=await transaction(db,'readonly',s=>s.getAll());
    // Discard expired handoffs, not original studio/canvas images.
    await transaction(db,'readwrite',s=>{for(const row of records)if(Date.now()-row.created>TTL)s.delete(row.id);});
    const live=records.filter(row=>Date.now()-row.created<=TTL);
    if(live.length>=8||live.reduce((n,row)=>n+row.blob.size,blob.size)>64*1024*1024)throw Error('待导入全景图较多，请先完成导入，或下载 PNG 后手动导入。');
    const id=crypto.randomUUID();await transaction(db,'readwrite',s=>s.put({id,owner,blob,created:Date.now()}));return id;
  }finally{db.close();}
}
export async function readPanoramaTransfer(owner,id){
  if(typeof owner!=='string'||!owner||!/^[-a-f0-9]{36}$/i.test(id||''))throw Error('全景图导入链接无效。');
  const db=await database();
  try{
    const row=await transaction(db,'readonly',s=>s.get(id));
    if(!row||row.owner!==owner||Date.now()-row.created>TTL)throw Error('全景图暂存已失效或属于其他账号，请用生成时的账号重新打开，或手动导入 PNG。');
    return row.blob;
  }finally{db.close();}
}
export async function removePanoramaTransfer(owner,id){
  const db=await database();
  try{await new Promise((resolve,reject)=>{
    const tx=db.transaction('images','readwrite'),store=tx.objectStore('images'),request=store.get(id);
    request.onsuccess=()=>{if(request.result?.owner===owner)store.delete(id);};
    tx.oncomplete=resolve;tx.onerror=tx.onabort=reject;
  });}finally{db.close();}
}
