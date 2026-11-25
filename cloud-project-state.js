// A page starts with an independent draft. Cloud bindings require a successful
// open/save, including an explicitly configured startup open after validation.
export function projectName(value,fallback='未命名工程'){
 const name=String(value||'').trim().replace(/(?:\.(?:modelworkshop|motion))?\.(?:json|zip)$/i,'').replace(/[\u0000-\u001f\u007f]/g,'').trim();
 return name.slice(0,120)||fallback;
}
export function projectDownloadName(name,extension,fallback='VFX_Model'){
 const base=projectName(name,fallback).replace(/[<>:"/\\|?*]/g,'_').replace(/[. ]+$/g,'').trim()||fallback;
 const safe=/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(base)?'_'+base:base;
 return safe+'.'+String(extension).replace(/^\./,'');
}
export function createProjectState(defaultName='未命名工程'){
 let current={id:null,version:0,name:projectName(defaultName),thumbnail:null,thumbnailMode:'auto',dirty:false,savedAt:null};
 return {
  get current(){return {...current};},
  reset(name=defaultName){current={id:null,version:0,name:projectName(name),thumbnail:null,thumbnailMode:'auto',dirty:false,savedAt:null};return this.current;},
  rename(name){const next=projectName(name);if(next!==current.name){current.name=next;current.dirty=true;}return this.current;},
  change(){current.dirty=true;return this.current;},
  thumbnail(value,mode='manual'){current.thumbnail=value;current.thumbnailMode=mode;current.dirty=true;return this.current;},
  bind(item){current={...current,id:item.id.replace(/^file:/,''),version:item.version||0,name:projectName(item.name),thumbnail:item.thumbnail||null,thumbnailMode:item.thumbnailMode||'auto',savedAt:item.savedAt||null,dirty:false};return this.current;},
  saved(item,{keepDirty=false}={}){const previous=current;this.bind(item);if(keepDirty)current={...current,name:previous.name,thumbnail:previous.thumbnail,thumbnailMode:previous.thumbnailMode,dirty:true};return this.current;}
 };
}
// Keep one startup choice per account and editor; this stores no project content.
export function createCloudStartupState({storage,owner,module}){
 const key='vfx-cloud-startup:'+owner+':'+module;
 function normalize(value){
  if(!value||value.owner!==owner||value.module!==module||typeof value.id!=='string'||!value.id||value.id.length>160||/[\s/\\?#\u0000-\u001f]/.test(value.id)||typeof value.previous!=='boolean')return null;
  return {id:value.id,previous:value.previous,name:projectName(value.name)};
 }
 const current=()=>{try{return normalize(JSON.parse(storage.getItem(key)||'null'));}catch{return null;}};
 return{key,get current(){return current();},matches(item){const saved=current();return !!saved&&saved.id===item.id&&saved.previous===!!item.previous;},
  set(item){try{if(!item){storage.removeItem(key);return true;}const value=normalize({...item,owner,module,previous:!!item.previous});if(!value)return false;storage.setItem(key,JSON.stringify({...value,owner,module}));return true;}catch{return false;}}
 };
}
export async function captureProjectThumbnail(source){
 if(typeof source==='function')source=await source();
 if(!source?.width||!source?.height)return null;
 const canvas=document.createElement('canvas'),scale=Math.min(1,384/source.width,240/source.height);
 canvas.width=Math.max(1,Math.round(source.width*scale));canvas.height=Math.max(1,Math.round(source.height*scale));
 const context=canvas.getContext('2d');context.fillStyle='#101821';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(source,0,0,canvas.width,canvas.height);
 return canvas.toDataURL('image/jpeg',0.78);
}
