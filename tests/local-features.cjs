const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');

async function run() {
  const browser = await chromium.launch({
    headless: true,
    ...await import('../bin/browser.mjs').then(m=>m.browserOptions()),
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const url = route.request().url();
      return url.startsWith('http') && !url.startsWith('http://127.0.0.1:4173/')
        ? route.abort() : route.continue();
    });
    await page.goto('http://127.0.0.1:4173/texture-forge/');
    await page.waitForFunction(() => document.documentElement.hasAttribute('data-texture-ready'));
    await page.locator('#sel-size').selectOption('128');
    await page.locator('[data-type-id="Glow"]').click();
    await page.locator('.layer-filter-add').click();
    await page.locator('.layer-filter-stack select[data-role=effect]').first().selectOption('blur');
    await page.locator('#btn-cloud-presets').click();
    await page.locator('.local-library input').fill('Offline filtered test');
    await page.locator('.local-library button[type=submit]').click();
    await page.waitForFunction(() => document.querySelector('.local-library [role=status]').textContent.includes('saved on'));
    await page.reload();
    await page.waitForFunction(() => document.documentElement.hasAttribute('data-texture-ready'));
    await page.locator('#btn-cloud-presets').click();
    assert((await page.locator('.local-library').innerText()).includes('Offline filtered test'));
    await page.locator('.local-library button').filter({ hasText: 'Load' }).first().click();
    await page.waitForFunction(() => document.querySelector('.layer-filter-stack select')?.value === 'blur');

    const inference = await page.evaluate(async () => {
      const { upscaleImage } = await import('/texture-forge/js/upscale.js');
      const { interpolateAtlas } = await import('/texture-forge/js/interpolate.js');
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 8;
      const context = canvas.getContext('2d');
      context.fillStyle = '#f00';
      context.fillRect(0, 0, 8, 8);
      const enlarged = new Image();
      enlarged.src = await upscaleImage(canvas.toDataURL(), 2, () => {});
      await enlarged.decode();
      const sheet = document.createElement('canvas');
      sheet.width = 16; sheet.height = 8;
      const sheetContext = sheet.getContext('2d');
      sheetContext.drawImage(canvas, 0, 0);
      sheetContext.fillStyle = '#00f';
      sheetContext.fillRect(8, 0, 8, 8);
      const frames = await interpolateAtlas(sheet.toDataURL(), { cols: 2, rows: 1 }, { cols: 3, rows: 1 }, () => {});
      return { upscale: [enlarged.width, enlarged.height], frames: frames.frames, cell: [frames.cellW, frames.cellH] };
    });
    assert.deepEqual(inference, { upscale: [16, 16], frames: 3, cell: [8, 8] });

    const filters = await page.evaluate(async () => {
      const { Engine } = await import('/texture-forge/js/engine.js');
      const { makeLayer, newDoc } = await import('/texture-forge/js/state.js');
      const { LAYER_FILTERS, createLayerFilter } = await import('/texture-forge/js/layer-filters.js');
      const engine = new Engine(document.createElement('canvas'));
      try {
        await engine.prepareProgram('Glow');
        return LAYER_FILTERS.map(filter => {
          const doc = newDoc();
          doc.width = doc.height = doc.resolution = 64;
          doc.layers = [makeLayer('Glow')];
          doc.layers[0].filters = [createLayerFilter(filter.key)];
          engine.render(doc, 0.5);
          const pixels = engine.readFlipped();
          return { key: filter.key, error: engine.gl.getError(), bytes: pixels.length };
        });
      } finally { engine.dispose(); }
    });
    assert.equal(filters.length, 68);
    assert(filters.every(filter => filter.error === 0 && filter.bytes === 64 * 64 * 4));
    assert.deepEqual(errors, []);
    console.log('PASS: offline project save/reload preserves filters; 68 filters render; local upscale and RIFE interpolation run with external networking blocked.');
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
