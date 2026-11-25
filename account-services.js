import {createModelSpaceManager,modelBytes} from './model-wish-space.js';
import {openPaymentDialog} from './payment-dialog.js';
export const accountTierLabels={newcomer:'新人用户',standard:'普通用户',member:'会员用户'};
export function mountAccountServices({panel,getUser,request,onClose,onLayout,onManage,onRestoreFocus}){
 const member=document.createElement('section'),storage=document.createElement('section');
 member.className='header-member-card';storage.className='header-storage-card';member.hidden=storage.hidden=true;
 member.innerHTML='<strong data-tier>读取档位…</strong><button type="button" data-membership disabled>开通会员</button>';
 storage.innerHTML='<div class="header-storage-head"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18a4 4 0 0 1-.7-7.94A6 6 0 0 1 17 8a5 5 0 0 1 1 10Z"/></svg>云存储空间</span><button type="button" data-storage-manage>管理</button></div><strong data-storage-value>正在读取…</strong>';
 panel.querySelector('.header-account-profile').after(member);panel.querySelector('.header-credit-breakdown').after(storage);
 let version=0,summary=null,dialog=null;
 function closeDialog(){const wasOpen=dialog?.open;dialog?.remove();dialog=null;if(wasOpen)onRestoreFocus?.();}
 const manager=createModelSpaceManager({request:async(query,body)=>{
  const userId=getUser()?.id;if(!userId||summary?.userId!==userId)throw Error('账号已变化，请重新打开个人中心。');
  const actual=await request('/api/account');if(actual.user?.id!==userId)throw Error('账号已变化，请重新打开个人中心。');
  return request('/api/model-wishes'+query,body?{method:'POST',body:JSON.stringify(body)}:{});
 },onChange:()=>load()});
 function reset(){version++;summary=null;member.hidden=storage.hidden=true;closeDialog();manager.close();}
 async function load(){
  const userId=getUser()?.id,token=++version;if(!userId)return reset();
  member.hidden=storage.hidden=false;member.querySelector('[data-tier]').textContent='读取档位…';member.querySelector('[data-membership]').disabled=true;
  const amount=storage.querySelector('[data-storage-value]'),manage=storage.querySelector('[data-storage-manage]');
  amount.textContent='正在读取…';amount.title='';manage.disabled=true;
  try{
   const data=await request('/api/account-services');if(token!==version||getUser()?.id!==userId)return;
   if(data.userId!==userId||!accountTierLabels[data.tier])throw Error('服务信息暂不可用，请重试。');summary=data;
   member.querySelector('[data-tier]').textContent=accountTierLabels[data.tier];
   member.querySelector('[data-membership]').textContent=data.tier==='member'?'会员服务':'开通会员';member.querySelector('[data-membership]').disabled=false;
   if(data.storage?.enabled){
    const {usedBytes,limitBytes}=data.storage;if(!Number.isSafeInteger(usedBytes)||usedBytes<0||!Number.isSafeInteger(limitBytes)||limitBytes<1)throw Error('空间信息暂不可用，请重试。');
    amount.textContent=modelBytes(usedBytes)+' / '+modelBytes(limitBytes);manage.disabled=false;manage.textContent='管理';
    amount.title=usedBytes>=limitBytes?'空间已满，请扩容或删除旧模型。':'';
   }else{amount.textContent='暂未开放';}
  }catch(error){if(token!==version||getUser()?.id!==userId)return;summary=null;
   if([401,403].includes(error.status)){member.hidden=storage.hidden=true;}else{member.querySelector('[data-tier]').textContent='档位暂不可用';amount.textContent='读取失败';manage.disabled=false;manage.textContent='重试';}
  }finally{if(token===version)onLayout();}
 }
 storage.querySelector('[data-storage-manage]').onclick=()=>{if(!summary){void load();return;}onClose();if(onManage)onManage();else location.assign('/?view=account&section=storage');};
 member.querySelector('[data-membership]').onclick=()=>{
  if(!summary||summary.userId!==getUser()?.id){void load();return;}onClose();closeDialog();
  const isMember=summary.tier==='member',label=isMember?'会员服务':'开通会员';
  dialog=document.createElement('dialog');dialog.className='account-membership-dialog';dialog.setAttribute('aria-label',label);
  const head=document.createElement('header'),title=document.createElement('strong'),exit=document.createElement('button');title.textContent=label;exit.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>';exit.type='button';exit.className='membership-close';exit.setAttribute('aria-label','关闭会员服务');exit.onclick=closeDialog;head.append(title,exit);dialog.append(head);
  const services=isMember&&Array.isArray(summary.membership?.services)?summary.membership.services.filter(item=>typeof item?.name==='string'&&typeof item?.description==='string'):[];
  if(isMember&&summary.membership?.expiresAt){const expiry=document.createElement('p');expiry.textContent='有效期至 '+new Date(summary.membership.expiresAt).toLocaleString('zh-CN');dialog.append(expiry);}
  if(services.length){for(const service of services){const card=document.createElement('article'),name=document.createElement('strong'),copy=document.createElement('p');name.textContent=service.name;copy.textContent=service.description;card.append(name,copy);dialog.append(card);}}
  else if(!isMember&&summary.membership?.offer){const offer=summary.membership.offer,card=document.createElement('article'),name=document.createElement('strong'),copy=document.createElement('p'),note=document.createElement('p');name.textContent='月度会员 · '+offer.durationDays+' 天';copy.textContent=modelBytes(offer.storageLimitBytes)+' 云空间';note.textContent=offer.priceCents===null?'会员价格待确定。':`会员 ¥${(offer.priceCents/100).toFixed(2)}，包含 ${offer.creditPoints} 会员积分，随会员周期到期。`;card.append(name,copy);dialog.append(card,note);}
  else{const note=document.createElement('p');note.textContent=isMember?'会员服务详情暂未公布。':'会员开通暂未开放，敬请期待。';dialog.append(note);}
  const guide=document.createElement('section');guide.className='membership-guide';
  const guideTitle=document.createElement('strong'),steps=document.createElement('p');guideTitle.textContent=isMember?'续期与兑换':'两步开通会员';steps.textContent='1. 前往购买入口选择月度会员，获取会员兑换 Key。\n2. 返回本站点击「兑换会员」，粘贴 Key 完成开通。';guide.append(guideTitle,steps);
  const actions=document.createElement('div');actions.className='membership-entry-actions';
  const buy=document.createElement('a'),redeem=document.createElement('a');buy.className='membership-buy';buy.textContent=isMember?'购买会员 / 续期':'购买会员';buy.setAttribute('aria-disabled','true');buy.tabIndex=-1;
  redeem.textContent='兑换会员';redeem.href='/?view=account&section=credits';redeem.onclick=closeDialog;actions.append(buy,redeem);
  const feedback=document.createElement('p');feedback.className='membership-entry-status';feedback.setAttribute('role','status');feedback.textContent='正在读取购买入口…';
  dialog.append(guide,actions,feedback);
  const currentDialog=dialog,currentUser=summary.userId;
  void request('/api/health').then(data=>{
    if(dialog!==currentDialog||getUser()?.id!==currentUser)return;
    const url=new URL(data.shop?.url);if(url.protocol!=='https:')throw Error('购买入口暂不可用');
    if(url.origin===location.origin&&url.pathname==='/epay.html'){
      url.searchParams.set('product','membership');
      guideTitle.textContent='购买与续期';steps.textContent='选择会员档位并扫码付款，付款确认后自动开通会员与周期积分。续期从现有会员到期日顺延。';
    }
    buy.href=url.href;buy.rel='noopener noreferrer';buy.removeAttribute('aria-disabled');buy.removeAttribute('tabindex');
    if(url.origin===location.origin&&url.pathname==='/epay.html'){
      buy.onclick=event=>{event.preventDefault();closeDialog();void openPaymentDialog({product:'membership'});};
      feedback.textContent='在本站窗口内选择会员并完成付款确认。';
    }else feedback.textContent='打开既有会员 Key 购买渠道。';
  }).catch(()=>{if(dialog===currentDialog)feedback.textContent='购买入口暂时无法读取，请关闭后重试。已有会员 Key 可直接兑换。';});
  dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});document.body.append(dialog);dialog.showModal();
 };
 return {load,reset};
}
