import { Either, left, right } from '@/core/either'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import type { Subscription } from '@/domain/subscription/entities/subscription'
import type { SubscriptionRepository } from '../factories/repositories/subscription-repository'

export class GetSubscriptionByIdUseCase {
  constructor(private readonly subscriptionRepository: SubscriptionRepository) {}

  async execute(id: string): Promise<Either<ResourceNotFoundError, Subscription>> {
    const found = await this.subscriptionRepository.findById(id)
    if (!found) {
      return left(new ResourceNotFoundError())
    }
    return right(found)
  }
}
