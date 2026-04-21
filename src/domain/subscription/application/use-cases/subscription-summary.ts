import type { Subscription } from '@/domain/subscription/entities/subscription'
import type { SubscriptionRepository } from '../factories/repositories/subscription-repository'

export type SubscriptionSummary = {
  activeCount: number
  monthlyEquivalentTotalCents: number
  currency: string
}

function monthlyEquivalentCents(s: Subscription): number {
  if (s.billingCycle === 'yearly') {
    return Math.round(s.amount / 12)
  }
  return s.amount
}

export class SubscriptionSummaryUseCase {
  constructor(private readonly subscriptionRepository: SubscriptionRepository) {}

  async execute(): Promise<SubscriptionSummary> {
    const active = await this.subscriptionRepository.findAll(true)
    const currency = active[0]?.currency ?? 'BRL'
    const monthlyEquivalentTotalCents = active.reduce(
      (sum, s) => sum + monthlyEquivalentCents(s),
      0
    )
    return {
      activeCount: active.length,
      monthlyEquivalentTotalCents,
      currency
    }
  }
}
