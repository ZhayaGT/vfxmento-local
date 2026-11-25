const labels = await fetch('./english-labels.json').then(r => r.ok ? r.json() : {}).catch(() => ({}));
export const translate = value => value.replace(/[\u3400-\u9fff]+/g, text => labels[text] || text).replace(/Plane Plane/g,'Plane').replace(/Cube Box/g,'Box');
for (const method of ['fillText','strokeText','measureText']) {
  const original = CanvasRenderingContext2D.prototype[method];
  CanvasRenderingContext2D.prototype[method] = function(text,...args) { return original.call(this,typeof text === 'string' ? translate(text) : text,...args); };
}
function localize(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement?.closest('script,style,textarea,[contenteditable=true]')) continue;
    if (/[\u3400-\u9fff]/.test(node.nodeValue)) {
      const next = translate(node.nodeValue); if (next !== node.nodeValue) node.nodeValue = next;
    }
  }
  if (root.querySelectorAll) for (const element of [...(root.matches?.('[title],[placeholder],[aria-label]') ? [root] : []),...root.querySelectorAll('[title],[placeholder],[aria-label]')]) {
    for (const attribute of ['title','placeholder','aria-label']) {
      const value = element.getAttribute(attribute); if (value) { const next = translate(value); if (next !== value) element.setAttribute(attribute,next); }
    }
  }
}
localize(document.body);
const observer = new MutationObserver(records => {
  observer.disconnect();
  const roots = new Set(records.map(r => r.target.nodeType === 3 ? r.target.parentNode : r.target));
  for (const root of roots) if (root?.isConnected) localize(root);
  observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label']});
});
observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label']});
document.title = 'Model Workshop | VFXMento';
const nav = document.createElement('nav'); nav.className = 'local-navigation';nav.setAttribute('aria-label','Local tools');
nav.innerHTML = '<a href="/texture-forge/">Texture Forge</a><strong>Model Workshop</strong><button type="button" data-save>Save project</button><button type="button" data-open>Open project</button><input type="file" accept=".json" hidden><span role="status">Local workspace</span>';
document.body.prepend(nav);
nav.querySelector('[data-save]').onclick = () => {
  if (!window.vfxModel) return;
  const url=URL.createObjectURL(new Blob([JSON.stringify(window.vfxModel.document(),null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='project.modelworkshop.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
nav.querySelector('[data-open]').onclick=()=>nav.querySelector('input').click();
nav.querySelector('input').onchange=async event=>{
 try{window.vfxModel.load(JSON.parse(await event.target.files[0].text()));nav.querySelector('[role=status]').textContent='Project opened';}
 catch(error){nav.querySelector('[role=status]').textContent='Could not open project: '+translate(error.message);}
 event.target.value='';
};
await import('./assets/index-BNcwytIZ.js');
