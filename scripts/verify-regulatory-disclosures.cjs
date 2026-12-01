const assert = require('node:assert/strict');
const base = process.env.CAPITAR_CMS_URL || 'http://127.0.0.1:3035';
async function main() {
  const response = await fetch(base+'/api/regulatory-disclosure');
  assert.equal(response.status, 200);
  const { data } = await response.json();
  assert.ok(data.publishedAt && data.title);
  assert.ok(data.funds.length && data.investorContacts.length && data.complianceContacts.length && data.escalationSteps.length);
  assert.ok(data.funds.every(row => row.name && row.registrationNumber && row.category && row.strategy && row.scoresId));
  assert.ok(data.investorContacts.every(row => row.service && row.name && row.email));
  assert.ok(data.complianceContacts.every(row => row.service && row.email));
  assert.equal(data.illustration, undefined);
  assert.equal(data.image, undefined);
  const draft = await (await fetch(base+'/api/regulatory-disclosure?status=draft&populate=*')).json();
  assert.deepEqual(draft.data, data, 'Public API must return only the published document');
  for (const method of ['POST','PUT','DELETE']) {
    const result = await fetch(base+'/api/regulatory-disclosure', { method, headers: {'Content-Type':'application/json'}, body: method==='DELETE'?undefined:JSON.stringify({data:{title:'Unauthorized edit'}}) });
    assert.ok([404,405].includes(result.status), method+' must not expose public writes');
  }
  console.log('Published Regulatory Disclosures API verified: populated tables/steps, draft protected, no media, no public writes.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
