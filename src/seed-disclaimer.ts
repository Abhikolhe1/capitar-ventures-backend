import fs from 'node:fs/promises';
import path from 'node:path';
import type { Core } from '@strapi/strapi';

export async function seedDisclaimer(strapi: Core.Strapi) {
  if (process.env.CAPITAR_SEED_DISCLAIMER !== 'true') return;
  const uid = 'api::disclaimer.disclaimer' as const;
  const existing = await strapi.documents(uid).findFirst({ status: 'draft' })
    || await strapi.documents(uid).findFirst({ status: 'published' });
  if (existing) {
    strapi.log.info('Preserved existing Disclaimer; publish editorial drafts through the CMS.');
    return;
  }
  const frontend = path.resolve(process.env.CAPITAR_FRONTEND_PATH || '../capitar-ventures-frontend');
  const data = JSON.parse(await fs.readFile(path.join(frontend, 'src/content/disclaimer.json'), 'utf8'));
  await strapi.documents(uid).create({ status: 'published', data });
  strapi.log.info('Seeded Disclaimer from supplied content (no page media).');
}
