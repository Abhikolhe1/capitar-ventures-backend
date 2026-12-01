import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::regulatory-disclosure.regulatory-disclosure', {
  only: ['find'],
  config: { find: { auth: false } },
});
