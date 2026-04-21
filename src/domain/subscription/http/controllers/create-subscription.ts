import { FastifyReply, FastifyRequest } from 'fastify'
import { makeCreateSubscriptionUseCase } from '../../application/factories/use-cases/create-subscription'
import { createSubscriptionSchema } from './schemas/subscription-schemas'

export class CreateSubscriptionController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const payload = createSubscriptionSchema.parse(request.body)

    const useCase = makeCreateSubscriptionUseCase()
    const subscription = await useCase.execute({
      name: payload.name,
      provider: payload.provider ?? null,
      amount: payload.amount,
      currency: payload.currency,
      billingCycle: payload.billingCycle,
      nextBillingDate: payload.nextBillingDate,
      notes: payload.notes ?? null
    })

    return reply.status(201).send(subscription)
  }
}
