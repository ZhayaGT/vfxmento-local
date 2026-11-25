const assert = require('node:assert/strict');
(async () => {
  const { createAssetServer } = await import('../bin/server.mjs');
  const server = createAssetServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    const home = await fetch(base + '/');
    assert.equal(home.status, 200);
    assert.match(await home.text(), /Texture Forge/);
    const model = await fetch(base + '/model-workshop/');
    assert.equal(model.status, 200);
    assert.match(await model.text(), /local-entry.js/);
    const wasm = await fetch(base + '/model-workshop/vendor/ammo.wasm.wasm', { method: 'HEAD' });
    assert.equal(wasm.status, 200);
    assert.equal(wasm.headers.get('content-type'), 'application/wasm');
    assert.equal((await fetch(base + '/.git/config')).status, 403);
    assert.equal((await fetch(base + '/..%2fpackage.json')).status, 403);
    assert.equal((await fetch(base + '/not-a-file')).status, 404);
    console.log('PASS: Node server pages, WASM MIME type, and path boundaries.');
  } finally { await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error); process.exitCode = 1; });
