const assert = require('node:assert/strict');
const extend = require('../dist/src/extensions/upload/strapi-server').default;

(async () => {
  let calls = 0;
  const plugin = { services: { 'image-manipulation': { optimize: async file => {
    calls++;
    return { ...file, optimized: true };
  } } } };
  const service = extend(plugin).services['image-manipulation'];
  const png = { mime: 'image/png', name: 'Capitar logo-02.png', filepath: '/original.png' };
  assert.equal(await service.optimize(png), png, 'Original PNG bytes/stream must pass through untouched');
  assert.equal(calls, 0);
  const jpeg = await service.optimize({ mime: 'image/jpeg' });
  assert.equal(jpeg.optimized, true);
  assert.equal(calls, 1, 'Other image formats keep the existing optimiser');
  console.log('PNG original preservation and existing non-PNG optimisation verified.');
})().catch(error => { console.error(error); process.exitCode = 1; });
