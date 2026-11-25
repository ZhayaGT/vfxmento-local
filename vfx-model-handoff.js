const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
export function productionHandoffUrl(jobId,layerIds){
 if(!uuid.test(jobId||'')||!Array.isArray(layerIds)||!layerIds.length||layerIds.length>8||new Set(layerIds).size!==layerIds.length||layerIds.some(id=>typeof id!=='string'||!id||id.length>100))throw Error('请选择 1–8 个可用的特效图层。');
 const params=new URLSearchParams({decomposition:jobId});for(const id of layerIds)params.append('layer',id);
 return '/model-workshop/#'+params.toString();
}
export function readProductionHandoff(hash){
 const params=new URLSearchParams(hash.replace(/^#/,''));if(!params.has('decomposition'))return null;
 const value={jobId:params.get('decomposition'),layerIds:params.getAll('layer')};productionHandoffUrl(value.jobId,value.layerIds);return value;
}
