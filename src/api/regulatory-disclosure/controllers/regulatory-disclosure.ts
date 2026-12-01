import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::regulatory-disclosure.regulatory-disclosure', () => ({
  async find(ctx) {
    ctx.query = { status: 'published', populate: { funds: true, investorContacts: true, complianceContacts: true, escalationSteps: true } };
    return super.find(ctx);
  },
}));
