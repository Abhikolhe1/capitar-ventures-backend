import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::disclaimer.disclaimer', () => ({
  async find(ctx) {
    ctx.query = { status: 'published', populate: { sections: true } };
    return super.find(ctx);
  },
}));
