import type { Subscription } from '@/domain/subscription/entities/subscription'
import type {
  CreateSubscriptionInput,
  SubscriptionRepository
} from '../factories/repositories/subscription-repository'

export class CreateSubscriptionUseCase {
  constructor(private readonly subscriptionRepository: SubscriptionRepository) {}

  async execute(data: CreateSubscriptionInput): Promise<Subscription> {
    return this.subscriptionRepository.create(data)
  }
}
