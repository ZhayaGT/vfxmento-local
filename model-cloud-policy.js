export const MAX_MODEL_LAYERS=1024;

// Reserved capability: resolve membership on the server before enabling this.
export const MODEL_CLOUD_CAPABILITIES=Object.freeze({collapsedModels:false});
export function isCollapsedModel(layer){return layer?.origin==='collapsed'||!!layer?.meshBake||!!layer?.ffd||!!layer?.meshEdit;}
export function modelCloudSavePolicy(doc,capabilities=MODEL_CLOUD_CAPABILITIES){
 const blocked=(doc?.layers||[]).filter(isCollapsedModel).map(layer=>layer.id);
 return{allowed:!blocked.length||capabilities.collapsedModels===true,blocked,
  message:blocked.length?'当前工程包含塌陷模型，暂不支持保存到云端；可继续本地保存、编辑和导出。':''};
}
