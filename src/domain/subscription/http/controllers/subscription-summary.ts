import { FastifyReply, FastifyRequest } from 'fastify'
import { makeSubscriptionSummaryUseCase } from '../../application/factories/use-cases/subscription-summary'

export class SubscriptionSummaryController {
  async handle(_request: FastifyRequest, reply: FastifyReply) {
    const useCase = makeSubscriptionSummaryUseCase()
    const summary = await useCase.execute()
    return reply.status(200).send(summary)
  }
}
