const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright-core');
(async()=>{
 const browser=await chromium.launch({...await import('../bin/browser.mjs').then(m=>m.browserOptions()),headless:true});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true});const errors=[],external=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{const url=route.request().url();if(!url.startsWith('http://127.0.0.1:4173/')){external.push(url);return route.abort();}return route.continue();});
  await page.goto('http://127.0.0.1:4173/model-workshop/');await page.waitForFunction(()=>!!window.vfxModel);
  await page.evaluate(()=>window.vfxModel.create({generatorId:'vfx-sheet',presetId:'ring',params:{sweep:230}}));
  const [saved]=await Promise.all([page.waitForEvent('download'),page.locator('[data-save]').click()]);
  const project=JSON.parse(fs.readFileSync(await saved.path(),'utf8'));assert.equal(project.layers[0].params.sweep,230);
  await page.locator('#open-export').click();await page.locator('#export-format').selectOption('obj');
  const [mesh]=await Promise.all([page.waitForEvent('download'),page.locator('#export-download').click()]);
  const obj=fs.readFileSync(await mesh.path(),'utf8');assert.match(obj,/\nv /);assert.match(obj,/\nvt /);
  await page.locator('.local-navigation input').setInputFiles(await saved.path());
  await page.waitForFunction(()=>window.vfxModel.document().layers.length===1);
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  await page.screenshot({path:require('node:path').join(require('node:os').tmpdir(),'vfx-model-workshop.png'),fullPage:true});
  console.log('PASS: local UI, project save/open, original OBJ exporter and UV, no external requests.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
