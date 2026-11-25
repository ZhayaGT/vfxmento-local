import { readFile } from 'node:fs/promises';
import { withBrowser,writeOutput } from './headless.mjs';
const catalog=JSON.parse(await readFile(new URL('../model-workshop/catalog.json',import.meta.url),'utf8'));
let labels={};try{labels=JSON.parse(await readFile(new URL('../model-workshop/english-labels.json',import.meta.url),'utf8'));}catch{}
const translate=text=>typeof text==='string'?text.replace(/[\u3400-\u9fff]+/g,word=>labels[word]||word):text;
const readable=id=>id.replace(/[-_]/g,' ');
const display=g=>({id:g.id,name:translate(g.name),presets:(g.presets||[]).filter(p=>!p.hidden).map(p=>({id:p.id,name:translate(p.name),aliases:p.aliases||[]}))});
const [command,...args]=process.argv.slice(3);
const option=(key,fallback)=>{let i=args.indexOf(key);if(i<0)return fallback;if(!args[i+1])throw Error('Missing '+key);return args.splice(i,2)[1];};
async function readParams(inline, file) {
 if (inline !== undefined && file !== undefined) throw Error('Use --params or --params-file, not both');
 return JSON.parse((file ? await readFile(file,'utf8') : inline || '{}').replace(/^\uFEFF/,''));
}

try {
 let result;
 if(command==='catalog')result=catalog.map(display);
 else if(command==='search') {
  const query=args.join(' ').toLowerCase().split(/\s+/).filter(Boolean);
  if(!query.length)throw Error('Supply search words');
  result=catalog.flatMap(g=>(g.presets||[]).map(p=>({generatorId:g.id,presetId:p.id,name:translate(p.name),aliases:p.aliases||[]}))).map(p=>({...p,score:query.filter(q=>JSON.stringify(p).toLowerCase().includes(q)).length})).filter(p=>p.score).sort((a,b)=>b.score-a.score);
 } else if(command==='show') {
  const g=catalog.find(g=>g.id===args[0]);if(!g)throw Error('Unknown model generator: '+args[0]);
  result={...display(g),defaults:g.defaults,controls:g.controls.map(c=>({...c,label:translate(c.label)})),note:'Defaults list every parameter key. Controls may depend on preset. Use model validate to inspect normalized values.'};
 } else if(['generate','validate','render'].includes(command)) {
  const input=option('--input');const source=input?JSON.parse((await readFile(input,'utf8')).replace(/^\uFEFF/,'')):null;const out=option('--out');const project=option('--project');const screenshot=option('--preview');const presetId=option('--preset');const format=option('--format','glb');const params=await readParams(option('--params'), option('--params-file'));const generatorId=args.shift();
  if(args.length)throw Error('Unexpected argument: '+args[0]);
  const g=catalog.find(g=>g.id===generatorId);if(!g&&command!=='render')throw Error('Unknown model generator: '+generatorId);
  if(!params||typeof params!=='object'||Array.isArray(params))throw Error('--params must be a JSON object');
  for(const key of Object.keys(params))if(g&&!(key in g.defaults))throw Error('Unknown parameter: '+key);
  if(command!=='validate'&&!out)throw Error('generate requires --out');
  result=await withBrowser('model-workshop',async page=>{
   if(command==='render'){if(!source)throw Error('render requires --input FILE');await page.evaluate(doc=>window.vfxModel.load(doc.document||doc),source);}
   const layer=command==='render'?{params:{}}:await page.evaluate(input=>window.vfxModel.create(input),{generatorId,presetId,params});
   const result={generatorId,presetId,params:layer.params};
   if(command!=='validate') {
    const data=await page.evaluate(format=>window.vfxModel.export(format),format);
    result.file=await writeOutput(out,Buffer.from(data.base64,'base64'));result.format=data.extension;
    if(project)result.project=await writeOutput(project,JSON.stringify(await page.evaluate(()=>window.vfxModel.document()),null,2));
    if(screenshot){await page.screenshot({path:screenshot});result.preview=screenshot;}
   }
   return result;
  });
 } else throw Error('Usage: vfxmento model catalog|search WORDS|show ID|validate ID [--params JSON]|generate ID --preset ID --params JSON --out FILE [--format glb|obj|fbx|stl] [--project FILE] [--preview FILE]');
 console.log(JSON.stringify(result,null,2));
} catch(e){console.error(e.message);process.exitCode=1;}
