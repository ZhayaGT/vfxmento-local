import {createPreferenceScheduler} from './account-preference-scheduler.js';
import {preferenceSync} from './account-preferences.js';
import {createProjectState,createCloudStartupState,projectName,captureProjectThumbnail} from './cloud-project-state.js';
export const cloudModuleNames={images:'图片',modeling:'特效建模',textures:'贴图工坊',design:'特效设计',canvas:'无限画布',motion:'动作设计',qa:'问答与材质许愿','image-studio':'AI 生图',effects:'特效许愿'};
export const cloudModulePages={modeling:'/model-workshop/',textures:'/贴图工坊/',design:'/design-workbench.html',canvas:'/image-canvas.html',motion:'/motion-design.html'};
export const cloudSpaceCategories=[['textures','贴图工坊'],['modeling','特效建模'],['ai-models','AI 建模'],['images','图片'],['design','特效设计'],['effects','特效许愿'],['motion','动作设计'],['qa','问答与材质许愿'],['image-studio','AI 生图'],['reports','反馈文档'],['settings','账号设置'],['other','其他文件']];
export function visibleCloudSpaceItems(items){return items.filter(item=>item.module!=='canvas');}
export function defaultCloudCategory(items,{requested,remembered}={}){
 const valid=value=>cloudSpaceCategories.some(([id])=>id===value)||value==='temporary';
 if(valid(requested)||requested==='all')return requested;
 if(valid(remembered))return remembered;
 return cloudSpaceCategories.find(([id])=>items.some(item=>cloudFileCategory(item)===id))?.[0]||'images';
}
export function cloudFileCategory(item){
 if(item.kind==='settings')return 'settings';if(item.kind==='report')return 'reports';if(item.kind==='model')return 'ai-models';
 if(Object.hasOwn(cloudModuleNames,item.module))return item.module;
 return item.kind==='image'?'images':'other';
}
export function mergeCloudArchiveItems(current,legacy){
 const originals=new Set(legacy.map(item=>item.module+':'+item.originalId)),saved=new Set(current.filter(item=>item.state==='saved').map(item=>item.module+':'+item.id.replace(/^file:/,'')));
 return [...current.filter(item=>item.state!=='saving'||!originals.has(item.module+':'+item.id.replace(/^file:/,''))),...legacy.filter(item=>!saved.has(item.module+':'+item.originalId))];
}
export function moduleCloudArchiveItems({consented,current=[],legacy=[]}){
 if(!consented)return legacy;
 return current.filter(item=>item?.kind==='project'&&item.state==='saved').map(item=>({...item,previous:false}));
}
export async function cloudRequest(path='/api/account-cloud-space',options={}){const response=await fetch(path,{credentials:'same-origin',cache:'no-store',...options});const data=await response.json();if(!response.ok)throw Object.assign(Error(data.error||'云存储暂不可用'),{status:response.status,code:data.code});return data;}
export async function uploadCloudBlob(blob,{userId,id,module,name,format,version=0,valid=()=>true,onProgress=()=>{},signal}){
 const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer()))].map(x=>x.toString(16).padStart(2,'0')).join('');
 id ||= module==='images'?hash.slice(0,32):crypto.randomUUID().replaceAll('-','');
 const params=new URLSearchParams({userId,id,module,name,format,bytes:String(blob.size),hash,version:String(version),uploadToken:crypto.randomUUID().replaceAll('-','')});let item;
 onProgress({loaded:0,total:blob.size});
 for(let offset=0,index=0;offset<blob.size;offset+=4194304,index++){if(!valid()||signal?.aborted)throw Error('上传已取消。');params.set('index',String(index));({item}=await cloudRequest('/api/account-cloud-space?'+params,{method:'PUT',headers:{'Content-Type':'application/octet-stream'},body:blob.slice(offset,offset+4194304),signal}));onProgress({loaded:Math.min(offset+4194304,blob.size),total:blob.size});}
 if(item?.state!=='saved')throw Error('文件尚未保存完成，请重试。');return {item};
}
export async function uploadCloudImage(file,userId){if(!['image/png','image/jpeg','image/webp'].includes(file.type)||!file.size||file.size>24*1024*1024)throw Error('请选择小于 24 MB 的 PNG、JPEG、WebP 图片。');return uploadCloudBlob(file,{userId,module:'images',name:file.name||'图片',format:file.type.slice(6)});}
export function cloudImageNotice(result){return result?.cloudImage?.status==='saved'?'已保存到个人云空间。':result?.cloudImage?.message||'';}
// Legacy catalogs remain the consent-off source; enabled accounts use account-space projects.
const archiveEndpoints={textures:'/api/texture-presets',modeling:'/api/model-presets',design:'/api/design-projects',motion:'/api/design-projects'};
async function previousArchives(module){
 const endpoint=archiveEndpoints[module];if(!endpoint)return [];
 const items=[];let cursor='';const seen=new Set();
 do{const data=await cloudRequest(endpoint+(cursor?'?cursor='+encodeURIComponent(cursor):''));items.push(...(data.items||data.projects||[]));cursor=data.cursor||'';if(cursor&&seen.has(cursor))throw Error('存档列表读取未完成，请刷新。');seen.add(cursor);}while(cursor);
 return items.filter(item=>!['design','motion'].includes(module)||Boolean(item.workbench)===(module==='design')).map(item=>({...item,name:item.name||item.title,savedAt:item.updated||item.created,previous:true,endpoint}));
}
export async function installCloudProjects({module,getFile,onLoad,onLoadPrevious,onPreview,getThumbnail=()=>[...document.querySelectorAll('main canvas,main img,.workspace canvas,.workspace img')].filter(node=>!node.closest('dialog')&&node.getBoundingClientRect().width>120&&node.getBoundingClientRect().height>80).sort((a,b)=>b.width*b.height-a.width*a.height)[0],onNew,onProjectChange=()=>{},anchor,statusAnchor,onStatus=()=>{},legacyButton,onLocalArchives,canAutoLoad=()=>true}){
 const query=new URLSearchParams(location.search);
 if(query.has('qa')||(query.has('share')&&module!=='modeling')||window!==window.top)return null;
 let identity;try{identity=await cloudRequest('/api/account-services');if(!identity.storage?.enabled)return null;}catch{return null;}
 const editorSaveControls=module==='textures'||module==='modeling';
 const owner=identity.userId,pendingKey='vfx-cloud-project-pending:'+owner+':'+module;
 const startup=module==='modeling'?createCloudStartupState({storage:localStorage,owner,module}):null;
 const saveModeKey=(module==='modeling'?'vfx-model-cloud-save-mode:':'vfx-texture-cloud-save-mode:')+owner;
 let cloudSaveMode=editorSaveControls?'manual':'auto';
 if(editorSaveControls)try{if(localStorage.getItem(saveModeKey)==='auto')cloudSaveMode='auto';}catch{}
 let documentChange=0,savedChange=0;
 const project=createProjectState('未命名'+(cloudModuleNames[module]||'')+'工程');
 let busy=false,loading=false,autoSaving=false,dirty=false,alive=true,epoch=0,listEpoch=0,changes=0,conflict=false,consented=identity.storage.consent?.accepted===true;
 const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;};
 const button=legacyButton||el('button'),oldLabel=button.textContent,dialog=el('dialog',undefined,'cloud-project-dialog');
 button.type='button';button.textContent='云端存档';button.dataset.cloudProject=module;button.classList.add('cloud-project-entry');button.title='查看和保存当前账号的云端存档';
 if(!legacyButton)anchor?.before(button);
 const heading=el('h3',cloudModuleNames[module]+' · 云端存档'),close=el('button','关闭'),header=el('header'),toolbar=el('div',undefined,'cloud-project-toolbar'),name=el('input'),save=el('button','保存当前工程'),copy=el('button','另存一份'),refreshButton=el('button','刷新'),manage=el('a','管理空间'),list=el('div',undefined,'cloud-project-list'),status=el('p'),notice=el('p',undefined,'cloud-project-notice');
 const saveMode=el('button','开启云端自动保存','cloud-project-autosave-toggle');
 const autoSaveBadge=el('button','云端自动保存已开启','cloud-project-autosave-badge');
 saveMode.type=autoSaveBadge.type='button';
 autoSaveBadge.hidden=true;
 const indicator=button,currentName=el('strong'),currentStatus=el('span',undefined,'cloud-current-status'),currentInfo=el('p',undefined,'cloud-current-info');indicator.classList.add('cloud-current-project');indicator.dataset.currentProject=module;indicator.replaceChildren(currentName);if(statusAnchor)statusAnchor.before(currentStatus);else indicator.after(currentStatus);currentStatus.setAttribute('role','status');currentStatus.setAttribute('aria-live','polite');currentInfo.setAttribute('aria-live','polite');
 if(editorSaveControls)currentStatus.before(autoSaveBadge);
 const createButton=onNew?el('button','新建工程'):null;if(createButton){createButton.type='button';createButton.className='cloud-project-entry';indicator.before(createButton);}
 function reflect(){const p=project.current;currentName.textContent=module==='modeling'?'云端存档':module==='textures'?'云端存档':p.name;currentStatus.textContent=busy&&!autoSaving?(loading?'正在打开…':'正在保存…'):conflict?'云端版本冲突':p.id?(dirty?(cloudSaveMode==='manual'?'有修改待手动保存':editorSaveControls&&documentChange<=savedChange?'封面待保存':'有修改待保存'):'已保存到云端'):'尚未保存到云端';indicator.title='打开云端存档 · 当前工程：'+p.name+' · '+currentStatus.textContent;currentStatus.title=currentStatus.textContent;currentInfo.textContent='当前工程：'+p.name+' · '+currentStatus.textContent;indicator.dataset.state=busy&&!autoSaving?'saving':conflict?'error':dirty?'dirty':p.id?'saved':'new';currentStatus.dataset.state=indicator.dataset.state;if(document.activeElement!==name)name.value=p.name;onProjectChange({...p,dirty,busy,conflict});}
 name.placeholder='存档名称';name.maxLength=160;name.setAttribute('aria-label','存档名称');heading.id='cloud-project-title-'+module;dialog.setAttribute('aria-labelledby',heading.id);status.setAttribute('role','status');
 manage.href='/?view=account&section=storage&storageModule='+encodeURIComponent(module);manage.target='_blank';manage.rel='noopener';
 const consentHint=el('div',undefined,'cloud-project-consent-hint');
 const consentDetail=el('p','开通后可以保存工程、另存一份和同步使用习惯。');
 const consentLink=el('a','前往开通云存储','cloud-project-consent-link');
 consentDetail.id='cloud-project-consent-detail-'+module;
 consentLink.href=manage.href;consentLink.target=manage.target;consentLink.rel=manage.rel;
 const consentCopy=el('div');
 consentCopy.append(el('strong','云存储尚未启用'),consentDetail);
 consentHint.append(consentCopy,consentLink);
 for(const b of [close,save,copy,refreshButton])b.type='button';close.textContent='×';close.className='cloud-project-close';close.setAttribute('aria-label','关闭');close.title='关闭';header.append(heading,close);toolbar.append(name,save,copy,refreshButton,manage);
 const headerActions=el('div',undefined,'cloud-project-header-actions'),saveHabits=el('button','保存本地使用习惯');saveHabits.type='button';saveHabits.dataset.savePreferences='';saveHabits.title='立即将当前账号的界面布局、参数分组顺序等使用习惯保存到云端账号设置';if(editorSaveControls)headerActions.append(saveMode);headerActions.append(saveHabits);close.before(headerActions);
 if(onLocalArchives){const local=el('button','本机草稿与备份');local.type='button';local.onclick=()=>{dialog.close();onLocalArchives();};headerActions.append(local);}
 const densityLabel=el('label','每行数量', 'cloud-project-density'),density=el('input'),densityValue=el('output'),densityKey='ui-state:cloud-projects:'+module+'-columns';density.type='range';density.min='2';density.max='10';density.step='1';density.setAttribute('aria-label','每行文件数量');density.title='每行 2–10 个文件，数量越少单个文件越大；窄屏会自动减少列数';densityLabel.append(density,densityValue);toolbar.append(densityLabel);
 const defaultColumns=module==='modeling'?4:3;
 const normalizeColumns=value=>Number.isInteger(Number(value))&&Number(value)>=1&&Number(value)<=10?Math.max(2,Number(value)):defaultColumns;let columns=defaultColumns;try{columns=normalizeColumns(localStorage.getItem(densityKey));}catch{}density.value=String(columns);densityValue.textContent=columns+' 个';density.setAttribute('aria-valuetext',columns+' 个文件');
 function fitColumns(){const width=list.getBoundingClientRect().width;if(width<=0)return;const fitted=Math.min(columns,Math.max(1,Math.floor((width+16)/128)));list.style.setProperty('--cloud-project-columns',String(fitted));list.dataset.columns=String(fitted);}
 density.oninput=()=>{columns=normalizeColumns(density.value);densityValue.textContent=columns+' 个';density.setAttribute('aria-valuetext',columns+' 个文件');try{localStorage.setItem(densityKey,String(columns));}catch{}fitColumns();};const resizeObserver=new ResizeObserver(fitColumns);resizeObserver.observe(list);
 const thumbnailBox=el('div',undefined,'cloud-file-cover-controls'),capture=el('button','截取当前视角'),autoThumbnail=el('button','自动更新封面');
 const coverModeLabel=el('label','封面更新','cloud-project-mode'),coverMode=el('select');
 for(const [value,label] of [['manual','手动截取'],['auto','自动更新']]){const option=el('option',label);option.value=value;coverMode.append(option);}
 coverMode.setAttribute('aria-label','封面更新');
 coverMode.title='手动截取使用选定的画面；自动更新在工程保存时截图';
 coverModeLabel.append(coverMode);
 capture.type=autoThumbnail.type='button';
 thumbnailBox.append(capture,editorSaveControls?coverModeLabel:autoThumbnail);
 thumbnailBox.hidden=!getThumbnail;
 const preview=el('img',undefined,'cloud-project-preview');preview.hidden=true;dialog.append(header,currentInfo,consentHint,notice,toolbar,status,preview,list);document.body.append(dialog);
 if(!document.querySelector('link[data-cloud-project-style]')){const css=el('link');css.rel='stylesheet';css.href='/account-cloud-space.css';css.dataset.cloudProjectStyle='';document.head.append(css);}
 const report=message=>{status.textContent=message;onStatus(message);};
 const canAutoSave=()=>alive&&cloudSaveMode==='auto'&&dirty&&!busy&&consented&&project.current.id&&!conflict&&(!editorSaveControls||documentChange>savedChange);
 const scheduler=createPreferenceScheduler(()=>{if(canAutoSave())return persist(false,undefined,{automatic:editorSaveControls});});
 function scheduleAutoSave(){if(canAutoSave())scheduler.schedule();}
 function setSaveMode(mode){
  cloudSaveMode=mode==='auto'?'auto':'manual';
  if(cloudSaveMode==='manual')scheduler.cancel();
  else scheduleAutoSave();
  controls();
 }
 function toggleSaveMode(){
  if(!alive||!consented)return;
  const mode=cloudSaveMode==='auto'?'manual':'auto';
  try{localStorage.setItem(saveModeKey,mode);}catch{}
  setSaveMode(mode);
 }
 saveMode.onclick=toggleSaveMode;
 autoSaveBadge.onclick=()=>{toggleSaveMode();if(autoSaveBadge.hidden)indicator.focus();};
 function controls(){
  if(!alive)return;
  consentHint.hidden=consented;
  for(const action of [save,copy,saveHabits]){
   action.disabled=busy||!consented;
   if(consented)action.removeAttribute('aria-describedby');
   else action.setAttribute('aria-describedby',consentDetail.id);
  }
  for(const b of list.querySelectorAll('button'))b.disabled=busy;
  const hasCloudVersion=Boolean(project.current.id);
  capture.disabled=busy||editorSaveControls&&!hasCloudVersion;
  if(editorSaveControls)capture.title=hasCloudVersion?'截取当前画面作为手动封面':'首次保存到云端时会自动生成封面';
  autoThumbnail.disabled=coverMode.disabled=name.disabled=busy;
  const autoEnabled=consented&&cloudSaveMode==='auto';
  saveMode.disabled=!consented;
  saveMode.textContent=autoEnabled?'关闭云端自动保存':'开启云端自动保存';
  saveMode.setAttribute('aria-pressed',String(autoEnabled));
  autoSaveBadge.hidden=!autoEnabled;
  const p=project.current;
  const savedTime=p.savedAt?new Date(p.savedAt).toLocaleTimeString('zh-CN',{hour12:false}):'';
  const autoSaveHelp=(hasCloudVersion?'':'首次需手动保存。')+'停下编辑约 3 秒后保存，连续操作会合并成一次。';
  const lastSaved=savedTime?' 最近一次云端保存 '+savedTime+'。':'';
  saveMode.title=(autoEnabled?'点击关闭自动保存。':'点击开启自动保存。')+autoSaveHelp+lastSaved;
  autoSaveBadge.title='点击关闭自动保存。'+autoSaveHelp+lastSaved;
  autoSaveBadge.setAttribute('aria-label','云端自动保存已开启，点击关闭');
  coverMode.value=project.current.thumbnailMode;
  if(createButton)createButton.disabled=busy;
  if(!consented)notice.textContent='已有存档仍可打开；在“管理空间”启用云存储后，可保存完整工程及素材。';
  else if(editorSaveControls){
   const detail=!hasCloudVersion?'首次点「保存当前工程」创建云端版本并生成封面。':cloudSaveMode==='auto'?'想回档可点「恢复云端版本」。':'点「保存当前工程」才更新云端版本；想回档可点「恢复云端版本」。';
   notice.textContent=(module==='modeling'?'建模工程按账号的云空间容量保存。':'画布修改会自动保留为本机草稿。')+detail;
  }
  else notice.textContent=hasCloudVersion?'保存默认更新当前工程；修改后自动同步。另存一份会创建并切换到新工程。':'这是独立的新工程。首次保存前请填写名称；保存后，后续修改默认更新同一份云端存档。';
  const current=list.querySelector('[data-current=true]');if(current){const cover=current.querySelector('.cloud-folder-cover');let img=cover.querySelector('img');if(p.thumbnail){if(!img){img=el('img');cover.append(img);}if(img.getAttribute('src')!==p.thumbnail)img.src=p.thumbnail;img.alt=p.name+' · 模型缩略图';cover.querySelector('.cloud-folder-placeholder')?.remove();}if(current.dataset.draft==='true')current.querySelector('.cloud-project-name').textContent=p.name;}autoThumbnail.setAttribute('aria-pressed',String(p.thumbnailMode==='auto'));reflect();}
 saveHabits.onclick=async()=>{if(busy||!alive)return;busy=true;controls();const run=epoch;try{await authorize(run);const result=await preferenceSync.saveCurrent();if(alive&&epoch===run)report(result.message);}catch(error){if(alive&&epoch===run)report(error.message);}finally{busy=false;controls();}};
 async function authorize(run){const live=await cloudRequest('/api/account');if(live.user?.id!==owner||!alive||run!==epoch)throw Error('账号已变化，请重新打开页面。');}
 function markChanged({coverOnly=false}={}){
  dirty=true;changes++;project.change();localStorage.setItem(pendingKey,'1');
  if(!editorSaveControls||!coverOnly)documentChange=changes;
  controls();
  if(!editorSaveControls||!coverOnly)scheduleAutoSave();
 }
 name.oninput=()=>{project.rename(name.value);markChanged();};name.onblur=()=>{name.value=project.current.name;};
 capture.onclick=async()=>{if(busy)return;const run=epoch;try{const url=await captureProjectThumbnail(getThumbnail);if(!url)throw Error('当前画面尚未就绪，请稍后截图。');if(!alive||epoch!==run)return;project.thumbnail(url,'manual');markChanged({coverOnly:true});report('已截取当前视角，保存工程时使用此封面。');}catch(e){report(e.message);}};
  coverMode.onchange=()=>{
   if(busy||!alive||coverMode.value===project.current.thumbnailMode)return;
   const mode=coverMode.value;
   project.thumbnail(project.current.thumbnail,mode);
   markChanged({coverOnly:true});
   report(!project.current.id?'首次保存到云端时会自动生成封面，之后按所选模式更新。':mode==='auto'?'下次保存工程时自动更新封面。':'手动封面已启用，可点击「截取当前视角」。');
  };
  autoThumbnail.onclick=async()=>{
   if(busy||!alive)return;
   project.thumbnail(project.current.thumbnail,'auto');markChanged();
   if(project.current.id&&consented)await persist(false);
   else report('已启用自动封面，首次保存工程时更新。');
  };
 function bindDocument(item){project.bind(item);conflict=false;}
 async function persist(asCopy,copyName,{automatic=false}={}){
  if(!alive||busy)return;if(!consented){report('请先在“管理空间”启用云存储。');return;}
  busy=true;autoSaving=automatic;controls();scheduler.cancel();const run=epoch,startChanges=changes,original=project.current;let failed=false;
  try{const file=await getFile();if(!file?.blob?.size)throw Error('当前没有可保存的工程。');if(module!=='modeling'&&file.blob.size>100000000)throw Error('工程超过 100 MB，请精简内容或扩容；本机文件仍保留。');
   await authorize(run);
   const id=asCopy?crypto.randomUUID().replaceAll('-',''):original.id||crypto.randomUUID().replaceAll('-',''),version=asCopy?0:original.version;
   const title=asCopy?projectName(copyName||original.name+' 副本'):original.name;
   let cover=original.thumbnail;
   const createsCloudArchive=editorSaveControls&&(asCopy||!original.id);
   if(getThumbnail&&(original.thumbnailMode==='auto'||createsCloudArchive)){
    try{cover=await captureProjectThumbnail(getThumbnail)||cover;}catch{/* Saving the document remains available if screenshot capture fails. */}
   }
   // Keep the previous association until a new copy has actually committed.
   if(!automatic)report('正在保存工程到云空间…');
   const {item}=await uploadCloudBlob(file.blob,{userId:owner,id,module,name:title,format:file.format,version,valid:()=>alive&&run===epoch});
   if(!alive||run!==epoch)return;
   // The document upload does not acknowledge pending cover metadata.
   const previous=project.current;if(!asCopy)project.saved(item,{keepDirty:true});
   const metadata={action:'update-project',userId:owner,id:item.id,version:item.version,name:title};
   let saved=item,skippedCover=false;
   try{
    try{({item:saved}=await post('/api/account-cloud-space',{...metadata,...(cover||editorSaveControls?{thumbnail:cover||null,thumbnailMode:original.thumbnailMode}:{})}));}
    catch(error){
     if(module!=='modeling'||error.code!=='CLOUD_SPACE_FULL'||!alive||run!==epoch)throw error;
     ({item:saved}=await post('/api/account-cloud-space',metadata));
     skippedCover=true;
    }
   }
   catch(error){if(alive&&run===epoch&&!asCopy){project.saved(item,{keepDirty:true});project.rename(previous.name);}throw error;}
   if(!alive||run!==epoch)return;project.saved(saved,{keepDirty:changes!==startChanges});dirty=changes!==startChanges;savedChange=startChanges;conflict=false;scheduler.succeeded();if(!dirty)localStorage.removeItem(pendingKey);controls();if(!automatic||skippedCover)report('已保存「'+project.current.name+'」到云端。'+(skippedCover?'剩余空间不足，封面未更新。':''));if(dialog.open)await refresh();return saved;
  }catch(error){failed=true;dirty=true;if(error.status===409&&/版本|其他设备/.test(error.message))conflict=true;if(alive&&run===epoch)report(error.code==='CLOUD_SPACE_FULL'?error.message:error.message+' 本机内容保留。');}
  finally{busy=false;autoSaving=false;controls();if(!failed)scheduleAutoSave();}
 }
 async function refresh(){
  const run=++listEpoch;refreshButton.disabled=true;
  try{const results=consented?await Promise.allSettled([cloudRequest()]):await Promise.allSettled([previousArchives(module)]);if(!alive||run!==listEpoch)return;
   const data=consented&&results[0].status==='fulfilled'?results[0].value:null;if(data&&data.userId!==owner)return invalidate();
   const previous=consented?[]:results[0].status==='fulfilled'?results[0].value:[];
   const files=consented?(data?.items||[]).filter(x=>x.module===module):[];
   const rows=moduleCloudArchiveItems({consented,current:files,legacy:previous});rows.sort((a,b)=>(b.savedAt||0)-(a.savedAt||0));list.replaceChildren();
   if(!project.current.id){const draft=el('article',undefined,'cloud-project-folder'),cover=el('div',undefined,'cloud-folder-cover'),title=el('strong',project.current.name,'cloud-project-name');draft.dataset.current='true';draft.dataset.draft='true';cover.append(el('span','新工程','cloud-folder-tab'),el('span',cloudModuleNames[module]||'工程','cloud-folder-placeholder'),el('span','正在编辑','cloud-folder-current'));draft.append(cover,thumbnailBox,title,el('p','尚未保存到云端'));list.append(draft);}
   for(const item of rows){const row=el('article'),info=el('div'),open=el('button',projectName(item.name),'cloud-project-name'),detail=el('p'),actions=el('div',undefined,'cloud-project-actions');open.type='button';open.onclick=()=>load(item);row.className='cloud-project-folder';row.dataset.projectId=item.id;row.dataset.legacyProject=String(!!item.previous);row.dataset.current=String(!item.previous&&item.id==='file:'+project.current.id);
    const cover=el('button',undefined,'cloud-folder-cover');cover.type='button';cover.title='打开工程 '+projectName(item.name);cover.onclick=()=>load(item);const tab=el('span','工程文件夹','cloud-folder-tab');cover.append(tab);if(item.thumbnail){const img=el('img');img.src=item.thumbnail;img.alt=projectName(item.name)+' · 模型缩略图';img.loading='lazy';cover.append(img);}else{cover.append(el('span',cloudModuleNames[module]||'工程','cloud-folder-placeholder'));}if(row.dataset.current==='true')cover.append(el('span','正在编辑','cloud-folder-current'));
    detail.textContent=[item.bytes?(item.bytes<1000000?(item.bytes/1000).toFixed(1)+' KB':(item.bytes/1e6).toFixed(2)+' MB'):item.layers?item.layers+' 图层':item.models?item.models+' 个模型':'',item.savedAt?new Date(item.savedAt).toLocaleString():''].filter(Boolean).join(' · ');info.append(open,detail);
    const restore=editorSaveControls&&row.dataset.current==='true';
    const loadButton=el('button',restore?'恢复云端版本':'打开工程');loadButton.type='button';loadButton.className='cloud-project-load';loadButton.title=restore?'重新载入最近一次保存的云端版本':'打开 '+item.name;loadButton.onclick=()=>load(item);actions.append(loadButton);
    if(onPreview){const view=el('button','预览');view.type='button';view.onclick=()=>previewItem(item);actions.append(view);}
    if(startup){const choose=el('button',undefined,'cloud-folder-default');choose.type='button';choose.dataset.defaultProject='';choose.onclick=()=>chooseDefault(item);row.append(choose);}
    const remove=el('button','删除');remove.type='button';remove.onclick=()=>removeItem(item);actions.append(remove);
    if((item.previous&&module!=='design')||(!item.previous&&(module==='textures'&&['json','zip'].includes(item.format)||module==='modeling'&&item.format==='json'))){const share=el('button','分享');share.type='button';share.onclick=()=>shareItem(item);actions.prepend(share);if(item.shared){const unshare=el('button','取消分享');unshare.type='button';unshare.onclick=()=>unshareItem(item);share.after(unshare);}}
    row.append(cover);if(row.dataset.current==='true')row.append(thumbnailBox);row.append(info,actions);list.append(row);
   }
   if(!rows.length)list.append(el('p','还没有云端存档。'));reflectDefaults();controls();fitColumns();
   const failures=results.filter(r=>r.status==='rejected');if(failures.length)report('存档暂时无法读取：'+failures.map(r=>r.reason.message).join('；')+'。可点击刷新重试。');
  }catch(error){report(error.message);}finally{if(run===listEpoch)refreshButton.disabled=false;}
 }
 async function previewItem(item){
  if(busy||!alive)return;busy=true;controls();const run=epoch;const request=listEpoch;preview.hidden=true;report('正在生成存档预览…');
  try{await authorize(run);let source;
   if(item.previous)source=(await cloudRequest(item.endpoint+'?id='+encodeURIComponent(item.id))).preset;
   else{const r=await fetch('/api/account-cloud-space?file='+encodeURIComponent(item.id),{credentials:'same-origin',cache:'no-store'});if(!r.ok)throw Error('读取预览失败。');source=new File([await r.blob()],item.name);}
   await authorize(run);const url=await onPreview(source,()=>alive&&epoch===run&&dialog.open&&listEpoch===request);
   if(alive&&epoch===run&&dialog.open&&listEpoch===request){preview.src=url;preview.alt=item.name;preview.hidden=false;report('预览已生成，当前工程保持不变。');}
  }catch(e){if(alive&&epoch===run&&dialog.open)report(e.message);}finally{busy=false;controls();}
 }
 function reflectDefaults(){if(!startup)return;const hasDefault=!!startup.current;for(const row of list.querySelectorAll('[data-project-id]')){const selected=startup.matches({id:row.dataset.projectId,previous:row.dataset.legacyProject==='true'}),choose=row.querySelector('[data-default-project]');row.dataset.default=String(selected);if(choose){choose.hidden=hasDefault&&!selected;choose.textContent=selected?'默认打开 ×':'设为默认打开';choose.setAttribute('aria-label',selected?'取消默认打开':'设为默认打开');choose.setAttribute('aria-pressed',String(selected));choose.title=selected?'点击取消默认打开；下次进入将打开空场景':'下次进入特效建模时自动打开此工程；当前工程不变';}}}
 async function chooseDefault(item){if(!startup||busy||!alive)return;busy=true;controls();const run=epoch;try{await authorize(run);const selected=startup.matches(item);if(!startup.set(selected?null:item))throw Error('默认工程设置未能保存，请检查浏览器存储。');reflectDefaults();report(selected?'已取消默认打开，下次进入将打开空场景。':'已将「'+projectName(item.name)+'」设为默认打开工程，下次进入时生效。');}catch(error){if(alive&&run===epoch)report(error.message);}finally{busy=false;controls();}}
 async function load(item,{automatic=false,valid=()=>true}={}){
  if(busy||!alive)return;
  const requestEpoch=epoch,canApply=()=>alive&&epoch===requestEpoch&&valid()&&(!automatic||canAutoLoad());if(!canApply())return;
  const restoring=editorSaveControls&&!item.previous&&item.id==='file:'+project.current.id;
  if(dirty&&!confirm(restoring?'用最近一次保存的云端版本替换当前未保存的修改？':'当前工程「'+project.current.name+'」有未保存的修改。仍要打开「'+projectName(item.name)+'」？'))return;
  busy=true;loading=true;controls();scheduler.cancel();const run=epoch;const wasDirty=dirty;
  try{await authorize(run);let loaded;
   if(item.previous){const data=await cloudRequest(item.endpoint+'?id='+encodeURIComponent(item.id));await authorize(run);
    if(!canApply())return;if(onLoadPrevious)loaded=await onLoadPrevious(data.preset||data.project,item);
    else loaded=await onLoad(new File([JSON.stringify(data.preset.doc)],item.name,{type:'application/json'}),{valid:canApply});
   }else{const r=await fetch('/api/account-cloud-space?file='+encodeURIComponent(item.id),{credentials:'same-origin',cache:'no-store'});if(!r.ok)throw Error('读取云端存档失败。');const blob=await r.blob();await authorize(run);if(!canApply())return;loaded=await onLoad(new File([blob],item.name,{type:blob.type}),{valid:canApply});}
   if(loaded?.cancelled){dirty=wasDirty;return;}if(!alive||run!==epoch)return;
   if(item.previous){project.reset(projectName(item.name));}else bindDocument(item);dirty=false;savedChange=++changes;localStorage.removeItem(pendingKey);scheduler.cancel();controls();dialog.close();report(restoring?'已恢复「'+project.current.name+'」的云端版本。':'正在编辑「'+project.current.name+'」'+(item.previous?'，保存后将建立新的云端存档。':cloudSaveMode==='manual'?'，手动保存时更新此云端版本。':'，保存将更新此工程。'));
  }catch(e){dirty=wasDirty;report(e.message);}finally{busy=false;loading=false;controls();scheduleAutoSave();}
 }
 const post=(path,body)=>cloudRequest(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 async function removeItem(item){
  if(busy||!confirm('删除云端存档“'+item.name+'”？相关分享链接也会失效，本机当前工程不会删除。'))return;busy=true;controls();const run=epoch;
  try{await authorize(run);const old=item.previous?item:item.original;if(old)await post(old.endpoint,{action:'delete',id:old.id,revision:old.revision});if(!item.previous)await post('/api/account-cloud-space',{action:'delete-file',userId:owner,id:item.id,confirmation:'delete-cloud-file'});if(startup?.matches(item))startup.set(null);if(!item.previous&&item.id==='file:'+project.current.id){project.reset(project.current.name);dirty=true;conflict=false;scheduler.cancel();localStorage.removeItem(pendingKey);}await refresh();report('已删除云端存档；当前内容仍保留。');}catch(e){report(e.message);}finally{busy=false;controls();}
 }
 async function shareItem(item,confirmed=false){
  const warning=module==='textures'&&!item.previous?'链接包含已保存的完整工程和素材。以后保存此工程会同步更新分享内容；可随时取消分享。':'此前未上传的本地图片不会随链接提供。';
  if(busy||!confirmed&&!confirm('创建“'+item.name+'”的分享链接？拿到链接的人可以访问。'+warning))return;busy=true;controls();const run=epoch;
  try{await authorize(run);const {token}=await post(item.previous?item.endpoint:'/api/account-cloud-space',{action:item.previous?'share':module==='textures'?'share-texture':'share-model',id:item.id,userId:owner});const url=location.origin+(module==='textures'?'/texture-forge/#s=':'/model-workshop/?share=')+encodeURIComponent(token);try{await navigator.clipboard.writeText(url);report('分享链接已复制。');}catch{prompt('复制分享链接',url);}await refresh();}catch(e){report(e.message);}finally{busy=false;controls();}
 }
 async function unshareItem(item){if(busy||!confirm('取消分享后原链接将失效，是否继续？'))return;busy=true;controls();try{await authorize(epoch);await post(item.previous?item.endpoint:'/api/account-cloud-space',{action:item.previous?'unshare':module==='textures'?'unshare-texture':'unshare-model',id:item.id,userId:owner});await refresh();report('已取消分享。');}catch(e){report(e.message);}finally{busy=false;controls();}}
 dialog.addEventListener('close',()=>{listEpoch++;preview.hidden=true;preview.removeAttribute('src');});
 function open(event){event?.preventDefault();event?.stopImmediatePropagation();if(!alive)return;if(!dialog.open)dialog.showModal();controls();void refresh();}
 async function shareCurrent(){
  if(busy||!alive)return;
  if(!consented){open();report('请先在“管理空间”启用云存储，再分享完整工程。');return;}
  if(!confirm('将当前工程保存到云端并分享？拿到链接的人可以访问完整工程和素材。以后保存此工程会同步更新分享内容；可在云端存档中取消分享。'))return;
  if(!project.current.id){const title=prompt('分享工程名称',project.current.name);if(!title?.trim())return;project.rename(title);markChanged();}
  const saved=await persist(false);
  if(!saved||dirty||!alive)return;
  await shareItem(saved,true);
 }
 function reset(name){epoch++;scheduler.cancel();project.reset(name);dirty=false;conflict=false;savedChange=++changes;localStorage.removeItem(pendingKey);controls();}
 async function newProject(){if(!onNew||busy||!alive)return;if(dirty&&!confirm('当前工程「'+project.current.name+'」有未保存的修改。仍要新建工程？'))return;busy=true;controls();scheduler.cancel();try{await onNew();reset();report('已新建工程，首次保存后才会关联云端。');}catch(error){report(error.message);}finally{busy=false;controls();}}
 if(createButton)createButton.onclick=newProject;
 button.addEventListener('click',open,true);close.onclick=()=>dialog.close();save.onclick=()=>persist(false);copy.onclick=()=>{const value=prompt('另存一份：新工程名称',project.current.name+' 副本');if(value?.trim())void persist(true,value);};refreshButton.onclick=()=>refresh();
 const changed=e=>{if(!alive||loading||e.detail?.module!==module)return;if(e.detail.newProject){reset(e.detail.name);return;}markChanged();};addEventListener('vfx-project-change',changed);
 function invalidate(){alive=false;epoch++;scheduler.cancel();dialog.close();button.hidden=true;currentStatus.hidden=true;autoSaveBadge.hidden=true;if(createButton)createButton.hidden=true;onProjectChange(null);}
 const consentChanged=async()=>{try{const next=await cloudRequest('/api/account-services');if(next.userId!==owner)return invalidate();consented=next.storage?.consent?.accepted===true;controls();if(!consented){epoch++;scheduler.cancel();}else scheduleAutoSave();if(dialog.open)void refresh();}catch{consented=false;controls();scheduler.cancel();if(dialog.open)void refresh();}};
 const storageChanged=e=>{if(e.key==='vfx-account-change')invalidate();if(e.key==='vfx-cloud-consent-change')void consentChanged();if(editorSaveControls&&e.key===saveModeKey&&alive)setSaveMode(e.newValue);if(startup&&e.key===startup.key&&alive)reflectDefaults();};addEventListener('vfx-account-change',invalidate);addEventListener('storage',storageChanged);addEventListener('vfx-cloud-consent-change',consentChanged);
 // Pending flags and old document-to-file bindings belong to an earlier page.
 // A fresh editor must never overwrite that earlier cloud project.
 controls();
 const requested=new URLSearchParams(location.search).get('cloudFile'),legacyRequested=new URLSearchParams(location.search).get('legacyFile');if(requested||legacyRequested){try{if(legacyRequested){const item=(await previousArchives(module)).find(i=>i.id===legacyRequested);if(item)await load(item);else report('旧存档不存在或已删除。');}else{const data=await cloudRequest(),item=data.items.find(i=>i.id===requested&&i.module===module&&i.kind==='project');if(data.userId===owner&&item)await load(item);}}catch(e){report(e.message);}}
 else if(startup?.current&&!query.has('share')&&!query.has('embed')&&canAutoLoad()){
  const target=startup.current,run=epoch,startChanges=changes,valid=()=>alive&&epoch===run&&startup.matches(target)&&changes===startChanges&&!dirty&&canAutoLoad();
  try{await authorize(run);let item;if(target.previous)item=(await previousArchives(module)).find(item=>item.id===target.id);else{const data=await cloudRequest();if(data.userId!==owner)return invalidate();item=(data.items||[]).find(item=>item.id===target.id&&item.module===module&&item.kind==='project'&&item.state==='saved');}if(valid()){if(item)await load(item,{automatic:true,valid});else{startup.set(null);report('默认打开的工程已删除或不可用，已保留新工程。');}}}catch(error){if(alive&&epoch===run)report('默认工程未能打开，当前工程已保留。'+error.message);}
 }
 return {...(module==='textures'?{share:shareCurrent}:{}),get available(){return alive;},save:()=>{if(!alive)throw Error('账号连接已变化，请刷新页面后重新保存。当前工程可先存到本地。');return persist(false);},saveCopy:copyName=>persist(true,copyName),open,newProject,newDraft:reset,get current(){return {...project.current,dirty,conflict};},changed(){changed({detail:{module}});},dispose(){alive=false;scheduler.cancel();resizeObserver.disconnect();dialog.remove();currentStatus.remove();autoSaveBadge.remove();createButton?.remove();button.removeEventListener('click',open,true);if(!legacyButton)button.remove();else{button.textContent=oldLabel;button.classList.remove('cloud-project-entry','cloud-current-project');delete button.dataset.cloudProject;delete button.dataset.currentProject;delete button.dataset.state;}removeEventListener('vfx-project-change',changed);removeEventListener('vfx-account-change',invalidate);removeEventListener('storage',storageChanged);removeEventListener('vfx-cloud-consent-change',consentChanged);onProjectChange(null);},get dirty(){return dirty;}};
}

export function cloudBlobData(blob){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('素材读取失败。'));reader.readAsDataURL(blob);});}
export async function cloudDataBlob(value){if(typeof value!=='string'||!/^data:[\w.+/-]+;base64,[A-Za-z0-9+/]*={0,2}$/.test(value))throw Error('工程素材编码无效。');const [header,encoded]=value.split(','),raw=atob(encoded);return new Blob([Uint8Array.from(raw,c=>c.charCodeAt(0))],{type:header.slice(5,-7)});}
