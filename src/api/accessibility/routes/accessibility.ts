import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::accessibility.accessibility', {
  only: ['find'],
  config: { find: { auth: false } },
});
