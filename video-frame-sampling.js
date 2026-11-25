export function videoFrameSampling({sourceFrames,sourceFps,frames,start=0,end=1,mode='consecutive',skip=1}){
 if(!Number.isInteger(sourceFrames)||sourceFrames<1||!Number.isFinite(sourceFps)||sourceFps<=0||sourceFps>256)throw Error('请先填写视频原始帧率；未知帧率不能保证逐帧准确。');
 if(!Number.isInteger(frames)||frames<1||!Number.isFinite(start)||!Number.isFinite(end)||start<0||end>1||end<=start)throw Error('帧数或提取范围无效。');
 if(!['consecutive','skip'].includes(mode)||!Number.isInteger(skip)||skip<1||skip>32)throw Error('隔帧步长无效。');
 const step=mode==='skip'?skip+1:1,first=Math.ceil(start*sourceFrames-1e-8),limit=Math.floor(end*sourceFrames+1e-8),available=Math.max(0,Math.ceil((limit-first)/step)),indices=Array.from({length:Math.min(frames,available)},(_,i)=>first+i*step);
 const error=frames>available?`当前范围最多可提取 ${available} 帧，需要 ${frames} 帧。请减少帧数、改为逐帧，或重新生成更长视频；不会重复、插值或拉伸补帧。`:null;
 return {sourceFrames,sourceFps,first,endExclusive:limit,step,available,requested:frames,indices,times:indices.map(index=>(index+.5)/sourceFps),fps:sourceFps/step,error};
}
export function requireVideoFrameSampling(options){const plan=videoFrameSampling(options);if(plan.error)throw Error(plan.error);return plan;}
