export const modelSpaceNotice='模型自动保存到个人云空间。容量不足时进入临时溢出区，免费保留 3 天，请及时下载；清理空间后可转存。';
export const modelBytes=bytes=>bytes>=1000000000?(bytes/1000000000).toLocaleString('zh-CN',{maximumFractionDigits:2})+' GB':bytes>0&&bytes<1000?bytes+' B':bytes>=1000&&bytes<1000000?(bytes/1000).toLocaleString('zh-CN',{maximumFractionDigits:2})+' KB':(bytes/1000000).toLocaleString('zh-CN',{maximumFractionDigits:2})+' MB';
export function createModelSpaceManager({request,onChange=()=>{}}){
 let dialog=null,busy=false,epoch=0;
 const el=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
 function close(){epoch++;dialog?.remove();dialog=null;busy=false;}
 async function open(){
  close();const session=epoch;
  if(!document.querySelector('link[data-model-space-style]')){const style=el('link');style.rel='stylesheet';style.href='/model-wish-space.css';style.dataset.modelSpaceStyle='';document.head.append(style);}
  dialog=el('dialog');dialog.className='model-space-dialog';dialog.setAttribute('aria-label','模型存储空间');document.body.append(dialog);
  const head=el('header'),title=el('strong','模型存储空间'),exit=el('button','返回');exit.onclick=close;head.append(title,exit);dialog.append(head);
  const summary=el('p','正在读取空间…'),note=el('p','额度内的模型自动保存。删除仅移除云端文件，不影响已下载的本地副本。'),upgrade=el('button','扩容'),feedback=el('p'),list=el('section');feedback.setAttribute('role','status');upgrade.onclick=()=>{feedback.textContent='扩容功能暂未开放。可先下载模型到本机，再删除旧模型释放空间。';};dialog.append(summary,note,upgrade,feedback,list);
  dialog.addEventListener('cancel',e=>e.preventDefault());dialog.showModal();
  async function render(){
   try{const data=await request('?space');if(!dialog||epoch!==session)return;
    summary.textContent=data.enabled?'已用 '+modelBytes(data.usedBytes)+' / '+modelBytes(data.limitBytes):'模型空间暂未开放。';list.replaceChildren();
    if(!data.items?.length)list.append(el('p','暂时没有占用空间的模型，新生成的模型会自动保存。'));
    for(const item of data.items||[]){
     const row=el('article'),name=el('strong',item.name),detail=el('p',modelBytes(item.bytes)+' · '+({saved:'已自动保存',saving:'保存未完成，占用已预留',full:'空间不足，临时保留',deleting:'正在删除，可重试'}[item.state]||item.state)),actions=el('div');
     row.append(name,detail,actions);list.append(row);
     if(item.state==='full'&&item.expiresAt)row.append(el('p',(item.expiresAt<=Date.now()?'临时文件已到期':'下载截止：'+new Date(item.expiresAt).toLocaleString('zh-CN',{hour12:false}))));
     if(item.state==='saved'||item.state==='full'&&item.expiresAt>Date.now()){const download=el('a','下载模型');download.href='/api/model-wishes?id='+encodeURIComponent(item.id)+'&asset=model';download.target='_blank';download.rel='noopener noreferrer';actions.append(download);}
     const remove=el('button',item.state==='deleting'?'重试删除':'删除');actions.append(remove);
     async function act(action){if(busy)return;busy=true;for(const b of list.querySelectorAll('button'))b.disabled=true;
      try{await request('',{action,id:item.id,...(action==='delete-saved'?{confirmation:'delete-model-file'}:{})});if(epoch!==session)return;await onChange();await render();feedback.textContent=action==='delete-saved'?'已删除云端文件，空间已释放。':'已重新检查保存状态。';}
      catch(e){if(epoch===session){feedback.textContent=e.message;for(const b of list.querySelectorAll('button'))b.disabled=false;}}finally{busy=false;}
     }
     remove.onclick=()=>{if(busy)return;actions.replaceChildren(el('span','确认删除云端文件？'));const yes=el('button','确认删除'),no=el('button','取消');yes.onclick=()=>void act('delete-saved');no.onclick=()=>void render();actions.append(yes,no);};
     if(['full','saving'].includes(item.state)){const save=el('button',item.state==='full'?'保存到空间':'重试保存');save.disabled=item.state==='full'&&item.expiresAt<=Date.now();save.onclick=()=>void act('save-model');actions.prepend(save);}
    }
   }catch(e){if(dialog&&epoch===session)feedback.textContent=e.message;}
  }
  await render();
 }
 return {open,close};
}
