// Plain geometry data crosses the two isolated Three.js renderers and travels
// with the smoke project, so reopening a file does not depend on model IDs.
const MAX_VERTICES=300000,MAX_TRIANGLES=100000;
export function normalizeEmitter(value){
 if(value==null)return null;
 if(value.version!==1||!Array.isArray(value.positions)||value.positions.length<9||value.positions.length%3||value.positions.length>MAX_VERTICES*3)throw Error('发射模型顶点无效或超过 30 万顶点。');
 const positions=value.positions.map(n=>{if(typeof n!=='number'||!Number.isFinite(n)||Math.abs(n)>100)throw Error('发射模型坐标无效。');return n===0?0:n;});
 const indices=value.indices==null?null:Array.from(value.indices);
 const count=positions.length/3,triangles=(indices?.length??count)/3;
 if(!Number.isInteger(triangles)||triangles<1||triangles>MAX_TRIANGLES||indices?.some(i=>!Number.isInteger(i)||i<0||i>=count))throw Error('发射模型三角面无效或超过 10 万面，请先简化模型。');
 const source={version:1,sourceId:String(value.sourceId||'').slice(0,128),name:String(value.name||'模型发射体').slice(0,80),positions,indices};
 if(emitterArea(source)<1e-10)throw Error('模型没有可发射的表面，请选择有三角面的模型。');
 return source;
}
export function emitterArea(source){
 const p=source.positions,ids=source.indices;let area=0;
 for(let i=0;i<(ids?.length??p.length/3);i+=3){const a=(ids?ids[i]:i)*3,b=(ids?ids[i+1]:i+1)*3,c=(ids?ids[i+2]:i+2)*3;
  const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];
  area+=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2;
 }return area;
}
export function emitterFromGeometry(geometry,{sourceId,name}){
 const position=geometry.getAttribute('position');
 if(!position||position.count>MAX_VERTICES)throw Error('模型过大，请先简化至 30 万顶点以内。');
 const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity],positions=[];
 for(let i=0;i<position.count;i++)for(const [axis,get]of [[0,'getX'],[1,'getY'],[2,'getZ']]){const n=position[get](i);if(!Number.isFinite(n))throw Error('模型含无效坐标。');positions.push(n);min[axis]=Math.min(min[axis],n);max[axis]=Math.max(max[axis],n);}
 const extent=Math.max(...max.map((n,i)=>n-min[i]));if(!Number.isFinite(extent)||extent<1e-10)throw Error('模型尺寸为零，无法作为发射体。');
 const origin=[(min[0]+max[0])/2,min[1],(min[2]+max[2])/2],scale=2.8/extent;
 for(let i=0;i<positions.length;i++)positions[i]=Number(((positions[i]-origin[i%3])*scale).toFixed(7));
 return normalizeEmitter({version:1,sourceId,name,positions,indices:geometry.index?Array.from(geometry.index.array):null});
}
export function emitterSignature(source){
 if(!source)return 'teapot';
 let hash=2166136261;const scratch=new DataView(new ArrayBuffer(8));
 for(const values of [source.positions,source.indices||[]])for(const n of values){scratch.setFloat64(0,n,true);for(let i=0;i<8;i++)hash=Math.imul(hash^scratch.getUint8(i),16777619);}
 return `${source.sourceId}:${source.positions.length}:${source.indices?.length||0}:${hash>>>0}`;
}
export function emitterRandom(){let state=0x4f1bbcdc;return()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)/4294967296;};}
export const emitterSummary=source=>source?{type:'model-surface',sourceId:source.sourceId,name:source.name,signature:emitterSignature(source),triangles:(source.indices?.length??source.positions.length/3)/3,fit:'center XZ, floor Y, longest dimension 2.8 at radius 0.8',animated:false}:{type:'teapot',name:'原版茶壶'};
