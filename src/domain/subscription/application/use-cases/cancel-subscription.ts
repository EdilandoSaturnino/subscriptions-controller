import { Either, left, right } from '@/core/either'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import type { Subscription } from '@/domain/subscription/entities/subscription'
import type { SubscriptionRepository } from '../factories/repositories/subscription-repository'

export class CancelSubscriptionUseCase {
  constructor(private readonly subscriptionRepository: SubscriptionRepository) {}

  async execute(id: string): Promise<Either<ResourceNotFoundError, Subscription>> {
    const cancelled = await this.subscriptionRepository.cancel(id)
    if (!cancelled) {
      return left(new ResourceNotFoundError())
    }
    return right(cancelled)
  }
}
