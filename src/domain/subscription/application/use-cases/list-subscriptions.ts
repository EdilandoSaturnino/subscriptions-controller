import type { Subscription } from '@/domain/subscription/entities/subscription'
import type { SubscriptionRepository } from '@/domain/subscription/application/factories/repositories/subscription-repository'

type ListSubscriptionsRequest = {
  activeOnly?: boolean
}

export class ListSubscriptionsUseCase {
  constructor(private readonly subscriptionRepository: SubscriptionRepository) {}

  async execute({ activeOnly = true }: ListSubscriptionsRequest): Promise<Subscription[]> {
    return this.subscriptionRepository.findAll(activeOnly)
  }
}
