/* Organize existing actions; never replace their authorization, confirmation or persistence. */
(()=>{
 function boot(){
  // Keep workshop file, cloud and sharing actions directly accessible.
  if(document.querySelector('.model-actions,.workshop-toolbar'))return;
  const host=document.querySelector('.toolbar-actions,.model-actions .header-actions');
  if(!host||!HTMLElement.prototype.showPopover)return;
  const texture=!!document.querySelector('.workshop-toolbar');
  const main=document.querySelector(texture?'#btn-export':'#open-export');
  if(!main)return;
  const menus=[];
  function create(label){
   const trigger=document.createElement('button'),menu=document.createElement('div');
   trigger.type='button';trigger.className='workspace-menu-trigger';trigger.textContent=label+' ⌄';
   menu.id='workspace-'+(label==='文件'?'file':'save')+'-menu';menu.className='workspace-menu';menu.setAttribute('popover','auto');menu.setAttribute('role','menu');menu.setAttribute('aria-label',label);
   trigger.setAttribute('popovertarget',menu.id);trigger.setAttribute('aria-haspopup','menu');trigger.setAttribute('aria-controls',menu.id);trigger.setAttribute('aria-expanded','false');
   host.insertBefore(trigger,main);document.body.append(menu);
   const position=()=>{const r=trigger.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(innerWidth-238,r.right-228))+'px';menu.style.top=Math.min(r.bottom+6,innerHeight-menu.offsetHeight-8)+'px';};
   menu.addEventListener('toggle',e=>{const open=e.newState==='open';trigger.setAttribute('aria-expanded',String(open));if(open)position();});
   menu.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('button').disabled)menu.hidePopover();});
   trigger.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();if(!menu.matches(':popover-open'))menu.showPopover();position();menu.querySelector('button:not([disabled]):not([hidden])')?.focus();}});
   menu.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();menu.hidePopover();trigger.focus();}else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();const nodes=[...menu.querySelectorAll('button')].filter(n=>!n.hidden&&!n.disabled&&n.getClientRects().length),i=nodes.indexOf(document.activeElement);nodes[e.key==='Home'?0:e.key==='End'?nodes.length-1:(i+(e.key==='ArrowDown'?1:nodes.length-1))%nodes.length]?.focus();}});
   menus.push(menu);return {trigger,menu};
  }
  const file=create('文件'),save=create('保存');
  const roots=[host,file.menu,save.menu];
  function move(selector,target,label){for(const root of roots)for(const button of root.querySelectorAll(selector)){button.dataset.workspaceAction='';button.setAttribute('role','menuitem');if(label&&button.textContent!==label)button.textContent=label;if(button.parentElement!==target)target.append(button);}}
  function organize(){
   move('#btn-load,#load-project',file.menu,'打开本地工程');
   move('#btn-share',file.menu);
   move('.cloud-project-entry:not([data-cloud-project])',file.menu);
   move('#btn-save,#save-project',save.menu,'下载工程文件');
   move('[data-cloud-project],#btn-cloud-presets',save.menu);
   // Preserve the real cloud status node and all live updates.
   if(texture){const status=roots.map(root=>root.querySelector('.cloud-current-status')).find(Boolean),title=document.querySelector('.workshop-title');if(status&&title)title.after(status);}
   for(const entry of [file,save])entry.trigger.hidden=!entry.menu.querySelector('button:not([hidden])');
  }
  organize();const observer=new MutationObserver(organize);for(const root of roots)observer.observe(root,{childList:true,subtree:true});
  addEventListener('resize',()=>menus.forEach(m=>{if(m.matches(':popover-open'))m.hidePopover();}));
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
/* Contextual help for the texture and model editors. It never handles editor shortcuts. */
(()=>{
 if(globalThis.VfxWorkshopHints)return;
 const entry=(selector,text,keys='',scope='')=>({selector,text,keys,scope});
 const common=[
  entry('#btn-undo,#undo','撤销上一步编辑。','Ctrl+Z'),
  entry('#btn-redo,#redo','恢复最近一次撤销的编辑。','Ctrl+Shift+Z'),
  entry('#btn-quick-save,#quick-save-project','将当前完整工程保存到账号云端；首次保存会创建新存档。','Ctrl+S','独立工坊；需要登录并启用云存储。'),
  entry('#btn-save,#save-project','下载可继续编辑的本地工程副本，便于备份或在其他设备导入。'),
  entry('#btn-load,#load-project','从本机导入已保存的工程文件。载入后作为独立工程，不覆盖原云存档。'),
  entry('#texture-local-project>summary,#local-project-menu>summary','展开本地工程的导入和保存操作。'),
  entry('[data-cloud-project]','打开当前账号的云端存档，管理工程、另存副本和分享。'),
  entry('.cloud-project-entry:not([data-cloud-project])','开始一个空白工程；有未保存修改时会先提示。'),
  entry('#btn-help,#help','打开快速上手说明；可继续查看完整功能文档。'),
  entry('#btn-cloud-presets','查看当前账号的云端存档和历史存档。'),
  entry('#btn-share','保存当前工程并生成分享链接，可在云端存档中取消分享。'),
  entry('.cloud-project-close','关闭云端存档窗口，返回当前工程。','Esc'),
  entry('#btn-export,#open-export','选择导出格式，把当前作品用于引擎或其他软件。'),
  entry('.parameter-group-drag,.model-parameter-drag','拖动调整参数分组顺序，排序会随个人使用习惯保存。','↑ / ↓；Esc','分组手柄聚焦后用方向键移动；Esc 取消正在进行的拖动。')
 ];
 const texture=[
  entry('#btn-duplicate','复制当前选中的图层。','Ctrl+D'),
  entry('#btn-del-layer,#btn-remove,#layer-list .del','删除图层，误删后可以撤销。','Delete','快捷键作用于当前选中的图层。'),
  entry('#layer-list .layer-rename,#layer-list .layer-name-line b','修改图层名称，便于区分素材和效果。','F2','图层列表聚焦后生效；双击名称也可修改。'),
  entry('#btn-play','播放或暂停画布动画、序列图预览。','Space'),
  entry('#btn-fit','让完整画布适应预览区域，并重新居中。'),
  entry('#btn-depth','选择工程的灰度位深。高位深能保留更多灰度层级，应用前会检查当前效果是否支持。'),
  entry('#btn-tile','平铺显示贴图，检查相邻边缘是否能连续衔接。'),
  entry('#btn-guides','设置预览辅助线，帮助对齐构图。辅助线不进入导出图片。'),
  entry('[data-layer-transform="select"]','选择图层，直接查看和调整它的参数。','1'),
  entry('[data-layer-transform="translate"]','在预览中拖动手柄移动图层。','2','Esc 取消当前拖动。'),
  entry('[data-layer-transform="rotate"]','在预览中拖动手柄旋转图层。','3','Esc 取消当前拖动。'),
  entry('[data-layer-transform="scale"]','在预览中拖动手柄缩放图层。','4','Esc 取消当前拖动。'),
  entry('.brush-tool-btn','在当前图片图层上绘制、擦除或涂抹像素。','[ / ]；Esc','绘画工具启用后：[ / ] 调整笔刷大小，Esc 退出绘画工具。'),
  entry('.sequence-viewer-transport button:nth-of-type(1)','查看上一帧。','←','进入序列图预览后生效。'),
  entry('.sequence-viewer-transport button:nth-of-type(2)','播放或暂停序列图预览。','Space','进入序列图预览后生效。'),
  entry('.sequence-viewer-transport button:nth-of-type(3)','查看下一帧。','→','进入序列图预览后生效。'),
  entry('.sequence-viewer-transport button:nth-of-type(4),.sequence-preview-badge button','退出序列图预览，返回完整序列图。','Esc','序列图预览中生效。'),
  entry('#help-close','关闭快速上手说明。','Esc')
 ];
 const model=[
  entry('#duplicate','复制当前选中的模型或图层。','Ctrl+D'),
  entry('#delete-layer','删除当前选中的模型图层，误删后可以撤销。','Delete','网格选区的删除操作以当前编辑级别为准。'),
  entry('#fit-model','将当前模型完整放入视野。','F'),
  entry('#scene-ground','显示或隐藏预览地面，便于检查模型根部。地面不进入模型导出。','G'),
  entry('[data-scope="transform"][data-key]',node=>{const key=node.dataset.key,label=node.getAttribute('aria-label')||'';return label+'：'+(key.startsWith('rotation')?'围绕图层轴心旋转整个模型，不弯曲模型本身。':key.startsWith('scale')?'沿对应轴缩放整个图层；1 倍保持原尺寸。':'沿对应场景轴移动整个图层，不改变模型本身的造型。');}),
  entry('[data-scope="pivot"][data-key]','调整图层旋转、缩放的轴心位置；模型保持原位。'),
  entry('[data-scope="uv"][data-key]',node=>({offsetU:'在 UV 空间水平移动贴图坐标，不移动模型。',offsetV:'在 UV 空间竖直移动贴图坐标，不移动模型。',scaleU:'缩放 UV 的水平范围；大于 1 时覆盖更多贴图周期，不改变模型宽度。',scaleV:'缩放 UV 的竖直范围；大于 1 时覆盖更多贴图周期，不改变模型高度。',rotation:'围绕 UV 中心旋转贴图坐标，不旋转模型本身。',flipU:'左右翻转 UV，让贴图水平方向镜像。',flipV:'上下翻转 UV，让贴图竖直方向镜像。'}[node.dataset.key]||'调整当前 UV 通道的贴图坐标，不改变模型形状。')),
  entry('[data-uv-channel-select]','选择要查看和编辑的 UV 通道。UV0 通常用于主贴图，额外通道可提供独立的溶解或其他取样坐标。'),
  entry('[data-uv-channel-add]','复制当前通道的 UV 坐标，创建可独立编辑的新通道。'),
  entry('[data-uv-channel-remove]','删除当前额外 UV 通道，可撤销恢复。UV0 是必须保留的主通道。'),
  entry('[data-uv-projection-type]','选择如何把模型表面投射到 UV 空间；可预览映射框，确认后点击重新映射应用到当前通道。'),
  entry('[data-uv-projection-axis]','选择 UV 投射的方向；改变方向会改变贴图展开的朝向和接缝。'),
  entry('[data-uv-project]','用当前映射方式和映射框重新生成所选通道的 UV；会替换该通道已有的展开，可撤销。'),
  entry('[data-uv-cage-preview]','显示用于 UV 投射的 3D 映射框，便于检查投射范围；辅助框不进入模型导出。'),
  entry('[data-uv-cage-auto]','自动用模型范围适配映射框；关闭后可自行调整映射框的中心、角度和尺寸。'),
  entry('[data-uv-cage]','调整 UV 投射框的中心、角度或尺寸，改变贴图如何包裹模型；不移动模型顶点。'),
  entry('[data-modifier-path]','选择来源样条中的具体曲线，决定沿哪条路径运动；多条曲线时需要明确选择。'),
  entry('[data-transform-tool="select"]','选择模型或当前编辑对象。','Q','按住 Shift 临时框选追加，Alt 临时框选减选。'),
  entry('[data-transform-tool="box"]','拖动框选当前编辑对象。Shift 追加选择，Alt 减去选择。'),
  entry('[data-transform-tool="translate"]',node=>(node.getAttribute('aria-label')||'移动选中对象')+'；拖动视口中的操作手柄。','W','Esc 取消当前拖动。'),
  entry('[data-transform-tool="rotate"]',node=>(node.getAttribute('aria-label')||'旋转选中对象')+'；拖动视口中的旋转手柄。','E','Esc 取消当前拖动。'),
  entry('[data-transform-tool="scale"]',node=>(node.getAttribute('aria-label')||'缩放选中对象')+'；拖动视口中的缩放手柄。','R','Esc 取消当前拖动。'),
  entry('[data-mesh-level="vertex"]','切换到顶点选择，编辑网格上的点。','1','网格编辑中生效。'),
  entry('[data-mesh-level="edge"]','切换到边选择，编辑顶点之间的连线。','2','网格编辑中生效。'),
  entry('[data-mesh-level="face"]','切换到面选择，编辑模型表面。','3','网格编辑中生效。'),
  entry('[data-mesh-level="element"]','切换到元素选择，选择连在一起的整块网格。','4','网格编辑中生效。'),
  entry('[data-shape-action="remove"]','移除当前选中的曲线控制点。','Delete / Backspace','先聚焦曲线画布或控制点；端点等受保护的点不能删除。'),
  entry('[data-shape-editor] canvas','选择并拖动控制点来调整曲线。','方向键；Shift+方向键；Delete / Backspace','曲线画布聚焦后：方向键微调，Shift 使用 10 倍步长快速移动，Delete / Backspace 删除选中点。'),
  entry('#keyframe-key-track','移动动画的当前帧。','← / →；Shift+← / →；Home / End','时间轴聚焦后：左右移动 1 帧，Shift 移动 10 帧，Home / End 跳到首尾。'),
  entry('[data-skel-rail]','移动骨骼动画的当前帧。','← / →；Shift+← / →；Home / End','时间轴聚焦后：左右逐帧，Shift 跳到前后关键帧，Home / End 跳到首尾。'),
  entry('[data-seq-rail]','移动动作与镜头序列的当前时间。','← / →；Home / End','序列标尺聚焦后：左右移动 1 帧，Home / End 跳到首尾。'),
  entry('#keyframe-mode-toggle','开启后可为模型、变形和破碎参数设置关键帧，制作随时间变化的效果。'),
  entry('[data-keyframe-scope]','为这个参数在当前帧设置或移除关键帧。先打开动画模式。'),
  entry('#keyframe-auto-toggle','开启时，在当前帧修改支持动画的参数，会自动记录关键帧。'),
  entry('#keyframe-play,#animation-play','播放或暂停当前动画预览。'),
  entry('#keyframe-rewind','暂停播放并返回动画第一帧。'),
  entry('#keyframe-previous','跳到前一个已有关键帧。'),
  entry('#keyframe-next','跳到后一个已有关键帧。'),
  entry('#keyframe-loop','切换动画是否循环播放。'),
  entry('[data-surface-smoothing]','平滑相邻面的明暗过渡，保留明显折角；不改变顶点位置、面数或 UV。'),
  entry('.number-scrubbable','左右拖动调整数值；Shift 精调，Ctrl / Alt 加速。','Esc','Esc 取消当前数值拖动。'),
  entry('#reset-layout','恢复模型类型、参数、视口和图层栏的默认分隔位置。')
 ];
 function describe(node,{mode='model',mac=false}={}){
  if(!node||node.matches?.('.section-help,.workshop-manual-link'))return null;
  const rule=[...common,...(mode==='texture'?texture:model)].find(row=>node.matches(row.selector));
  const explicit=node.matches('button,summary,a,[role="button"]')?node.getAttribute('data-control-hint'):node.closest('[data-control-hint]')?.getAttribute('data-control-hint');
  let text=explicit||(rule?(typeof rule.text==='function'?rule.text(node):rule.text):node.getAttribute('title'));
  if(!text)return null;
  const meaningOnly=!!explicit&&!!node.closest('[data-control-hint-only]');
  const scrubbable=node.matches('.number-scrubbable')&&!meaningOnly;
  if(scrubbable&&(explicit||rule?.selector!=='.number-scrubbable'))text+='\n左右拖动调整数值；Shift 精调，Ctrl / Alt 加速。';
  let keys=meaningOnly?'':rule?.keys||node.getAttribute('aria-keyshortcuts')||(scrubbable?'Esc':''),scope=meaningOnly?'':rule?.scope||(scrubbable?'Esc 取消当前数值拖动。':'');
  if(mode==='texture'&&node.id==='btn-quick-save'&&node.ownerDocument?.documentElement.hasAttribute('data-canvas-embed'))return null;
  if(mac)keys=keys.replaceAll('Ctrl+','⌘').replaceAll('Alt+','⌥');
  if(node.disabled)scope=(scope?scope+'\n':'')+'当前暂不可用，请先完成所需选择或等待当前操作结束。';
  return {text:String(text).trim(),keys,scope};
 }
 function install(root=document){
  if(root.documentElement.hasAttribute('data-workshop-hints'))return;
  const mode=root.querySelector('.workshop-toolbar')?'texture':root.querySelector('.model-actions')?'model':root.querySelector('.water-panel')?'water':null;if(!mode)return;
  root.documentElement.setAttribute('data-workshop-hints',mode);
  const host=root.defaultView||window,mac=/Mac|iPhone|iPad/.test(host.navigator?.userAgentData?.platform||host.navigator?.platform||'');
  const hint=root.createElement('div');hint.id='workshop-control-hint';hint.className='workshop-control-hint';hint.setAttribute('role','tooltip');hint.hidden=true;
  const popover=typeof hint.showPopover==='function';if(popover)hint.setAttribute('popover','manual');root.body.append(hint);
  let anchor=null,timer=null,nativeTitle=null,observer=null,pointerActive=false;
  const selectors='button,summary,input,select,label,[role="button"],[role="separator"],[tabindex],[data-control-hint],#layer-list .layer-name-line b,canvas';
  function hide(){
   clearTimeout(timer);timer=null;observer?.disconnect();observer=null;
   if(popover&&hint.matches(':popover-open'))hint.hidePopover();hint.hidden=true;
   if(anchor){const ids=(anchor.getAttribute('aria-describedby')||'').split(/\s+/).filter(id=>id&&id!==hint.id);if(ids.length)anchor.setAttribute('aria-describedby',ids.join(' '));else anchor.removeAttribute('aria-describedby');if(nativeTitle!==null&&!anchor.hasAttribute('title'))anchor.setAttribute('title',nativeTitle);}
   anchor=null;nativeTitle=null;
  }
  function show(node){
   const data=describe(node,{mode,mac});if(!node.isConnected||!data)return;
   hide();anchor=node;nativeTitle=node.getAttribute('title');if(nativeTitle!==null)node.removeAttribute('title');
   hint.textContent=[data.text,data.keys?'快捷键：'+data.keys:'',data.scope].filter(Boolean).join('\n');
   const ids=new Set((node.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean));ids.add(hint.id);node.setAttribute('aria-describedby',[...ids].join(' '));
   if(!popover){const dialog=node.closest('dialog[open]');(dialog||root.body).append(hint);}hint.hidden=false;if(popover)hint.showPopover();
   const rect=node.getBoundingClientRect(),box=hint.getBoundingClientRect(),margin=8;
   hint.style.left=Math.max(margin,Math.min(rect.left+(rect.width-box.width)/2,host.innerWidth-box.width-margin))+'px';
   hint.style.top=Math.max(margin,rect.bottom+8+box.height<=host.innerHeight-margin?rect.bottom+8:rect.top-box.height-8)+'px';
   observer=new host.MutationObserver(()=>{if(!anchor?.isConnected)hide();});observer.observe(root.body,{childList:true,subtree:true});
  }
  function target(event){let node=event.target?.closest?.(selectors);if(node?.matches('label')&&!node.hasAttribute('data-control-hint'))node=node.control||node.querySelector('input,select')||node;return node&&!node.closest('.workshop-control-hint,.workshop-help-popup')?node:null;}
  root.addEventListener('pointerover',event=>{if(event.pointerType==='touch'||event.buttons)return;const node=target(event);if(!node||node.contains(event.relatedTarget)||!describe(node,{mode,mac}))return;hide();timer=setTimeout(()=>show(node),220);});
  root.addEventListener('pointerout',event=>{const node=target(event);if(!node||node.contains(event.relatedTarget))return;clearTimeout(timer);if(anchor===node&&root.activeElement!==node)hide();});
  root.addEventListener('focusin',event=>{if(pointerActive)return;const node=target(event);if(node&&describe(node,{mode,mac})){hide();timer=setTimeout(()=>show(node),0);}});
  root.addEventListener('focusout',hide);
  root.addEventListener('pointerdown',()=>{pointerActive=true;hide();},true);
  host.addEventListener('pointerup',()=>{pointerActive=false;},true);host.addEventListener('pointercancel',()=>{pointerActive=false;},true);
  root.addEventListener('keydown',event=>{if(event.key==='Escape')hide();},true);
  root.addEventListener('scroll',hide,true);host.addEventListener('resize',hide);host.addEventListener('blur',hide);
 }
 globalThis.VfxWorkshopHints={describe,install};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>install(document),{once:true});else install(document);
})();
