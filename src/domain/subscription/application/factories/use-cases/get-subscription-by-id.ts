import { GetSubscriptionByIdUseCase } from '../../use-cases/get-subscription-by-id'
import { SubscriptionMongoDbRepository } from '../repositories/mongodb/subscription-repository'

export function makeGetSubscriptionByIdUseCase() {
  const repository = new SubscriptionMongoDbRepository()
  return new GetSubscriptionByIdUseCase(repository)
}
