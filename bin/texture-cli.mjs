import {readFile} from 'node:fs/promises';
import {TYPES} from '../texture-forge/js/generators.js';
import {withBrowser,writeOutput} from './headless.mjs';
const args=process.argv.slice(3);const command=args.shift();const id=command==='render'?undefined:args.shift();
const option=(key,fallback)=>{const i=args.indexOf(key);if(i<0)return fallback;if(!args[i+1])throw Error('Missing '+key);return args.splice(i,2)[1];};
async function readParams(inline, file) {
 if (inline !== undefined && file !== undefined) throw Error('Use --params or --params-file, not both');
 return JSON.parse((file ? await readFile(file,'utf8') : inline || '{}').replace(/^\uFEFF/,''));
}

try {
 const input=option('--input');const source=input?JSON.parse((await readFile(input,'utf8')).replace(/^\uFEFF/,'')):null;
 const out=option('--out'),project=option('--project'),size=Number(option('--size','512')),time=Number(option('--time','0')),seed=Number(option('--seed','1')),params=await readParams(option('--params'), option('--params-file'));
 if(args.length)throw Error('Unexpected argument: '+args[0]);
 const type=TYPES.find(t=>t.id===id);if(!type&&command!=='render')throw Error('Unknown texture: '+id);
 if(!Number.isInteger(size)||size<16||size>4096)throw Error('--size must be 16–4096');
 if(!Number.isFinite(time)||!Number.isFinite(seed))throw Error('Invalid time or seed');
 if(!params||typeof params!=='object'||Array.isArray(params))throw Error('--params must be a JSON object');
 for(const [key,value] of Object.entries(params)) {
  const p=type.params.find(p=>p.k===key);if(!p)throw Error('Unknown parameter: '+key);
  if(typeof p.def==='number'&&(!Number.isFinite(value)||(p.min!==undefined&&value<p.min)||(p.max!==undefined&&value>p.max)))throw Error('Invalid value for '+key);
 }
 if(command==='validate'){console.log(JSON.stringify({id,valid:true,params},null,2));}
 else {
  if(!out)throw Error('generate/render requires --out FILE');if(command==='render'&&!source)throw Error('render requires --input FILE');
  const result=await withBrowser('texture-forge',async page=>page.evaluate(async input=>{
   const {Engine}=await import('/texture-forge/js/engine.js');const {newDoc,makeLayer,packDoc,unpackDoc}=await import('/texture-forge/js/state.js');
   let doc;
   if(input.source){doc=input.source.version===2?input.source:unpackDoc(input.source);if(!Array.isArray(doc.layers)||!doc.layers.length)throw Error('Project has no layers');}
   else{const layer=makeLayer(input.id);Object.assign(layer.params,input.params);layer.seed=input.seed;doc=newDoc();doc.layers=[layer];}
   doc.width=input.size;doc.height=input.size;doc.resolution=input.size;doc.animate=false;doc.time=input.time;
   const canvas=document.createElement('canvas'),engine=new Engine(canvas);engine.render(doc,input.time);
   const pixels=engine.readFlipped();const output=document.createElement('canvas');output.width=input.size;output.height=input.size;output.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels),input.size,input.size),0,0);
   const png=output.toDataURL('image/png').split(',')[1];engine.dispose();return {png,project:packDoc(doc)};
  },{id,size,time,seed,params,source}));
  const summary={id,file:await writeOutput(out,Buffer.from(result.png,'base64')),size,seed};
  if(project)summary.project=await writeOutput(project,JSON.stringify(result.project,null,2));
  console.log(JSON.stringify(summary,null,2));
 }
} catch(e){console.error(e.message);process.exitCode=1;}
