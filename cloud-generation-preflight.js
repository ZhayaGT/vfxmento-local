// One request per explicit generation attempt; no timers or idle polling.
export async function confirmCloudGeneration(kind='image',expectedUserId){
 let data;
 try{
  const response=await fetch('/api/account-cloud-space?preflight=1',{credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(8000)});
  if(!response.ok)return true;
  data=await response.json();
 }catch{return true;}
 if(expectedUserId&&data.userId!==expectedUserId)throw Error('账号已变化，本次未提交生成。');
 if(!data.enabled||!data.consent?.accepted||!(data.needsSpace??data.usedBytes>=data.limitBytes))return true;
 // Server-side daily claim deduplicates across tabs, browsers and devices.
 try{
  const response=await fetch('/api/account-cloud-space',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'overflow-notice',userId:data.userId}),signal:AbortSignal.timeout(8000)});
  if(!response.ok||!(await response.json()).showNotice)return true;
 }catch{return true;}
 return confirm('云空间不足，仍可继续生成。'+'图片免费临时保留 7 天、模型 3 天'+'，请及时下载；清理空间后可转存。继续生成？');
}
