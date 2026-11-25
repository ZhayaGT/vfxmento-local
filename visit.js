(() => {
  if (window.top !== window || document.documentElement.dataset.staticPreview==='true') return;
  let pending=false;
  async function record(){
    if(pending||document.visibilityState==='hidden'||document.prerendering)return;
    pending=true;
    try{
      await fetch('/api/visit',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(8000)});
    }catch{}finally{pending=false;}
  }
  record();
  // Visible tabs spanning midnight count for the new day. Focus and form
  // submission also pick up account changes without changing the account UI.
  setInterval(record,60000);
  window.addEventListener('pageshow',record);
  window.addEventListener('focus',record);
  document.addEventListener('visibilitychange',record);
  document.addEventListener('prerenderingchange',record);
  document.addEventListener('submit',()=>{setTimeout(record,1500);setTimeout(record,5000);},true);
})();
