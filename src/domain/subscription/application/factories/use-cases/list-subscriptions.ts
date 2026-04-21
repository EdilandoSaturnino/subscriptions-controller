import { ListSubscriptionsUseCase } from '../../use-cases/list-subscriptions'
import { SubscriptionMongoDbRepository } from '../repositories/mongodb/subscription-repository'

export function makeListSubscriptionsUseCase() {
  const repository = new SubscriptionMongoDbRepository()
  return new ListSubscriptionsUseCase(repository)
}
