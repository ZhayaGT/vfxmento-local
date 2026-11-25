/* Shared color-lab wheel for existing color inputs, including dynamically created
   stops and effect groups. Keep their input/change contracts and stored HEX values. */
(() => {
  if(window.vfxColorPicker)return;
  const style=document.createElement('style');
  style.textContent=`
  .vfx-picker{position:fixed;z-index:2147483000;width:268px;max-width:calc(100vw - 16px);padding:16px;border:1px solid #354557;border-radius:12px;background:#182534;color:#e6edf5;box-shadow:0 14px 45px #0009;font:12px/1.5 system-ui,sans-serif;box-sizing:border-box}
  .vfx-picker[hidden]{display:none!important}.vfx-picker *{box-sizing:border-box}
  .vfx-picker-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:10px}
  .vfx-picker-head strong{font-size:13px}.vfx-picker button{cursor:pointer;color:#e6edf5;background:#101a27;border:1px solid #354557;border-radius:6px;font:inherit}
  .vfx-picker .vfx-picker-head>.vfx-picker-close{position:static;inset:auto;display:grid;place-items:center;flex:0 0 32px;width:32px;min-width:32px;height:32px;min-height:32px;max-height:32px;margin:0;padding:0;line-height:1;font-size:20px;text-align:center}.vfx-picker-wheel{display:block;width:184px;height:184px;margin:auto;touch-action:none;border-radius:50%;outline-offset:4px}
  .vfx-picker-code{display:flex;justify-content:center;align-items:center;gap:8px;margin:14px 0}
  .vfx-picker-swatch{width:26px;height:26px;border:1px solid #43566a;border-radius:5px;background:var(--picked)}
  .vfx-picker input.vfx-picker-hex{width:110px;height:30px;text-align:center;border:1px solid #354557;border-radius:6px;background:#0e1825;color:#e6edf5;font:12px ui-monospace,monospace;padding:3px}
  .vfx-picker input[aria-invalid=true]{border-color:#ff7575}.vfx-picker-value{display:flex;align-items:center;gap:9px;margin:0;color:#b1c2d5}
  .vfx-picker input.vfx-picker-range{width:100%;min-width:0;flex:1;accent-color:#d4ff68;cursor:pointer}.vfx-picker output{min-width:34px;text-align:right;color:#d4ff68}
  .vfx-picker-help{margin:10px 0 0;color:#8e9eb2;font-size:11px}.vfx-picker:focus-visible,.vfx-picker :focus-visible{outline:2px solid #d4ff68}
  .vfx-palette-tools{min-width:0;font:12px/1.5 system-ui,sans-serif}
  .vfx-picker .vfx-palette-tools{margin-top:12px;padding-top:10px;border-top:1px solid #354557}
  .vfx-palette-actions,.vfx-palette-swatches{display:flex;gap:6px;flex-wrap:wrap}
  .vfx-palette-tools button{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 6px;margin:0;border:1px solid #77889b;border-radius:5px;background:transparent;color:inherit;cursor:pointer;font:inherit}
  .vfx-palette-tools button:disabled{opacity:.45;cursor:not-allowed}
  .vfx-palette-tools svg{width:16px;height:16px;pointer-events:none}
  .vfx-palette-swatches{max-height:94px;overflow:auto;margin-top:8px}
  .vfx-palette-swatches:empty{display:none}
  .vfx-palette-tools button.vfx-palette-chip{width:26px;min-width:26px;height:26px;padding:0;background:var(--swatch)}
  .vfx-palette-tools output{display:block;text-align:left;color:inherit;min-width:0;overflow-wrap:anywhere}
  .vfx-palette-tools output:not(:empty){margin-top:6px}
  `;
  document.head.append(style);
  const panel=document.createElement('section');panel.className='vfx-picker';panel.hidden=true;
  panel.setAttribute('role','dialog');panel.setAttribute('aria-label','色彩选择');
  panel.innerHTML='<div class="vfx-picker-head"><strong>色彩选择</strong><button type="button" class="vfx-picker-close" aria-label="关闭色彩选择">×</button></div><canvas class="vfx-picker-wheel" width="368" height="368" tabindex="0" role="group" aria-label="色轮：左右调整色相，上下调整饱和度"></canvas><div class="vfx-picker-code"><span class="vfx-picker-swatch" aria-hidden="true"></span><input class="vfx-picker-hex" aria-label="HEX 色值" maxlength="7" spellcheck="false"></div><label class="vfx-picker-value">明度<input class="vfx-picker-range" type="range" min="0" max="100" step="1" aria-label="明度"><output></output></label><p class="vfx-picker-help">拖动色轮选色，也可直接输入色值</p>';
  let target=null,anchor=null,h=0,s=1,v=1,dirty=false,pointer=null,dialogHost=null;
  const wheel=panel.querySelector('canvas'),ctx=wheel.getContext('2d'),hex=panel.querySelector('.vfx-picker-hex'),range=panel.querySelector('input[type=range]'),output=panel.querySelector('output');
  const storageKey='vfx.saved-colors.v1';
  const paletteChange='vfx-saved-colors-change';
  const validColor=value=>typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value);
  const colorSetter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;
  function readColors(){
    try{
      const colors=JSON.parse(localStorage.getItem(storageKey));
      return Array.isArray(colors)?[...new Set(colors.filter(validColor).map(color=>color.toLowerCase()))]:[];
    }catch{return [];}
  }
  function paletteTools(container,{getColor,applyColor,onLayout=()=>{}}){
    const tools=document.createElement('div');
    tools.className='vfx-palette-tools';
    tools.innerHTML='<div class="vfx-palette-actions"><button type="button" aria-label="屏幕吸色" title="屏幕吸色"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 22 1-1h3l9-9M3 21v-3l9-9m2.5-3.5 3 3m-6.04-.04 4.08 4.08a1 1 0 0 0 1.42 0l4.5-4.5a2.89 2.89 0 0 0-4.09-4.08l-4.5 4.5a1 1 0 0 0 0 1.41"/></svg></button><button type="button" aria-label="收藏当前色" title="收藏当前色"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div><div class="vfx-palette-swatches" role="group" aria-label="收藏色"></div><output role="status"></output>';
    container.append(tools);
    const [pick,save]=tools.querySelectorAll('button');
    const swatches=tools.querySelector('.vfx-palette-swatches');
    const status=tools.querySelector('output');
    let request=null;
    pick.disabled=!window.isSecureContext||typeof window.EyeDropper!=='function';
    if(pick.disabled)pick.title='屏幕吸色需要支持此功能的桌面浏览器';
    function announce(text){status.textContent=text;onLayout();}
    function renderColors(){
      swatches.replaceChildren(...readColors().map(color=>{
        const chip=document.createElement('button');
        chip.type='button';chip.className='vfx-palette-chip';chip.title=color.toUpperCase();
        chip.setAttribute('aria-label','应用收藏色 '+chip.title);
        chip.style.setProperty('--swatch',color);
        chip.addEventListener('click',()=>{applyColor(color);announce('');});
        return chip;
      }));
      onLayout();
    }
    pick.addEventListener('click',async()=>{
      if(request)return;
      const controller=new AbortController();
      request=controller;
      try{
        const result=await new window.EyeDropper().open({signal:controller.signal});
        if(!controller.signal.aborted&&validColor(result.sRGBHex)){
          applyColor(result.sRGBHex.toLowerCase());
          announce('');
        }
      }catch(error){
        if(!controller.signal.aborted&&error.name!=='AbortError')announce('无法启动屏幕吸色，可直接输入 HEX 色值。');
      }finally{if(request===controller)request=null;}
    });
    save.addEventListener('click',()=>{
      const value=getColor();
      if(!validColor(value))return;
      const color=value.toLowerCase(),colors=readColors();
      if(colors.includes(color)){announce('已在收藏色板中');return;}
      try{
        localStorage.setItem(storageKey,JSON.stringify([color,...colors]));
        dispatchEvent(new Event(paletteChange));
        announce('已收藏 '+color.toUpperCase());
      }catch{announce('浏览器无法保存收藏色。');}
    });
    addEventListener(paletteChange,renderColors);
    addEventListener('storage',event=>{if(event.key===storageKey||event.key===null)renderColors();});
    renderColors();
    return {
      clear(){announce('');},
      cancel(){if(!request)return false;request.abort();request=null;return true;},
    };
  }
  const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
  function rgb(h,s,v){const f=n=>{const k=(n+h/60)%6;return Math.round(255*v*(1-s*Math.max(0,Math.min(k,4-k,1))));};return[f(5),f(3),f(1)];}
  function toHex(){return '#'+rgb(h,s,v).map(c=>c.toString(16).padStart(2,'0')).join('');}
  function fromHex(value){const c=value.slice(1).match(/../g).map(x=>parseInt(x,16)/255),max=Math.max(...c),min=Math.min(...c),d=max-min;
    v=max;if(max>0)s=d/max; // Preserve hue/saturation while passing through black.
    if(d>0)h=((max===c[0]?(c[1]-c[2])/d:max===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4)*60+360)%360;
  }
  const wheelImage=ctx.createImageData(368,368);
  let paintedValue=null;
  function paint(){
    const n=368,r=183;
    if(paintedValue!==v)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const dx=x-183.5,dy=y-183.5,sat=Math.hypot(dx,dy)/r,i=(y*n+x)*4;
      const color=rgb((Math.atan2(dy,dx)*180/Math.PI+90+360)%360,clamp(sat),v);
      wheelImage.data.set([...color,Math.round(clamp((1-sat)*r)*255)],i);
    }
    paintedValue=v;
    ctx.putImageData(wheelImage,0,0);
    const a=(h-90)*Math.PI/180,x=183.5+Math.cos(a)*s*178,y=183.5+Math.sin(a)*s*178;
    ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.strokeStyle='#0009';ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke();
    const color=toHex();panel.style.setProperty('--picked',color);hex.value=color.toUpperCase();hex.removeAttribute('aria-invalid');range.value=Math.round(v*100);output.textContent=range.value+'%';
  }
  function emit(commit=false){
    if(!target)return;
    const color=toHex();if(target.value.toLowerCase()!==color){colorSetter.call(target,color);dirty=true;target.dispatchEvent(new Event('input',{bubbles:true}));}
    if(commit&&dirty){const t=target;dirty=false;t.dispatchEvent(new Event('change',{bubbles:true}));}
  }
  function close(focus=false){tools.cancel();dialogHost?.removeEventListener('close',onDialogClose);dialogHost=null;const t=target;emit(true);target=null;panel.hidden=true;pointer=null;if(focus&&t?.isConnected)t.focus({preventScroll:true});}
  function onDialogClose(){close();}
  function position(){
    const r=anchor||{left:8,top:8,bottom:8},w=panel.offsetWidth,height=panel.offsetHeight;
    const left=clamp(r.left,8,Math.max(8,innerWidth-w-8));
    const top=r.bottom+8+height<=innerHeight?r.bottom+8:Math.max(8,Math.min(r.top-height-8,innerHeight-height-8));
    panel.style.left=left+'px';panel.style.top=top+'px';panel.style.maxHeight=(innerHeight-16)+'px';panel.style.overflowY='auto';
  }
  function open(input){
    if(input.matches(':disabled'))return;
    if(target===input&&!panel.hidden)return;
    close();target=input;dirty=false;anchor=input.getBoundingClientRect();h=0;s=0;fromHex(input.value||'#ffffff');
    // A body child is inert and painted behind showModal(), regardless of z-index.
    dialogHost=input.closest('dialog[open]');const host=dialogHost||document.body;
    if(panel.parentElement!==host)host.append(panel);dialogHost?.addEventListener('close',onDialogClose);tools.clear();panel.hidden=false;paint();position();wheel.focus({preventScroll:true});
  }
  function point(e){const r=wheel.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
    h=(Math.atan2(dy,dx)*180/Math.PI+90+360)%360;s=clamp(Math.hypot(dx,dy)*2);paint();emit();}
  wheel.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();pointer=e.pointerId;wheel.setPointerCapture(pointer);point(e);});
  wheel.addEventListener('pointermove',e=>{if(pointer===e.pointerId)point(e);});
  const end=e=>{if(pointer!==e.pointerId)return;pointer=null;emit(true);};wheel.addEventListener('pointerup',end);wheel.addEventListener('pointercancel',end);
  wheel.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();const step=e.shiftKey?10:1;
    if(e.key==='ArrowLeft')h=(h-step+360)%360;if(e.key==='ArrowRight')h=(h+step)%360;
    if(e.key==='ArrowUp')s=clamp(s+step/100);if(e.key==='ArrowDown')s=clamp(s-step/100);paint();emit(true);});
  range.addEventListener('input',()=>{v=Number(range.value)/100;paint();emit();});range.addEventListener('change',()=>emit(true));
  hex.addEventListener('input',()=>{const value=hex.value.trim();if(!/^#?[a-f\d]{6}$/i.test(value)){hex.setAttribute('aria-invalid','true');return;}
    fromHex(value.startsWith('#')?value:'#'+value);paint();emit();});
  hex.addEventListener('change',()=>{if(hex.hasAttribute('aria-invalid'))paint();emit(true);});
  const tools=paletteTools(panel,{
    getColor:toHex,
    applyColor:color=>{if(target){fromHex(color);paint();emit(true);}},
    onLayout:()=>{if(!panel.hidden)position();},
  });
  for(const container of document.querySelectorAll('[data-vfx-palette-for]')){
    const input=document.getElementById(container.dataset.vfxPaletteFor);
    if(input?.type==='color')paletteTools(container,{
      getColor:()=>input.value,
      applyColor:color=>{
        if(input.value===color)return;
        colorSetter.call(input,color);
        input.dispatchEvent(new Event('input',{bubbles:true}));
        input.dispatchEvent(new Event('change',{bubbles:true}));
      },
    });
  }
  panel.querySelector('.vfx-picker-close').addEventListener('click',()=>close(true));
  document.addEventListener('click',e=>{const input=e.target.closest?.('input[type="color"]');if(input){e.preventDefault();open(input);}},true);
  document.addEventListener('keydown',e=>{if(!panel.hidden&&e.key==='Escape'){e.preventDefault();e.stopPropagation();if(!tools.cancel())close(true);return;}
    if(e.target.matches?.('input[type="color"]')&&['Enter',' '].includes(e.key)){e.preventDefault();open(e.target);}
    if(!panel.hidden&&e.key==='Tab'){const all=[...panel.querySelectorAll('button:not(:disabled),input,canvas')],i=all.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();all.at(-1).focus();}else if(!e.shiftKey&&i===all.length-1){e.preventDefault();all[0].focus();}}
  },true);
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&e.target!==target)close();},true);
  addEventListener('resize',()=>{if(!panel.hidden)position();});
  // Existing color-lab groups rebuild on input. Keep the detached input's handler
  // alive until commit, so dragging remains continuous through those rebuilds.
  window.vfxColorPicker={open,close};
})();
