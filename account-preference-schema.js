// Only UI preferences belong here. Never include documents, jobs, credentials or consent.
export const preferenceKeys=['vfx-review-model','vfx-wb-theme','vfx-wb-layout','vfx-wb-widths','vfx-wb-render-mode','vfx-sheet-layout-v2','vfx-model-browser-v2','vfx-model-coordinate-system-v1','vfx-model-preview-columns-v1','vfx-preview-environment-v1','vfx-spline-point-size-v1','vfx-assistant-orb-position-v1','texforge.panel-widths.v1','forge-model-preview-ratio'];
preferenceKeys.push('texforge.parameter-group-order.v1','vfx-model-deformation-favorites-v1');
preferenceKeys.push('texforge.type_favorites.v1','texforge.recent_types.v1');
export const favoritePreferenceKey=key=>['texforge.type_favorites.v1','vfx-model-browser-v2','vfx-model-deformation-favorites-v1'].includes(key);
export function favoritePreferenceChanged(key,before,after){
 if(!favoritePreferenceKey(key)||before===after)return false;
 if(key==='texforge.type_favorites.v1'||key==='vfx-model-deformation-favorites-v1')return true;
 try{return JSON.stringify(JSON.parse(before||'null')?.favorites||[])!==JSON.stringify(JSON.parse(after||'null')?.favorites||[]);}catch{return false;}
}
export function preferenceAllowed(key){return preferenceKeys.includes(key)||/^ui-state:[a-z0-9/_-]{1,80}:[a-zA-Z0-9_-]{1,100}$/.test(key);}
export function validPreference(key,value){return preferenceAllowed(key)&&(value===null||typeof value==='string'&&value.length<=16384&&!/(?:data:|blob:|Bearer |sk-[A-Za-z0-9]{16})/i.test(value));}
