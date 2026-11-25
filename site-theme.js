/* Browser-only appearance preference. Load synchronously before page styles. */
(() => {
  'use strict';
  if (window.VfxTheme) return;
  const storageKey = 'vfx-site-theme';
  const themes = document.documentElement.dataset.siteThemeProfile === 'canvas'
    ? [{id:'blue',label:'原版暗黑'},{id:'light',label:'清爽浅白'}]
    : [{id:'blue',label:'原版深蓝'},{id:'gray',label:'层次暗黑'},{id:'light',label:'清爽浅白'}];
  const valid = value => themes.some(theme => theme.id === value);
  let current = 'blue';
  try { const saved = localStorage.getItem(storageKey); if (valid(saved)) current = saved; } catch {}
  function syncPicker(root) {
    root.querySelectorAll('[data-site-theme-option]').forEach(button => {
      const selected = button.dataset.siteThemeOption === current;
      button.setAttribute('aria-checked', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
  }
  function apply(theme) {
    current = valid(theme) ? theme : 'blue';
    document.documentElement.dataset.siteTheme = current;
    syncPicker(document);
  }
  function setTheme(theme) {
    if (!valid(theme)) return false;
    apply(theme);
    try { localStorage.setItem(storageKey, theme); } catch {}
    window.dispatchEvent(new CustomEvent('vfx-theme-change', {detail:{theme}}));
    return true;
  }
  function mountPicker(container, before = null) {
    const existing = container.querySelector('.site-theme-picker');
    if (existing) { syncPicker(existing); return existing; }
    const section = document.createElement('section');
    section.className = 'site-theme-picker';
    const title = document.createElement('span');
    title.className = 'site-theme-title'; title.textContent = '界面色彩';
    const group = document.createElement('div');
    group.className = 'site-theme-options'; group.setAttribute('role','radiogroup');
    group.setAttribute('aria-label','界面色彩');
    themes.forEach(theme => {
      const button = document.createElement('button');
      button.type = 'button'; button.dataset.siteThemeOption = theme.id;
      button.setAttribute('role','radio'); button.title = theme.label;
      const swatch = document.createElement('i'); swatch.setAttribute('aria-hidden','true');
      const label = document.createElement('span'); label.textContent = theme.label;
      button.append(swatch,label); button.addEventListener('click',()=>setTheme(theme.id));
      button.addEventListener('keydown',event => {
        const index = themes.findIndex(item=>item.id===current);
        let next;
        if (event.key==='ArrowRight'||event.key==='ArrowDown') next=(index+1)%themes.length;
        if (event.key==='ArrowLeft'||event.key==='ArrowUp') next=(index+themes.length-1)%themes.length;
        if (event.key==='Home') next=0;
        if (event.key==='End') next=themes.length-1;
        if (next===undefined) return;
        event.preventDefault(); setTheme(themes[next].id);
        group.querySelectorAll('button')[next].focus({preventScroll:true});
      });
      group.append(button);
    });
    // Account menus are built before being attached to document.body.
    // Initialize this subtree directly so the first open already has a selection.
    section.append(title,group); container.insertBefore(section,before); syncPicker(section);
    return section;
  }
  apply(current);
  window.addEventListener('storage',event=>{
    if (event.key===storageKey||event.key===null) {
      apply(event.key===null?'blue':event.newValue);
      window.dispatchEvent(new CustomEvent('vfx-theme-change',{detail:{theme:current}}));
    }
  });
  window.VfxTheme = Object.freeze({getTheme:()=>current,setTheme,mountPicker});
})();
