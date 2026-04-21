import { FastifyReply, FastifyRequest } from 'fastify'
import { makeGetSubscriptionByIdUseCase } from '../../application/factories/use-cases/get-subscription-by-id'
import { subscriptionIdParamsSchema } from './schemas/subscription-schemas'

export class GetSubscriptionByIdController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const { id } = subscriptionIdParamsSchema.parse(request.params)
    const useCase = makeGetSubscriptionByIdUseCase()
    const result = await useCase.execute(id)

    if (result.isLeft()) {
      return reply.status(404).send({ message: result.value.message })
    }

    return reply.status(200).send(result.value)
  }
}
