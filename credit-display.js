export const creditNumber=value=>Number(value||0).toLocaleString('en-US',{maximumFractionDigits:3});
export function creditBreakdownText(split){
  if(!split)return '';
  return [['paid','付费'],['free','赠送'],['legacy','历史待核对']].filter(([key])=>Number(split[key])!==0&&Number.isFinite(Number(split[key]))).map(([key,label])=>`${label} ${creditNumber(split[key])}`).join(' · ');
}
export function walletBreakdownText(wallet){
  if(wallet?.creditBalanceVersion!==1)return '积分分类正在核对';
  return `付费积分 ${creditNumber(wallet.paidBalance)}（限期 ${creditNumber(wallet.paidExpiringBalance)} / 长期 ${creditNumber(wallet.paidPermanentBalance??wallet.paidBalance)}） · 赠送积分 ${creditNumber(wallet.freeBalance)}`+(wallet.legacyBalance?` · 历史待核对 ${creditNumber(wallet.legacyBalance)}`:'')+(wallet.paidExpirations?.length?' · 到期明细：'+wallet.paidExpirations.map(l=>`${creditNumber(l.points)} 积分 / ${new Date(l.expiresAt).toLocaleString('zh-CN',{hour12:false})}`).join('；'):'');
}
export function renderCreditBreakdown(container,wallet,{showExpiry=false}={}){
  if(!container)return;
  container.replaceChildren();
  if(wallet?.creditBalanceVersion!==1){container.textContent='积分分类正在核对';return;}
  for(const [label,amount] of [['会员积分',wallet.paidExpiringBalance||0],['充值积分',wallet.paidPermanentBalance??wallet.paidBalance],['赠送积分',wallet.freeBalance]]){
    const item=document.createElement('span'),value=document.createElement('strong');
    item.append(label);value.textContent=creditNumber(amount);item.append(value);container.append(item);
    if(showExpiry&&label==='会员积分'&&wallet.paidExpirations?.length){
      item.className='credit-member-line';
      const dates=new Map();for(const lot of wallet.paidExpirations)dates.set(lot.expiresAt,(dates.get(lot.expiresAt)||0)+lot.points);
      for(const [at,points] of [...dates].sort((a,b)=>a[0]-b[0])){
        const time=document.createElement('time');time.dateTime=new Date(at).toISOString();
        time.textContent=(dates.size>1?creditNumber(points)+' 积分 · ':'')+new Date(at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})+' 到期';item.append(time);
      }
    }
  }
  if(wallet.legacyBalance){const note=document.createElement('small');note.className='credit-legacy-note';note.textContent=`历史待核对：${creditNumber(wallet.legacyBalance)} 积分（已计入总积分，可正常消费）`;container.append(note);}

}
