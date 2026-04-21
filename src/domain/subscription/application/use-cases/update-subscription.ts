import { Either, left, right } from '@/core/either'
import { ResourceNotFoundError } from '@/core/errors/resource-not-found-error'
import type { Subscription } from '@/domain/subscription/entities/subscription'
import type {
  SubscriptionRepository,
  UpdateSubscriptionInput
} from '../factories/repositories/subscription-repository'

type UpdateSubscriptionRequest = {
  id: string
  data: UpdateSubscriptionInput
}

export class UpdateSubscriptionUseCase {
  constructor(private readonly subscriptionRepository: SubscriptionRepository) {}

  async execute({
    id,
    data
  }: UpdateSubscriptionRequest): Promise<Either<ResourceNotFoundError, Subscription>> {
    const updated = await this.subscriptionRepository.update(id, data)
    if (!updated) {
      return left(new ResourceNotFoundError())
    }
    return right(updated)
  }
}
