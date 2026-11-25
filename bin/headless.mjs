import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { chromium } from 'playwright-core';
import { createAssetServer } from './server.mjs';
import { browserOptions } from './browser.mjs';
export async function withBrowser(tool, action) {
  const server = createAssetServer();
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser=await chromium.launch({headless:true,...browserOptions(),args:['--enable-unsafe-swiftshader']});
    const page=await browser.newPage({viewport:{width:1440,height:1000}});
    await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
    await page.goto(`http://127.0.0.1:${server.address().port}/${tool}/`);
    if(tool==='model-workshop')await page.waitForFunction(()=>!!window.vfxModel,{},{timeout:90000});
    else await page.waitForFunction(()=>document.documentElement.hasAttribute('data-texture-ready'),{},{timeout:90000});
    return await action(page);
  } finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
}
export async function writeOutput(path,bytes) {await mkdir(dirname(resolve(path)),{recursive:true});await writeFile(path,bytes);return resolve(path);}
