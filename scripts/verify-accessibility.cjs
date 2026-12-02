const assert = require('node:assert/strict');
const base = process.env.CAPITAR_CMS_URL || 'http://127.0.0.1:3035';
async function main() {
  const response = await fetch(base+'/api/accessibility');
  assert.equal(response.status, 200);
  const { data } = await response.json();
  assert.ok(data.publishedAt && data.title);
  assert.ok(data.lastUpdated && data.introduction);
  assert.ok(data.sections.length && data.sections.every(row => row.heading && Array.isArray(row.blocks) && row.blocks.length));
  assert.equal(data.illustration, undefined);
  assert.equal(data.image, undefined);
  const draft = await (await fetch(base+'/api/accessibility?status=draft&populate=*')).json();
  assert.deepEqual(draft.data, data, 'Public API must return only the published document');
  for (const method of ['POST','PUT','DELETE']) {
    const result = await fetch(base+'/api/accessibility', { method, headers: {'Content-Type':'application/json'}, body: method==='DELETE'?undefined:JSON.stringify({data:{title:'Unauthorized edit'}}) });
    assert.ok([404,405].includes(result.status), method+' must not expose public writes');
  }
  console.log('Published Accessibility API verified: populated sections, draft protected, no media, no public writes.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
