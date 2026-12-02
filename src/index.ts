import { seedAccessibility } from './seed-accessibility';
import { seedDisclaimer } from './seed-disclaimer';
import { seedRegulatoryDisclosures } from './seed-regulatory-disclosures';
import type { Core } from '@strapi/strapi';
import { seedCapitar } from './seed';
import { seedVentureDebt } from './seed-venture-debt';
import { seedPortfolio } from './seed-portfolio';
import { seedAboutUs } from './seed-about-us';
import { seedBlog } from './seed-blog';
import { seedPrivacyPolicy } from './seed-privacy-policy';
import { registerNewsletterOnPublish } from './newsletter';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register({ strapi }: { strapi: Core.Strapi }) {
    // Email subscribers when a new Blog Article is published.
    registerNewsletterOnPublish(strapi);
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await seedCapitar(strapi);
    await seedVentureDebt(strapi);
    await seedPortfolio(strapi);
    await seedAboutUs(strapi);
    await seedBlog(strapi);
    await seedPrivacyPolicy(strapi);
    await seedRegulatoryDisclosures(strapi);
    await seedDisclaimer(strapi);
    await seedAccessibility(strapi);
  },
};
