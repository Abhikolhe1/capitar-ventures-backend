import fs from 'node:fs/promises';
import path from 'node:path';
import type { Core } from '@strapi/strapi';

export async function seedAccessibility(strapi: Core.Strapi) {
  if (process.env.CAPITAR_SEED_ACCESSIBILITY !== 'true') return;
  const uid = 'api::accessibility.accessibility' as const;
  const existing = await strapi.documents(uid).findFirst({ status: 'draft' })
    || await strapi.documents(uid).findFirst({ status: 'published' });
  if (existing) {
    strapi.log.info('Preserved existing Accessibility; publish editorial drafts through the CMS.');
    return;
  }
  const frontend = path.resolve(process.env.CAPITAR_FRONTEND_PATH || '../capitar-ventures-frontend');
  const data = JSON.parse(await fs.readFile(path.join(frontend, 'src/content/accessibility.json'), 'utf8'));
  await strapi.documents(uid).create({ status: 'published', data });
  strapi.log.info('Seeded Accessibility from supplied content (no page media).');
}
