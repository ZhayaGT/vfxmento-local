// Preview copies are disposable. Never write their pixels back to the source Blob/asset.
let policy={removeVisibleMark:false,userId:null},loading,revision=0;
const previews=new Map();
const protectedPreviews=new Map();let protectedController=new AbortController();
const request=async(path,init={})=>{const r=await fetch(path,{...init,credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'}});const d=await r.json();if(!r.ok)throw Error(d.error||'水印设置读取失败，请重试。');return d;};
export async function refreshAiWatermark(){
 const turn=++revision;
 protectedController.abort();protectedController=new AbortController();protectedPreviews.clear();
 try{const d=await request('/api/account/ai-watermark');if(turn!==revision)return;policy={removeVisibleMark:d.settings.removeVisibleMark===true,userId:d.userId};}
 catch{if(turn!==revision)return;policy={removeVisibleMark:false,userId:null};}
 for(const [img,state] of previews){if(!img.isConnected){if(state.url)URL.revokeObjectURL(state.url);previews.delete(img);}else void update(img);}
 window.dispatchEvent(new CustomEvent('ai-watermark-policy',{detail:{...policy}}));
}
export function aiWatermarkEnabled(){return !policy.removeVisibleMark;}
const bitmap=async blob=>createImageBitmap(blob);
let label;
async function labelImage(){return label||(label=fetch('/ai-generated-label.png').then(r=>{if(!r.ok)throw Error('AI 标识加载失败');return r.blob();}).then(bitmap).catch(e=>{label=null;throw e;}));}
async function previewBlob(blob){
 const image=await bitmap(blob),canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
 try{const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);const mark=await labelImage(),w=Math.max(1,Math.min(image.width,Math.round(image.width*.045),180)),h=Math.max(1,Math.min(image.height,Math.round(w*mark.height/mark.width))),pad=Math.max(0,Math.min(Math.round(Math.min(image.width,image.height)*.018),image.width-w,image.height-h));
 const sample=ctx.getImageData(pad,pad,w,h).data;let sum=0;for(let i=0;i<sample.length;i+=4)sum+=(sample[i]+sample[i+1]+sample[i+2])/3;ctx.filter=sum/(sample.length/4)>160?'invert(1)':'none';ctx.drawImage(mark,pad,pad,w,h);return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('图片预览失败')),'image/png'));
 }finally{image.close();canvas.width=canvas.height=1;}
}
async function update(img){
 const src=img.getAttribute('src');if(!src)return;
 if(img.dataset.aiImageId){
  if(!previews.has(img))previews.set(img,{raw:src,serial:0});
  const state=previews.get(img),serial=++state.serial,stamp=img.dataset.aiImageId,turn=revision;
  try{
   let pending=protectedPreviews.get(stamp);
   if(!pending){pending=request('/api/account/ai-image?id='+encodeURIComponent(stamp),{signal:protectedController.signal});protectedPreviews.set(stamp,pending);if(protectedPreviews.size>16)protectedPreviews.delete(protectedPreviews.keys().next().value);pending.catch(()=>{if(protectedPreviews.get(stamp)===pending)protectedPreviews.delete(stamp);});}
   const d=await pending;
   if(turn===revision&&serial===state.serial&&img.isConnected&&img.dataset.aiImageId===stamp&&img.src!==d.image){img.dataset.aiProtectedSrc=d.image;img.src=d.image;}
  }catch{}return;
 }
 let state=previews.get(img);if(!state){state={raw:src,serial:0};previews.set(img,state);}else if(src!==state.url&&src!==state.raw){state.raw=src;state.serial++;}
 const serial=++state.serial,raw=state.raw;
 if(img.dataset.aiGenerated!=='true'||policy.removeVisibleMark){if(img.getAttribute('src')!==raw)img.src=raw;if(state.url){URL.revokeObjectURL(state.url);state.url=null;}return;}
 try{const source=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=raw;}),painted=await previewBlob(source);if(serial!==state.serial||!img.isConnected||policy.removeVisibleMark)return;const old=state.url;state.url=await dataURL(painted);img.src=state.url;if(old)URL.revokeObjectURL(old);}
 catch{/* An unavailable source keeps the browser's existing image/error presentation. */}
}
export function aiPreview(img,enabled=true,id=''){if(id)img.dataset.aiImageId=id;else delete img.dataset.aiImageId;img.dataset.aiGenerated=String(enabled);if(img.isConnected)void update(img);return img;}
const dataURL=blob=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('图片读取失败'));r.readAsDataURL(blob);});
export async function aiDownloadBlob(blob,id=''){
 if(id){const result=await request('/api/account/ai-image?id='+encodeURIComponent(id));return new Blob([Uint8Array.from(atob(result.image.split(',')[1]),c=>c.charCodeAt(0))],{type:/^data:(image\/(?:png|gif));/.exec(result.image)?.[1]||'image/png'});}
 const d=await request('/api/account/ai-watermark');
 if(!d.userId)throw Error('请先登录账号。');
 const result=await request('/api/account/ai-watermark-render',{method:'POST',body:JSON.stringify({userId:d.userId,image:await dataURL(blob)})});
 const encoded=result.image.split(',')[1];return new Blob([Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))],{type:/^data:(image\/(?:png|gif));/.exec(result.image)?.[1]||'image/png'});
}
if(typeof document!=='undefined'){
 const scan=root=>{if(root instanceof HTMLImageElement&&root.dataset.aiGenerated==='true')void update(root);root.querySelectorAll?.('img[data-ai-generated="true"]').forEach(img=>void update(img));};
 new MutationObserver(records=>{for(const r of records){if(r.type==='attributes'){const img=r.target,state=previews.get(img);if(img instanceof HTMLImageElement&&img.src!==img.dataset.aiProtectedSrc&&(r.attributeName==='data-ai-generated'||img.getAttribute('src')!==state?.url)){if(img.dataset.aiGenerated==='true'||state)void update(img);}}else{r.addedNodes.forEach(scan);}}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['src','data-ai-generated']});
 scan(document);void refreshAiWatermark();window.addEventListener('ai-watermark-change',()=>void refreshAiWatermark());window.addEventListener('vfx-account-change',()=>void refreshAiWatermark());window.addEventListener('storage',e=>{if(['vfx-ai-watermark-change','vfx-account-change'].includes(e.key))void refreshAiWatermark();});window.addEventListener('focus',()=>void refreshAiWatermark());
}
