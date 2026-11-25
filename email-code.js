// Keep a recent conflict visible if the proxy returns a generic rate limit.
// Cache only the submitted username/email in memory, never passwords or codes.
export function registrationErrorFeedback(now=Date.now){
  let previous;
  return (error,requestBody)=>{
    let body;try{body=JSON.parse(requestBody);}catch{return error;}
    if(!(body.action==='register'||body.action==='sendEmailCode'&&body.purpose==='register'))return error;
    const key=JSON.stringify([String(body.username||'').trim().normalize('NFC').toLowerCase(),String(body.email||'').trim().toLowerCase()]);
    if(previous&&(previous.key!==key||previous.expires<=now()))previous=null;
    const conflict=/用户名已被占用|账号已注册|邮箱已被绑定|邮箱已绑定|邮箱已绑定其他账号/.test(error.message);
    if(conflict)previous={key,message:error.message.split('此网络尝试次数较多')[0].trim(),expires:now()+900000};
    else if(error.status===429&&previous)error.message=previous.message+' '+error.message;
    return error;
  };
}

const commonDomains=['qq.com','foxmail.com','163.com','126.com','yeah.net','gmail.com','googlemail.com','outlook.com','hotmail.com','live.com','icloud.com','me.com','mac.com','yahoo.com','sina.com','sohu.com','aliyun.com','proton.me','protonmail.com'];
const invalidFormat='请输入格式正确的邮箱，例如 name@example.com。';

function hasEmailFormat(email){
  const [local,domain,...extra]=email.split('@');
  return !extra.length&&Boolean(local&&local.length<=64&&email.length<=254&&
    /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)&&!local.startsWith('.')&&!local.endsWith('.')&&!local.includes('..')&&
    domain?.includes('.')&&!/^\d+(\.\d+)+$/.test(domain)&&
    domain.split('.').every(label=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label)));
}

function oneDomainEdit(from,to){
  if(Math.abs(from.length-to.length)>1)return false;
  if(from.length>to.length)return oneDomainEdit(to,from);
  const index=Array.from(from).findIndex((character,index)=>character!==to[index]);
  if(index===-1)return from.length!==to.length;
  if(from.length!==to.length)return from.slice(index)===to.slice(index+1);
  return from.slice(index+1)===to.slice(index+1)||(
    from[index]===to[index+1]&&from[index+1]===to[index]&&from.slice(index+2)===to.slice(index+2));
}

export function emailDeliveryHint(value,purpose){
  const email=String(value||'').trim().toLowerCase();
  if(!email)return '';
  if(!hasEmailFormat(email))return invalidFormat;
  const domain=email.split('@')[1];
  if(domain==='icloud.com'||domain==='me.com'){
    return purpose==='reset'
      ?'Apple 邮箱可能拦截验证码。没收到时请检查“垃圾邮件”文件夹。'
      :'Apple 邮箱可能拦截验证码。没收到时请检查“垃圾邮件”文件夹，或换一个能收信的邮箱。';
  }
  if(commonDomains.includes(domain))return '';
  const suggestions=/^\d+\.qq\.com$/.test(domain)?['qq.com']:commonDomains.filter(candidate=>oneDomainEdit(domain,candidate));
  return suggestions.length?`请核对邮箱后缀，你是不是想填 ${suggestions.map(item=>'@'+item).join(' 或 ')}？`:'';
}

// One controller per form; never persist passwords or verification codes in storage.
export function emailCodeController({input,codeInput,button,request,purpose,username=()=>'',usernameInput,message}){
  let challenge=null,captcha=null,cooldown=0,timer;
  let box,answer,picture,deliveryHint;
  function updateDeliveryHint(){
    const text=emailDeliveryHint(input.value,purpose());
    if(!deliveryHint){
      if(!text||!input.ownerDocument)return;
      deliveryHint=input.ownerDocument.createElement('p');
      deliveryHint.id=input.id?`${input.id}-delivery-hint`:'site-auth-email-delivery-hint';
      deliveryHint.className='email-delivery-hint';
      deliveryHint.setAttribute('role','status');
      const describedBy=input.getAttribute('aria-describedby');
      input.setAttribute('aria-describedby',[describedBy,deliveryHint.id].filter(Boolean).join(' '));
      (input.closest?.('label')||input).after(deliveryHint);
    }
    if(deliveryHint.textContent!==text)deliveryHint.textContent=text;
  }
  function ensureImageCheck(){
    if(box)return;
    const doc=input.ownerDocument;
    box=doc.createElement('div');box.hidden=true;box.className='email-image-check';
    const label=doc.createElement('label');label.textContent='图形验证码（5 位数字）';
    answer=doc.createElement('input');answer.inputMode='numeric';answer.maxLength=5;answer.autocomplete='off';answer.setAttribute('aria-label','图形验证码，5 位数字');
    picture=doc.createElement('img');picture.alt='输入图中显示的 5 位数字';picture.width=200;picture.height=75;
    const refresh=doc.createElement('button');refresh.type='button';refresh.textContent='换一张';refresh.addEventListener('click',()=>send(true));
    label.append(answer);box.append(picture,label,refresh);button.parentElement.after(box);
  }
  const clear=()=>{challenge=null;captcha=null;codeInput.value='';if(box){answer.value='';box.hidden=true;}updateDeliveryHint();};
  input.addEventListener('input',clear);
  input.addEventListener('change',updateDeliveryHint);
  usernameInput?.addEventListener('input',clear);
  updateDeliveryHint();
  function render(){
    const seconds=Math.max(0,Math.ceil((cooldown-Date.now())/1000));
    button.disabled=seconds>0;button.textContent=seconds?`${seconds} 秒后重发`:'发送验证码';
    if(!seconds)clearInterval(timer);
  }
  function wait(seconds){
    cooldown=Date.now()+seconds*1000;clearInterval(timer);timer=setInterval(render,1000);render();
  }
  async function send(refreshOnly=false){
    updateDeliveryHint();
    if(cooldown>Date.now()){render();return;}
    if(purpose()==='register'&&usernameInput&&!usernameInput.reportValidity())return;
    if(!input.reportValidity())return;
    if(!hasEmailFormat(input.value.trim().toLowerCase())){message(invalidFormat);input.focus();return;}
    if(captcha&&!refreshOnly&&!/^\d{5}$/.test(answer.value.trim())){message('请输入图片中的 5 位数字，再点击发送验证码。');answer.focus();return;}
    button.disabled=true;message('正在发送验证码…');
    const email=input.value.trim().toLowerCase(),kind=purpose(),name=username();
    try{
      const result=await request('/api/account',{method:'POST',body:JSON.stringify({action:'sendEmailCode',email,purpose:kind,username:name,...(captcha&&!refreshOnly?{captchaId:captcha.id,captchaAnswer:answer.value.trim()}:{} )})});
      if(result.captchaRequired){ensureImageCheck();captcha=result.captcha;picture.src=captcha.image;answer.value='';box.hidden=false;button.disabled=false;message(result.message);answer.focus();return;}
      captcha=null;if(box){box.hidden=true;answer.value='';}
      codeInput.value='';
      challenge={id:result.challengeId,email,purpose:kind,username:name};
      wait(result.retryAfter);message(result.message);
    }catch(error){
      if(error.status===429&&Number.isFinite(error.retryAfter)&&error.retryAfter>0)wait(error.retryAfter);
      else button.disabled=false;
      message(error.message);
    }
  }
  button.addEventListener('click',()=>send());
  return {clear,proof(){
    if(!challenge||challenge.email!==input.value.trim().toLowerCase()||challenge.purpose!==purpose()||challenge.username!==username())throw new Error('请先为当前邮箱和账号获取验证码。');
    return {email:input.value.trim(),emailCode:codeInput.value.trim(),challengeId:challenge.id};
  }};
}
