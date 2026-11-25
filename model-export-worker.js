// Conversion stays inside a disposable browser worker; no upload or API call.
importScripts('./vendor/model-export/assimpjs.js');
self.onmessage=async({data})=>{
 let list,result;
 try{
  if(!['fbx','obj','stl'].includes(data.format)||!(data.bytes instanceof ArrayBuffer)||data.bytes.byteLength>50*1024*1024)throw Error('无效的模型或导出格式');
  const a=await assimpjs({locateFile:()=>new URL('./vendor/model-export/assimpjs.wasm',self.location.href).href});
  list=new a.FileList();list.AddFile('model.glb',new Uint8Array(data.bytes));
  result=a.ConvertFileList(list,data.format,{},'model');
  if(!result.IsSuccess()||!result.FileCount())throw Error('模型转换失败，请下载原文件');
  if(result.FileCount()!==1)throw Error('此模型包含多个导出文件，请下载原文件');
  const bytes=new Uint8Array(result.GetFile(0).GetContent()).slice();
  const zip=bytes[0]===80&&bytes[1]===75&&bytes[2]===3&&bytes[3]===4;
  self.postMessage({bytes:bytes.buffer,extension:zip?'zip':data.format},[bytes.buffer]);
 }catch(e){self.postMessage({error:e.message||'转换失败'});}finally{result?.delete?.();list?.delete?.();}
};
