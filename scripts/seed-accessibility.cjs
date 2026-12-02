const { compileStrapi, createStrapi } = require('@strapi/strapi');
const assert = require('node:assert/strict');

async function main() {
  if (process.env.NODE_ENV === 'production') throw new Error('This seed command is for the local CMS only.');
  for (const key of Object.keys(process.env)) if (key === 'CAPITAR_SEED' || key.startsWith('CAPITAR_SEED_')) process.env[key] = 'false';
  process.env.CAPITAR_SEED_ACCESSIBILITY = 'true';
  const app = createStrapi(await compileStrapi());
  try {
    await app.load();
    const uid = 'api::accessibility.accessibility';
    const entry = await app.documents(uid).findFirst({ status: 'published', populate: '*' });
    if (!entry) throw new Error('Existing draft preserved. Publish Accessibility in the CMS.');
    const { seedAccessibility } = require('../dist/src/seed-accessibility');
    await seedAccessibility(app);
    const repeated = await app.documents(uid).findFirst({ status: 'published', populate: '*' });
    assert.deepEqual(repeated, entry, 'Reruns must preserve published content');
    console.log('Accessibility ready: '+entry.sections.length+' sections. Repeated seed preserves CMS edits.');
  } finally { await app.destroy(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
