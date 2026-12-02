import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::disclaimer.disclaimer', {
  only: ['find'],
  config: { find: { auth: false } },
});
