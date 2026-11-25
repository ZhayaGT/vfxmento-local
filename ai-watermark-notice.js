import {openAiWatermarkSettings} from './ai-watermark-settings.js';

let pending=null,accountRevision=0;
window.addEventListener('vfx-account-change',()=>{accountRevision++;});
export async function ensureAiWatermarkNotice(){
 if(pending)return false;
 const revision=accountRevision;
 const response=await fetch('/api/account/ai-watermark',{credentials:'same-origin',cache:'no-store'});
 const state=await response.json();if(!response.ok)throw Error(state.error||'水印设置读取失败，请重试。');
 if(pending||revision!==accountRevision)return false;
 if(state.noticeSeen===true||state.settings?.version===state.version)return true;
 if(!state.userId||!state.version)throw Error('请先登录账号后再生成。');
 const operation=openAiWatermarkSettings({forGeneration:true,expectedUserId:state.userId});pending=operation;
 try{return await operation&&revision===accountRevision;}
 finally{if(pending===operation)pending=null;}
}

export function appendAiWatermarkHint(host){
 const hint=document.createElement('p');hint.className='hint ai-watermark-inline';
 const settings=document.createElement('button');settings.type='button';settings.textContent='AI 水印设置';
 hint.append('生成结果默认带 AI 标识，可随时调整：',settings);
 settings.onclick=()=>{void openAiWatermarkSettings().catch(error=>{hint.textContent=error.message;});};
 host.append(hint);return hint;
}
