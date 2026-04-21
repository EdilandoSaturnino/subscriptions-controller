import { FastifyReply, FastifyRequest } from 'fastify'
import { makeUpdateSubscriptionUseCase } from '../../application/factories/use-cases/update-subscription'
import {
  subscriptionIdParamsSchema,
  updateSubscriptionSchema
} from './schemas/subscription-schemas'

export class UpdateSubscriptionController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const { id } = subscriptionIdParamsSchema.parse(request.params)
    const payload = updateSubscriptionSchema.parse(request.body)

    const useCase = makeUpdateSubscriptionUseCase()
    const result = await useCase.execute({ id, data: payload })

    if (result.isLeft()) {
      return reply.status(404).send({ message: result.value.message })
    }

    return reply.status(200).send(result.value)
  }
}
