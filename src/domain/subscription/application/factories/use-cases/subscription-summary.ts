import { SubscriptionSummaryUseCase } from '../../use-cases/subscription-summary'
import { SubscriptionMongoDbRepository } from '../repositories/mongodb/subscription-repository'

export function makeSubscriptionSummaryUseCase() {
  const repository = new SubscriptionMongoDbRepository()
  return new SubscriptionSummaryUseCase(repository)
}
