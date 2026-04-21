import { CancelSubscriptionUseCase } from '../../use-cases/cancel-subscription'
import { SubscriptionMongoDbRepository } from '../repositories/mongodb/subscription-repository'

export function makeCancelSubscriptionUseCase() {
  const repository = new SubscriptionMongoDbRepository()
  return new CancelSubscriptionUseCase(repository)
}
