import { FastifyReply, FastifyRequest } from 'fastify'
import { makeCancelSubscriptionUseCase } from '../../application/factories/use-cases/cancel-subscription'
import { subscriptionIdParamsSchema } from './schemas/subscription-schemas'

export class CancelSubscriptionController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const { id } = subscriptionIdParamsSchema.parse(request.params)
    const useCase = makeCancelSubscriptionUseCase()
    const result = await useCase.execute(id)

    if (result.isLeft()) {
      return reply.status(404).send({ message: result.value.message })
    }

    return reply.status(200).send(result.value)
  }
}
