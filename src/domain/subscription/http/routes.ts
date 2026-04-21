import { FastifyInstance } from 'fastify'
import { verifyApiKey } from '@/http/middlewares/verify-api-key'
import { makeCancelSubscriptionController } from '../application/factories/controllers/cancel-subscription'
import { makeCreateSubscriptionController } from '../application/factories/controllers/create-subscription'
import { makeGetSubscriptionByIdController } from '../application/factories/controllers/get-subscription-by-id'
import { makeListSubscriptionsController } from '../application/factories/controllers/list-subscriptions'
import { makeSubscriptionSummaryController } from '../application/factories/controllers/subscription-summary'
import { makeUpdateSubscriptionController } from '../application/factories/controllers/update-subscription'

export async function subscriptionRoutes(app: FastifyInstance) {
  const base = '/subscriptions'

  app.get(`${base}/summary`, makeSubscriptionSummaryController().handle)
  app.get(base, makeListSubscriptionsController().handle)
  app.get(`${base}/:id`, makeGetSubscriptionByIdController().handle)
  app.post(base, { preHandler: verifyApiKey }, makeCreateSubscriptionController().handle)
  app.put(`${base}/:id`, { preHandler: verifyApiKey }, makeUpdateSubscriptionController().handle)
  app.post(`${base}/:id/cancel`, { preHandler: verifyApiKey }, makeCancelSubscriptionController().handle)
}
