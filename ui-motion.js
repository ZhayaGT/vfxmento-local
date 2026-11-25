// Shared motion contract: only motion properties; never theme, content or API calls.
export const MOTION_STANDARD=Object.freeze({press:80,release:140,enter:180,dialogIn:240,dialogOut:180,fold:220,popoverIn:180,popoverOut:130,easing:'cubic-bezier(.2,.7,.3,1)'});
export function createMotionController({root=document,dialogs='',folds='',reopen=[],form='',press='',hover='',popover='',preferenceEvent='ui-motion-preference'}={}){
  const html=root.documentElement;
  const reduce=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  let enabled=new URL(globalThis.location?.href||'http://localhost/').searchParams.get('motion')!=='off';
  const running=new Map(),detailsState=new WeakMap();
  const ease=MOTION_STANDARD.easing;
  for(const [key,value] of Object.entries(MOTION_STANDARD))html.style.setProperty('--ui-motion-'+key,typeof value==='number'?value+'ms':value);
  if(!root.querySelector('link[data-ui-motion-styles]')){const link=root.createElement('link');link.rel='stylesheet';link.href=new URL('./ui-motion.css',import.meta.url).href;link.dataset.uiMotionStyles='true';root.head.append(link);}
  const bindings=[[press,'data-ui-motion-press'],[hover,'data-ui-motion-feedback'],[popover,'data-ui-motion-popover']].filter(([selector])=>selector);
  const decorate=node=>{if(!node.querySelectorAll)return;for(const [selector,attribute] of bindings){if(node.matches?.(selector))node.setAttribute(attribute,'');for(const el of node.querySelectorAll(selector))el.setAttribute(attribute,'');}};
  decorate(root);
  new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)decorate(node);}).observe(root.body,{subtree:true,childList:true});
  const canAnimate=()=>enabled&&!reduce?.matches;
  html.dataset.uiMotion=enabled?'on':'off';
  function cancel(el){const entry=running.get(el);if(entry){running.delete(el);entry.animation.cancel();}}
  function play(el,frames,duration,finish=()=>{}){
    cancel(el);
    if(!canAnimate()||!el?.animate){finish();return;}
    const animation=el.animate(frames,{duration,easing:ease});
    const entry={animation,finish};running.set(el,entry);
    animation.onfinish=()=>{if(running.get(el)!==entry)return;running.delete(el);finish();};
    animation.oncancel=()=>{if(running.get(el)===entry)running.delete(el);};
  }
  function settle(){for(const [el,entry] of [...running]){cancel(el);entry.finish();}}
  root.addEventListener(preferenceEvent,event=>{enabled=event.detail===true;html.dataset.uiMotion=enabled?'on':'off';if(!enabled)settle();});
  reduce?.addEventListener('change',()=>{if(reduce.matches)settle();});
  const enter=el=>{if(el&&!el.hidden&&canAnimate())play(el,[{opacity:.25,translate:'0 4px'},{opacity:1,translate:'0 0'}],MOTION_STANDARD.enter);};
  const cleanupDialog=dialog=>{delete dialog.dataset.uiMotionOpening;delete dialog.dataset.uiMotionClosing;};
  function closeDialog(dialog){
    if(!dialog?.open||dialog.dataset.uiMotionClosing)return;
    if(!canAnimate()){dialog.close();return;}
    const start={opacity:getComputedStyle(dialog).opacity,translate:getComputedStyle(dialog).translate,scale:getComputedStyle(dialog).scale};
    delete dialog.dataset.uiMotionOpening;dialog.dataset.uiMotionClosing='true';
    play(dialog,[start,{opacity:0,translate:'0 6px',scale:'.99'}],MOTION_STANDARD.dialogOut,()=>{cleanupDialog(dialog);if(dialog.open)dialog.close();});
  }
  function openDialog(dialog){
    const start=dialog.dataset.uiMotionClosing?{opacity:getComputedStyle(dialog).opacity,translate:getComputedStyle(dialog).translate,scale:getComputedStyle(dialog).scale}:{opacity:0,translate:'0 10px',scale:'.985'};
    cleanupDialog(dialog);
    if(!canAnimate())return;
    dialog.dataset.uiMotionOpening='true';
    play(dialog,[start,{opacity:1,translate:'0 0',scale:'1'}],MOTION_STANDARD.dialogIn,()=>cleanupDialog(dialog));
  }
  for(const dialog of dialogs?root.querySelectorAll(dialogs):[]){
    dialog.setAttribute('data-ui-motion-dialog','');
    new MutationObserver(()=>{if(dialog.open){if(!dialog.dataset.uiMotionClosing)openDialog(dialog);}else{cancel(dialog);cleanupDialog(dialog);}}).observe(dialog,{attributes:true,attributeFilter:['open']});
    dialog.addEventListener('close',()=>{cancel(dialog);cleanupDialog(dialog);});
    // Registered after existing handlers: an explicitly prohibited Esc close
    // (account dialog) must stay prohibited.
    dialog.addEventListener('cancel',event=>{if(event.defaultPrevented||!canAnimate())return;event.preventDefault();closeDialog(dialog);});
  }
  root.addEventListener('click',event=>{
    for(const [selector,target] of reopen){const trigger=event.target.closest?.(selector),dialog=root.querySelector(target);if(trigger&&dialog?.open&&dialog.dataset.uiMotionClosing)openDialog(dialog);}
  },true);
  function resizeDialog(dialog,before){
    if(!dialog?.open||!canAnimate()||!before)return;
    if(dialog.dataset.uiMotionOpening||dialog.dataset.uiMotionClosing)return;
    cancel(dialog);
    const after=dialog.getBoundingClientRect().height;
    if(Math.abs(after-before)>1)play(dialog,[{height:before+'px'},{height:after+'px'}],MOTION_STANDARD.fold);
    if(form)enter(root.querySelector(form));
  }
  root.addEventListener('click',event=>{
    if(event.defaultPrevented||!canAnimate())return;
    const summary=event.target.closest?.('summary');
    const details=summary?.parentElement;
    if(!(folds&&details?.matches(folds)))return;
    if(event.target.closest('a,button,input,select'))return;
    event.preventDefault();
    const want=!(detailsState.get(details)?.want??details.open);
    const before=details.getBoundingClientRect().height;
    cancel(details);
    details.open=want;
    const after=details.getBoundingClientRect().height;
    // Keep content present while its visible area closes. Native open state is
    // committed at the end; repeated activation reverses from the current size.
    if(!want)details.open=true;
    const state={want};detailsState.set(details,state);
    play(details,[{height:before+'px',overflow:'hidden'},{height:after+'px',overflow:'hidden'}],MOTION_STANDARD.fold,()=>{
      if(detailsState.get(details)!==state)return;
      details.open=want;detailsState.delete(details);
    });
  });
  return {enter,closeDialog,resizeDialog};
}
