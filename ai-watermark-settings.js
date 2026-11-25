let settingsController=null;
export async function openAiWatermarkSettings(options={}){
 if(!settingsController)throw Error('请先登录账号，再打开 AI 水印设置。');
 return settingsController(options);
}

export function mountWatermarkSettings({panel,request,getUser,onClose,onRestoreFocus}){
  const entry=document.createElement('button');entry.type='button';entry.className='ai-watermark-entry';entry.textContent='AI 水印设置';
  panel.insertBefore(entry,panel.querySelector('#account-bar-logout'));
  const dialog=document.createElement('dialog');dialog.className='ai-watermark-dialog';dialog.setAttribute('aria-labelledby','ai-watermark-title');
  dialog.innerHTML=`<header><h2 id="ai-watermark-title">AI 生成内容水印管理规则</h2><button type="button" data-close aria-label="关闭">×</button></header>
  <div class="ai-watermark-copy"><p>开启“去 AI 水印”并保存后，AI 图片的预览和下载将不再显示“AI生成”标识，已有图片也按当前设置更新，原图不变；已下载的文件不受影响。此设置仅移除平台的可见 AI 标识，不影响文件中的 AI 来源信息，也不用于去除他人署名、版权水印或第三方标识。</p>
  <p>对外发布时，请主动声明内容由 AI 生成，并使用发布平台的标识功能。请勿误导他人或侵害他人权益，您与平台各自依法承担相应责任。平台将保存必要的账号、设置确认及服务记录，相关日志保留不少于六个月。</p></div>
  <p class="ai-watermark-help" data-generation-hint hidden>图片默认带 AI 水印。如需去除，请开启下方开关；保存后继续本次生成。</p>
  <label class="ai-watermark-control"><input type="checkbox" role="switch" data-toggle><span class="ai-watermark-switch" aria-hidden="true"></span><strong>去 AI 水印</strong><span data-state>未开启</span></label>
  <p class="ai-watermark-help">保存即表示已阅读并同意以上说明。可随时在“头像 → AI 水印设置”中调整。</p>
  <footer><span role="status" aria-live="polite" data-status></span><button type="button" data-save>保存设置</button></footer>`;
  document.body.append(dialog);
  const toggle=dialog.querySelector('[data-toggle]'),save=dialog.querySelector('[data-save]'),status=dialog.querySelector('[data-status]'),close=dialog.querySelector('[data-close]');
  let version='',owner='',busy=false,closing=false,closeTimer,resolveClose,saved=false,opening=0;
  const finishClose=()=>{clearTimeout(closeTimer);dialog.close();dialog.classList.remove('is-closing');closing=false;};
  const dismiss=()=>{
    if(closing||!dialog.open)return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){finishClose();return;}
    closing=true;dialog.classList.add('is-closing');closeTimer=setTimeout(finishClose,180);
  };
  const render=()=>{dialog.querySelector('[data-state]').textContent=toggle.checked?'已开启':'未开启';};
  toggle.addEventListener('change',()=>{render();status.textContent='尚未保存';});
  close.addEventListener('click',()=>{if(!busy)dismiss();});
  dialog.addEventListener('cancel',event=>{event.preventDefault();if(!busy)dismiss();});
  dialog.addEventListener('close',()=>{clearTimeout(closeTimer);closing=false;dialog.classList.remove('is-closing');opening++;const resolve=resolveClose;resolveClose=null;resolve?.(saved&&getUser()?.id===owner);if(onRestoreFocus)onRestoreFocus();else entry.focus({preventScroll:true});});
  settingsController=({forGeneration=false,expectedUserId}={})=>{
    if(dialog.open||busy||!getUser()||expectedUserId&&getUser().id!==expectedUserId)return Promise.resolve(false);
    owner=getUser().id;saved=false;version='';const serial=++opening;
    const operation=new Promise(resolve=>{resolveClose=resolve;});onClose();
    dialog.querySelector('[data-generation-hint]').hidden=!forGeneration;save.textContent=forGeneration?'保存并继续生成':'保存设置';
    dialog.showModal();save.disabled=true;toggle.disabled=true;status.textContent='正在读取设置…';toggle.checked=false;render();
    void(async()=>{try{const data=await request('/api/account/ai-watermark');if(!dialog.open||serial!==opening)return;if(getUser()?.id!==owner||data.userId&&data.userId!==owner){dialog.close();return;}version=data.version;toggle.checked=data.settings.removeVisibleMark===true;render();save.disabled=false;toggle.disabled=false;status.textContent='';}
    catch(error){if(dialog.open&&serial===opening)status.textContent=error.message;}})();return operation;
  };
  entry.addEventListener('click',()=>{void settingsController();});
  window.addEventListener('vfx-account-change',()=>{if(dialog.open){saved=false;dialog.close();}});
  save.addEventListener('click',async()=>{
    if(closing||busy)return;
    if(getUser()?.id!==owner){dialog.close();return;}busy=true;save.disabled=true;toggle.disabled=true;close.disabled=true;status.textContent='正在保存…';
    try{await request('/api/account/ai-watermark',{method:'POST',body:JSON.stringify({userId:owner,removeVisibleMark:toggle.checked,version,accepted:true})});if(!dialog.open||getUser()?.id!==owner)return;saved=true;status.textContent='设置已保存';window.dispatchEvent(new Event('ai-watermark-change'));try{localStorage.setItem('vfx-ai-watermark-change',crypto.randomUUID());}catch{}dismiss();}
    catch(error){status.textContent=error.message;}
    finally{busy=false;save.disabled=false;toggle.disabled=false;close.disabled=false;}
  });
}
