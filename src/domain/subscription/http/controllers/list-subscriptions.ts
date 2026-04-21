import { FastifyReply, FastifyRequest } from 'fastify'
import { makeListSubscriptionsUseCase } from '../../application/factories/use-cases/list-subscriptions'
import { listSubscriptionsQuerySchema } from './schemas/subscription-schemas'

export class ListSubscriptionsController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const query = listSubscriptionsQuerySchema.parse(request.query)
    const useCase = makeListSubscriptionsUseCase()
    const items = await useCase.execute({ activeOnly: query.activeOnly ?? true })
    return reply.status(200).send({ items })
  }
}
