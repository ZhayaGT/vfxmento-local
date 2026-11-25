import {mountWatermarkSettings} from './ai-watermark-settings.js';
import {mountRegistrationAgreement} from './service-policies.js';
import {renderCreditBreakdown} from './credit-display.js';
import {emailCodeController,registrationErrorFeedback} from './email-code.js';
import {mountAccountServices} from './account-services.js';

// Enhance only the account entry; existing login/logout handlers remain authoritative.
let headerAccount;
export function renderAccountHeader(user,balance,onNavigate){
  const open=document.getElementById('account-open'),logout=document.getElementById('account-bar-logout');
  if(!open||!logout)return;
  if(!headerAccount){
    const panel=document.createElement('div');panel.id='header-account-panel';panel.className='header-account-panel';panel.hidden=true;
    panel.innerHTML='<div class="header-account-profile"><span class="header-avatar"></span><div><strong class="header-account-name"></strong><small>继续你的特效创作</small></div></div><div class="header-wallet">总积分 <strong>—</strong></div><div class="header-credit-breakdown"></div><a href="/?view=account&section=tasks">个人中心 <span>↗</span></a><a href="/?view=account&section=credits">积分购买</a>';
    panel.append(logout);window.VfxTheme?.mountPicker(panel,logout);document.body.append(panel);
    headerAccount={panel,open,user:null,balance:undefined};
    const close=()=>{panel.hidden=true;open.setAttribute('aria-expanded','false');};
    const restoreFocus=()=>open.focus({preventScroll:true});
    const reposition=()=>{if(!panel.hidden)positionHeaderPanel(panel,open);};
    window.addEventListener('vfx-theme-change',reposition);
    const panelResizeObserver=new ResizeObserver(reposition);
    panelResizeObserver.observe(panel);panelResizeObserver.observe(open);
    mountWatermarkSettings({panel,request:siteAccountRequest,getUser:()=>headerAccount.user,onClose:close,onRestoreFocus:restoreFocus});
    headerAccount.services=mountAccountServices({panel,getUser:()=>headerAccount.user,request:siteAccountRequest,onClose:close,onRestoreFocus:restoreFocus,onManage:()=>{if(headerAccount.navigate)headerAccount.navigate('storage');else location.assign('/?view=account&section=storage');},onLayout:()=>{if(!panel.hidden)positionHeaderPanel(panel,open);}});
    panel.querySelectorAll('a').forEach(link=>link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!headerAccount.navigate)return;
      event.preventDefault();close();headerAccount.navigate(new URL(link.href).searchParams.get('section'));
    }));
    open.addEventListener('click',event=>{
      if(!headerAccount.user)return;
      event.preventDefault();event.stopImmediatePropagation();
      panel.hidden=!panel.hidden;open.setAttribute('aria-expanded',String(!panel.hidden));
      if(!panel.hidden){positionHeaderPanel(panel,open);panel.querySelector('a').focus({preventScroll:true});void headerAccount.services.load();}
    },true);
    document.addEventListener('click',event=>{if(!panel.contains(event.target)&&!open.contains(event.target))close();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){close();restoreFocus();}});
    document.addEventListener('focusin',event=>{if(!panel.hidden&&!panel.contains(event.target)&&!open.contains(event.target))close();});
    window.addEventListener('resize',close);window.addEventListener('scroll',event=>{if(event.target===panel||event.target instanceof Element&&panel.contains(event.target))return;close();},true);
  }
  const h=headerAccount;
  if(onNavigate)h.navigate=onNavigate;
  if(h.user?.id!==user?.id){h.services.reset();h.balance=undefined;h.wallet=null;h.panel.hidden=true;}
  h.user=user||null;if(balance&&typeof balance==='object'){h.wallet=balance;h.balance=balance.balance;}else if(Number.isFinite(balance))h.balance=balance;
  open.classList.toggle('header-account-card',Boolean(user));
  if(!user){h.panel.hidden=true;open.textContent='登录';open.removeAttribute('aria-controls');open.removeAttribute('aria-expanded');return;}
  const initial=Array.from(user.username||'V')[0].toUpperCase();
  const points=Number.isFinite(h.balance)?h.balance.toLocaleString('en-US',{maximumFractionDigits:0}):'—';
  open.innerHTML='<span class="header-avatar" aria-hidden="true"></span><span class="header-account-copy"><strong>个人中心</strong><small>剩余 <b></b> 积分</small></span><span class="header-account-chevron" aria-hidden="true">⌄</span>';
  open.querySelector('.header-avatar').textContent=initial;open.querySelector('b').textContent=points;
  open.setAttribute('aria-controls',h.panel.id);open.setAttribute('aria-expanded',String(!h.panel.hidden));
  h.panel.querySelector('.header-avatar').textContent=initial;h.panel.querySelector('.header-account-name').textContent=user.username||'创作者';h.panel.querySelector('.header-wallet strong').textContent=points;
  renderCreditBreakdown(h.panel.querySelector('.header-credit-breakdown'),h.wallet);
}
function positionHeaderPanel(panel,anchor){
  panel.style.maxHeight=Math.max(120,innerHeight-16)+'px';panel.style.overflowY='auto';
  const r=anchor.getBoundingClientRect();panel.style.left=Math.max(8,Math.min(r.right-panel.offsetWidth,innerWidth-panel.offsetWidth-8))+'px';
  panel.style.top=Math.max(8,Math.min(r.bottom+10,innerHeight-panel.offsetHeight-8))+'px';
}
export function enhanceHeaderAnnouncement(){
  const bar=document.getElementById('announcement-bar');let copy=bar?.querySelector('.announcement-copy');
  if(!copy||copy.dataset.headerNotice)return;
  if(copy.tagName!=='A'){
    const link=document.createElement('a');link.className=copy.className;
    link.append(...copy.childNodes);copy.replaceWith(link);copy=link;
  }
  copy.href='/announcements.html';copy.target='_blank';copy.rel='noopener noreferrer';copy.title='查看完整更新公告（新标签页）';copy.setAttribute('aria-label','查看完整更新公告（新标签页）');
  copy.dataset.headerNotice='true';bar.classList.add('header-notice');
  const badge=document.createElement('a');badge.className='header-notice-badge';badge.textContent='公告';badge.href=copy.href;badge.target='_blank';badge.rel='noopener noreferrer';badge.setAttribute('aria-label','查看完整更新公告（新标签页）');bar.prepend(badge);
}

// Only a change marker is shared between tabs. Credentials stay in the HTTP-only cookie.
const changeKey='vfx-account-change';
export function notifyAccountChange(){
  try{localStorage.setItem(changeKey,crypto.randomUUID());}catch{}
  window.dispatchEvent(new Event(changeKey));
}
export function watchAccountChanges(refresh){
  window.addEventListener('storage',event=>{if(event.key===changeKey)void refresh();});
  window.addEventListener('focus',()=>void refresh());
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')void refresh();});
}
const accountErrorFeedback=registrationErrorFeedback();
export async function siteAccountRequest(path,init={}){
  const response=await fetch(path,{...init,credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json',...init.headers},signal:AbortSignal.timeout(25000)});
  let data;try{data=await response.json();}catch(error){
    data={error:response.status===429?'请求次数较多，请稍后重试。':'服务连接暂时中断，请稍后查询原任务，不要重复提交。'};
    if(response.ok)throw Object.assign(new Error(data.error),{status:response.status,invalidResponse:true});
  }
  if(!response.ok)throw accountErrorFeedback(Object.assign(new Error(data.error||'账号服务暂时不可用，请稍后重试。'),{status:response.status,retryAfter:Number(response.headers.get('Retry-After'))||Number(data.retryAfter)||0}),init.body);
  return data;
}

// Check the real session for every material export, including keyboard and clipboard paths.
// A cancelled login or failed request never reaches the export callback.
export function authenticatedExport({readSession,promptLogin,onSession=()=>{}}){
  let running=false;
  return async action=>{
    if(running)return false;
    running=true;
    try{
      let user=await readSession();await onSession(user);
      if(!user){
        if(!await promptLogin())return false;
        user=await readSession();await onSession(user);
        if(!user)throw new Error('登录已失效，请重新登录后导出。');
      }
      await action();return true;
    }finally{running=false;}
  };
}

export function mountSiteAccount({onChange=()=>{},beforeLogout=()=>true,onError=()=>{}}={}){
  const bar=document.getElementById('account-bar');
  const open=document.getElementById('account-open'),register=document.getElementById('account-register'),logout=document.getElementById('account-bar-logout');
  let user,mode='login',pendingLogin,authenticated=false,submitting=false;
  const dialog=document.createElement('dialog');
  dialog.className='site-auth-dialog';dialog.id='site-auth-dialog';
  dialog.setAttribute('aria-labelledby','site-auth-title');dialog.setAttribute('closedby','none');
  dialog.innerHTML=`<div class="site-auth-head"><span class="site-auth-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/><path d="m8.5 12 2.3 2.3 4.7-4.6"/></svg></span><div><p data-auth="kicker">欢迎回来</p><h2 id="site-auth-title">登录</h2></div><button data-auth="close" type="button" aria-label="关闭">×</button></div>
  <p class="site-auth-subtitle" data-auth="subtitle"></p>
  <form data-auth="form">
    <label data-auth="name-group"><span data-auth="name-label">账号或邮箱</span><input data-auth="name" autocomplete="username" maxlength="254" required placeholder="输入账号或已绑定邮箱"></label>
    <div data-auth="email-group" hidden><label>邮箱<input data-auth="email" type="email" autocomplete="email" maxlength="254" placeholder="请输入你的邮箱地址"></label><label class="site-auth-code-label" for="site-auth-code">邮箱验证码</label><div class="site-auth-code-row"><input id="site-auth-code" data-auth="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" placeholder="输入 6 位验证码"><button data-auth="send" type="button">发送验证码</button></div><p class="site-auth-help" data-auth="email-help"></p></div>
    <label><span data-auth="password-label">密码</span><input data-auth="password" type="password" autocomplete="current-password" minlength="8" maxlength="128" required placeholder="至少 8 个字符"></label>
    <label data-auth="confirm-group" hidden>再次输入密码<input data-auth="confirm" type="password" autocomplete="new-password" minlength="8" maxlength="128"></label>
    <label data-auth="invite-group" hidden>邀请码（选填）<input data-auth="invite" autocomplete="off" maxlength="128" placeholder="没有邀请码可不填"></label>
    <div class="site-auth-actions"><button data-auth="submit" class="site-auth-primary" type="submit">登录</button><button data-auth="register" class="site-auth-link" type="button">注册</button><button data-auth="back" class="site-auth-link" type="button" hidden>← 返回登录</button></div>
    <div class="site-auth-footer"><button data-auth="forgot" class="site-auth-link" type="button">忘记密码？</button></div>
  </form><p class="site-auth-message" data-auth="message" role="status" aria-live="polite"></p>`;
  document.body.append(dialog);
  const $=name=>dialog.querySelector(`[data-auth="${name}"]`);
  const message=text=>{$('message').textContent=text;};
  const request=siteAccountRequest;const signupAgreement=mountRegistrationAgreement($('form'),{before:dialog.querySelector('.site-auth-actions')});
  const email=emailCodeController({input:$('email'),codeInput:$('code'),button:$('send'),request,purpose:()=>mode==='register'?'register':'reset',username:()=>mode==='register'?$('name').value.trim().toLowerCase():'',usernameInput:$('name'),message});
  function setMode(next){
    if(submitting)return;
    mode=next;signupAgreement.mode(mode==='register');const signup=mode==='register',reset=mode==='resetPassword';
    $('kicker').textContent=signup?'开始创作':reset?'账号安全':'欢迎回来';
    dialog.querySelector('h2').textContent=signup?'注册':reset?'找回密码':'登录';
    $('subtitle').textContent=signup?'验证邮箱，创建属于你的特效导师账号。':reset?'通过绑定邮箱验证，重新设置你的登录密码。':'登录账号，继续你的创作。';
    if(signup)request('/api/health').then(health=>{if(mode==='register'&&health.registration?.freeReview?.total===1)$('subtitle').textContent='新注册赠送 1 次免费新人评审和 100 积分；老账号已有福利保持不变。';}).catch(()=>{});
    $('name-group').hidden=reset;$('name').required=!reset;$('name').maxLength=signup?64:254;
    $('name-label').textContent=signup?'用户名（支持中文）':'账号或邮箱';
    $('name').placeholder=signup?'2–32 位中文、英文、数字或下划线':'输入账号或已绑定邮箱';
    if(signup)$('name').pattern='[\\p{Script=Han}A-Za-z0-9_]{2,32}';else $('name').removeAttribute('pattern');
    $('email-group').hidden=mode==='login';$('email').required=mode!=='login';$('code').required=mode!=='login';
    $('email-help').textContent=signup?'用户名不能重复，一个邮箱只能绑定一个账号。收到验证码后，还需点击“注册”完成账号创建。':'仅已成功注册并绑定此邮箱的账号可找回。收到注册验证码不代表注册成功。';
    $('password-label').textContent=reset?'新密码':'密码';$('password').autocomplete=mode==='login'?'current-password':'new-password';
    $('password').value='';$('confirm').value='';$('confirm-group').hidden=mode==='login';$('confirm').required=mode!=='login';
    $('invite-group').hidden=!signup;$('invite').required=false;
    $('submit').textContent=signup?'注册':reset?'重置密码':'登录';$('register').hidden=mode!=='login';$('forgot').hidden=mode!=='login';$('back').hidden=mode==='login';
    email.clear();message('');
  }
  async function setUser(next){
    const changed=user===undefined||user?.id!==next?.id;
    user=next||null;bar.hidden=false;
    open.textContent=user?'个人中心':'登录';open.classList.toggle('account-open-signed-in',Boolean(user));
    register.hidden=Boolean(user);logout.hidden=!user;
    renderAccountHeader(user,undefined,section=>window.open('/?view=account&section='+encodeURIComponent(section),'_blank','noopener'));
    if(user){const currentId=user.id;void request('/api/credits').then(wallet=>{if(user?.id===currentId)renderAccountHeader(user,wallet);}).catch(()=>{});}
    if(changed)await Promise.resolve().then(()=>onChange(user)).catch(onError);
  }
  async function refresh(){const data=await request('/api/account');await setUser(data.user);return data.user;}
  function show(next='login',reason=''){
    if(dialog.open)return;
    authenticated=false;setMode(next);if(reason)$('subtitle').textContent=reason;
    dialog.showModal();
  }
  function promptLogin(){
    return new Promise(resolve=>{pendingLogin=resolve;show('login','导出素材需要登录，浏览器本地功能以及导出素材免费，当前编辑内容会保留。');});
  }
  dialog.addEventListener('cancel',event=>event.preventDefault());
  $('close').addEventListener('click',()=>{if(!submitting)dialog.close();});
  dialog.addEventListener('close',()=>{
    $('password').value='';$('confirm').value='';email.clear();
    const resolve=pendingLogin;pendingLogin=null;resolve?.(authenticated);
  });
  $('forgot').addEventListener('click',()=>setMode('resetPassword'));
  $('register').addEventListener('click',()=>setMode('register'));
  $('back').addEventListener('click',()=>setMode('login'));
  $('form').addEventListener('submit',async event=>{
    event.preventDefault();if(submitting)return;
    if(mode!=='login'&&$('password').value!==$('confirm').value){message('两次输入的密码不一致，请重新确认。');return;}
    const action=mode;submitting=true;$('submit').disabled=true;$('close').disabled=true;message('正在处理…');
    try{
      const data=await request('/api/account',{method:'POST',body:JSON.stringify({action,username:$('name').value,password:$('password').value,...(action==='register'?{...signupAgreement.proof(),inviteCode:$('invite').value.trim()}:{}),...(action!=='login'?email.proof():{})})});
      notifyAccountChange();
      if(action==='resetPassword'){
        await setUser(null);submitting=false;setMode('login');message(data.message||'密码已重置，请使用新密码登录。');
      }else{
        await setUser(data.user);authenticated=true;dialog.close();
      }
    }catch(error){message(error.message);}finally{submitting=false;$('submit').disabled=false;$('close').disabled=false;}
  });
  open.addEventListener('click',()=>{if(user)window.open('/?view=account&section=tasks','_blank','noopener');else show();});
  register.addEventListener('click',()=>show('register'));
  logout.addEventListener('click',async()=>{
    if(!beforeLogout())return;logout.disabled=true;
    try{await request('/api/account',{method:'POST',body:JSON.stringify({action:'logout'})});notifyAccountChange();await setUser(null);}
    catch(error){onError(error);}finally{logout.disabled=false;}
  });
  let refreshing=false;
  watchAccountChanges(async()=>{
    if(refreshing||submitting||!beforeLogout())return;refreshing=true;
    try{await refresh();}catch(error){onError(error);}finally{refreshing=false;}
  });
  return {refresh,show,promptLogin,setUser,get user(){return user;},export:authenticatedExport({readSession:async()=>(await request('/api/account')).user,promptLogin,onSession:setUser})};
}
