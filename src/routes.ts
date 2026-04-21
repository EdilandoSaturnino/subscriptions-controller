import { FastifyInstance } from 'fastify'
import { subscriptionRoutes } from './domain/subscription/http/routes'

export function routes(app: FastifyInstance) {
  app.register(subscriptionRoutes)
}
