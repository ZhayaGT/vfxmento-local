import {MAX_MODEL_LAYERS} from './model-cloud-policy.js';
// Recognize only an unqualified confirmation of the active ready plan. A changed
// requirement, extra attachment, or fresh conversation must be planned again.
export function isPlanConfirmation(question){return /^(?:确认|确定|同意|确认制作|开始制作|确认开始制作|确认方案开始制作|按此方案制作|按这个方案制作|确认按此方案制作|确认按这个方案制作|按已确认方案制作|就按这个做)$/.test(String(question||'').trim().replace(/[\s，,。.!！、：:]/g,''));}
export function confirmsReadyPlan(input,parent){return input.mode==='make'&&parent?.input?.mode==='make'&&parent.input.modelId===input.modelId&&parent.decision==='ready'&&isPlanConfirmation(input.question)&&!input.images?.length&&!input.context&&!input.project;}

// A small, data-only edit language. No paths, scripts, deletion or asset writes.
const reject=message=>{throw Error(message);};
const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
const scalar=v=>typeof v==='boolean'||typeof v==='string'&&v.length<=128||typeof v==='number'&&Number.isFinite(v);
const clone=v=>structuredClone(v);
const idOf=(module,l)=>module==='texture'?l.i:l.id;
export async function projectVersion(doc){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(doc)))),n=>n.toString(16).padStart(2,'0')).join('');}
export function describeProject(module,doc,baseVersion,selectedIds){
 const layers=module==='texture'?doc.L:doc.layers;
 const locked=l=>{const seen=new Set();while(l){if(l.locked||seen.has(idOf(module,l)))return true;seen.add(idOf(module,l));l=module==='model'&&l.parentId?layers.find(p=>p.id===l.parentId):null;}return false;};
 selectedIds??=module==='texture'?[layers[doc.a]?.i].filter(Boolean):[doc.activeId].filter(Boolean);
 return {version:1,baseVersion,selectedIds:[...selectedIds],layers:layers.filter(l=>selectedIds.includes(idOf(module,l))).map(l=>({id:idOf(module,l),name:module==='texture'?l.n:l.name,type:module==='texture'?l.t:l.kind==='mesh'?'imported-mesh':l.generatorId,locked:locked(l)||l.kind==='group',kind:l.kind||'texture',params:Object.fromEntries(Object.entries(module==='texture'?Object.fromEntries((l.K||[]).map((k,i)=>[k,l.P?.[i]])):l.params||{}).filter(([k,v])=>!['__proto__','constructor','prototype'].includes(k)&&scalar(v))),values:module==='texture'?{color:l.co,opacity:l.o,visible:!!l.v,scaleX:l.sx,scaleY:l.sy,offsetX:l.ox,offsetY:l.oy,rotation:l.ro}:{color:l.material?.color,opacity:l.material?.opacity,visible:l.visible!==false,...l.transform}}))};
}
export function validateContext(context){
 if(!object(context)||context.version!==1||!/^[a-f0-9]{64}$/.test(context.baseVersion||'')||!Array.isArray(context.selectedIds)||context.selectedIds.length>8||!Array.isArray(context.layers)||context.layers.length>8)reject('当前工程信息无效，请重新选择图层。');
 const ids=new Set();for(const layer of context.layers){if(!object(layer)||typeof layer.id!=='string'||!layer.id||layer.id.length>128||ids.has(layer.id)||!context.selectedIds.includes(layer.id)||typeof layer.type!=='string'||!object(layer.params)||Object.keys(layer.params).length>100||Object.values(layer.params).some(v=>!scalar(v)))reject('图层信息无效，请重新选择。');ids.add(layer.id);}
 if(new Set(context.selectedIds).size!==context.selectedIds.length||context.selectedIds.some(id=>!ids.has(id)))reject('选中的图层已变化，请重新选择。');
 return context;
}
const ranges={opacity:[0,1],x:[-360,360],y:[-360,360],z:[-360,360],rotationX:[-360,360],rotationY:[-360,360],rotationZ:[-360,360],scale:[.05,10],scaleX:[.05,10],scaleY:[.05,10],offsetX:[-2,2],offsetY:[-2,2],rotation:[-360,360]};
export function validateOperations(module,context,plan){
 validateContext(context);
 if(!object(plan)||Object.keys(plan).some(k=>!['baseVersion','steps'].includes(k))||plan.baseVersion!==context.baseVersion||!Array.isArray(plan.steps)||!plan.steps.length||plan.steps.length>12)reject('操作方案与工程不匹配或超出范围。');
 for(const step of plan.steps){
  if(!object(step)||Object.keys(step).some(k=>!['action','targetId','changes','name'].includes(k))||!['update','duplicate'].includes(step.action))reject('当前不能执行此操作。');
  const layer=context.layers.find(l=>l.id===step.targetId);if(!layer||layer.locked||!context.selectedIds.includes(step.targetId))reject('只能操作明确选中的未锁定图层。');
  if(step.action==='duplicate'){
   if(step.changes!==undefined||typeof step.name!=='string'||!step.name.trim()||step.name.length>48||layer.kind==='group')reject('复制图层需要有效的新名称。');
   continue;
  }
  if(step.name!==undefined||!object(step.changes)||!Object.keys(step.changes).length)reject('修改内容为空。');
  for(const [key,value]of Object.entries(step.changes)){
   if(key==='params'){
    if(!object(value)||!Object.keys(value).length||Object.keys(value).length>30)reject('参数修改无效。');
    for(const [p,v]of Object.entries(value))if(['__proto__','constructor','prototype'].includes(p)||!Object.hasOwn(layer.params,p)||!scalar(v)||typeof v!==typeof layer.params[p]||typeof v==='number'&&Math.abs(v)>100000)reject('参数不存在或类型不匹配。');
   }else if(key==='name'){if(typeof value!=='string'||!value.trim()||value.length>48)reject('图层名称无效。');}
   else if(key==='visible'){if(typeof value!=='boolean')reject('显隐值无效。');}
   else if(key==='color'){if(!/^#[a-f\d]{6}$/i.test(value))reject('颜色无效。');}
   else{
    const allowed=module==='texture'?['opacity','scaleX','scaleY','offsetX','offsetY','rotation']:['opacity','x','y','z','rotationX','rotationY','rotationZ','scale'];
    const range=ranges[key];if(!allowed.includes(key)||typeof value!=='number'||!Number.isFinite(value)||value<range[0]||value>range[1])reject('修改字段或数值超出范围。');
   }
  }
 }
 return clone(plan);
}
export function applyOperations(module,before,plan,context){
 validateOperations(module,context,plan);
 const next=clone(before),layers=module==='texture'?next.L:next.layers;
 if(layers.length+plan.steps.filter(s=>s.action==='duplicate').length>(module==='texture'?512:MAX_MODEL_LAYERS))reject('图层数量超出范围。');
 for(const step of plan.steps){
  const index=layers.findIndex(l=>idOf(module,l)===step.targetId),l=layers[index];if(!l||l.locked||l.kind==='group')reject('目标图层不可修改。');
  if(step.action==='duplicate'){const copy=clone(l);if(module==='texture'){copy.i=crypto.randomUUID();copy.n=step.name;}else{copy.id=crypto.randomUUID();copy.name=step.name;}layers.splice(index+1,0,copy);continue;}
  for(const [key,value]of Object.entries(step.changes)){
   if(key==='params'){for(const [k,v]of Object.entries(value)){if(module==='texture'){const i=l.K.indexOf(k);if(i<0)reject('原图层参数已变化。');l.P[i]=v;}else l.params[k]=v;}}
   else if(module==='texture'){
    const fields={name:'n',visible:'v',color:'co',opacity:'o',scaleX:'sx',scaleY:'sy',offsetX:'ox',offsetY:'oy',rotation:'ro'};l[fields[key]]=key==='visible'?Number(value):value;if(key==='color')l.rm=1;
   }else if(['name','visible'].includes(key))l[key]=value;
   else if(['color','opacity'].includes(key)){
    l.material??={};l.material[key]=value;
    if(l.material.surface){if(key==='color')l.material.surface.color=value.slice(1).match(/../g).map(h=>parseInt(h,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);else{l.material.surface.opacity=value;l.material.surface.transparent=value<1;}}
   }else{l.transform??={};l.transform[key]=value;}
  }
 }
 if(module==='texture'){const active=before.L[before.a]?.i;next.a=Math.max(0,layers.findIndex(l=>l.i===active));}
 return next;
}
