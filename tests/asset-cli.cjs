const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'vfx assets-'));
function cli(...args){const r=spawnSync(process.execPath,['bin/vfxmento.mjs',...args],{encoding:'utf8',timeout:120000});assert.equal(r.status,0,r.stderr);return JSON.parse(r.stdout);}
const texture=cli('texture','generate','Glow','--size','128','--seed','42','--out',path.join(temp,'glow.png'),'--project',path.join(temp,'glow.json'));
const png=fs.readFileSync(texture.file);assert.equal(png.subarray(1,4).toString(),'PNG');assert.equal(png.readUInt32BE(16),128);
const paramsFile=path.join(temp,'mesh parameters.json');fs.writeFileSync(paramsFile,'\uFEFF'+JSON.stringify({sweep:220,segments:32}));
const model=cli('model','generate','vfx-sheet','--preset','ring','--params-file',paramsFile,'--out',path.join(temp,'ring.glb'),'--project',path.join(temp,'ring.json'));
const glb=fs.readFileSync(model.file);assert.equal(glb.subarray(0,4).toString(),'glTF');
const chunkLength=glb.readUInt32LE(12);const data=JSON.parse(glb.subarray(20,20+chunkLength).toString());
assert(data.meshes.length>0);assert(data.meshes[0].primitives[0].attributes.TEXCOORD_0!==undefined);
assert.equal(model.params.sweep,220);assert.equal(model.params.segments,32);
const invalid=spawnSync(process.execPath,['bin/vfxmento.mjs','model','validate','vfx-sheet','--params','{"doesNotExist":1}'],{encoding:'utf8'});assert.notEqual(invalid.status,0);assert.match(invalid.stderr,/Unknown parameter/);
console.log('PASS: real PNG, GLB geometry and UV, project output, and invalid parameter rejection.');
