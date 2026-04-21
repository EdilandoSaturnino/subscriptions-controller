import { CreateSubscriptionUseCase } from '../../use-cases/create-subscription'
import { SubscriptionMongoDbRepository } from '../repositories/mongodb/subscription-repository'

export function makeCreateSubscriptionUseCase() {
  const repository = new SubscriptionMongoDbRepository()
  return new CreateSubscriptionUseCase(repository)
}
