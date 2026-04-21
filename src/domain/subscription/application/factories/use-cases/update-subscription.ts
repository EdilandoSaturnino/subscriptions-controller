import { UpdateSubscriptionUseCase } from '../../use-cases/update-subscription'
import { SubscriptionMongoDbRepository } from '../repositories/mongodb/subscription-repository'

export function makeUpdateSubscriptionUseCase() {
  const repository = new SubscriptionMongoDbRepository()
  return new UpdateSubscriptionUseCase(repository)
}
