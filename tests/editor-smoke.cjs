const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');

const origin = process.env.EDITOR_URL || 'http://127.0.0.1:4173';
const han = /[\u3400-\u9fff]/u;

async function run() {
  const browser = await chromium.launch({
    headless: true,
    ...await import('../bin/browser.mjs').then(m=>m.browserOptions()),
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${origin}/texture-forge/`);
    await page.waitForFunction(() => document.documentElement.hasAttribute('data-texture-ready'));

    const translations = await page.evaluate(async () => {
      const { translate } = await import('/texture-forge/js/english-ui.js');
      const { TYPES } = await import('/texture-forge/js/generators.js');
      const { englishLabels } = await import('/texture-forge/js/english-labels.js');
      return {
        labels: Object.values(englishLabels),
        catalog: TYPES.flatMap(type => [type.name, type.desc, ...type.params.map(param => translate(param.label))]),
        messages: [
          translate('自动'),
          translate('设置当前帧「半径」关键帧'),
          translate('拖到右侧图层栏可新增图层'),
          translate('本工程增强参数 · 默认0.00时与原版渲染结果一致，改它才会开启该效果'),
        ],
        unchanged: translate('Imported image 2026.png'),
      };
    });
    for (const value of [...translations.labels, ...translations.catalog, ...translations.messages]) {
      assert(!han.test(value), `Untranslated catalog text: ${value}`);
    }
    assert.equal(translations.messages[0], 'Automatic');
    assert.equal(translations.unchanged, 'Imported image 2026.png');

    await page.locator('#sel-size').selectOption('128');
    await page.locator('[data-type-id="Glow"]').click();
    await page.locator('#params-body .num2').first().fill('0.35');
    await page.locator('#params-body .num2').first().press('Enter');
    const count = await page.locator('.layer-item').count();
    await page.locator('#btn-duplicate').click();
    assert.equal(await page.locator('.layer-item').count(), count + 1);
    await page.locator('#btn-del-layer').click();
    assert.equal(await page.locator('.layer-item').count(), count);
    await page.locator('#btn-undo').click();
    assert.equal(await page.locator('.layer-item').count(), count + 1);
    await page.locator('#btn-redo').click();
    assert.equal(await page.locator('.layer-item').count(), count);

    await page.locator('#btn-export').click();
    const [png] = await Promise.all([
      page.waitForEvent('download'), page.locator('[data-act="png"]').click(),
    ]);
    assert(!han.test(png.suggestedFilename()));
    const stream = await png.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    assert.deepEqual([...Buffer.concat(chunks).subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);

    const [project] = await Promise.all([
      page.waitForEvent('download'), page.keyboard.press('Control+s'),
    ]);
    assert(!han.test(project.suggestedFilename()));
    const projectStream = await project.createReadStream();
    const projectChunks = [];
    for await (const chunk of projectStream) projectChunks.push(chunk);
    await page.locator('#btn-duplicate').click();
    assert.equal(await page.locator('.layer-item').count(), count + 1);
    await page.locator('#file-preset').setInputFiles({
      name: project.suggestedFilename(), mimeType: 'application/json', buffer: Buffer.concat(projectChunks),
    });
    await page.waitForFunction(expected => document.querySelectorAll('.layer-item').length === expected, count);
    assert.equal(await page.locator('.layer-item').count(), count);

    await page.locator('#btn-samples').click();
    assert(await page.locator('#pane-quick').isVisible());
    await page.locator('#btn-help').click();
    assert(!han.test(await page.locator('#modal-help').innerText()));
    await page.locator('#help-close').click();

    for (const width of [1440, 1024, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      if (width <= 900) {
        for (const view of ['canvas', 'library', 'params', 'layers']) {
          await page.locator(`[data-workspace-view="${view}"]`).click();
          assert.equal(await page.locator(`[data-workspace-view="${view}"]`).getAttribute('aria-pressed'), 'true');
          assert(await page.locator(view === 'canvas' ? '.stage' : `#rail-${view}`).isVisible());
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px ${view} overflows`);
        }
      } else {
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px overflows`);
      }
    }
    assert.deepEqual(errors, []);
    console.log('PASS: English catalog, editing, undo/redo, PNG, local save/load, presets, help, responsive panels.');

    // Capture assembled sources without asking the GPU to compile every complex noise shader.
    const sourcesPage = await browser.newPage();
    await sourcesPage.goto(origin);
    const shaderData = await sourcesPage.evaluate(async () => {
      const { TYPES } = await import('/texture-forge/js/generators.js');
      const { Engine } = await import('/texture-forge/js/engine.js');
      const engine = new Engine(document.createElement('canvas'));
      engine.parallelCompile = null;
      const sources = {};
      let current;
      engine._compile = function (kind, source) {
        if (kind === this.gl.FRAGMENT_SHADER) sources[current] = source;
        return {};
      };
      engine._link = () => ({});
      engine._generatorLocations = () => ({});
      for (const type of TYPES) {
        current = type.id;
        await engine.prepareProgram(type.id);
      }
      return { sources, total: TYPES.length };
    });
    assert.equal(Object.keys(shaderData.sources).length, shaderData.total);
    for (const [id, source] of Object.entries(shaderData.sources)) {
      const checked = spawnSync('glslangValidator', ['--stdin', '-S', 'frag'], { input: source, encoding: 'utf8' });
      if (checked.error) throw checked.error;
      assert.equal(checked.status, 0, `${id}: ${checked.stdout}${checked.stderr}`);
    }
    console.log(`PASS: all ${shaderData.total} generator dependencies load and assembled fragment shaders compile.`);
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
