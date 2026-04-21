import type { BillingCycle, Subscription } from '@/domain/subscription/entities/subscription'

export type CreateSubscriptionInput = {
  name: string
  provider: string | null
  amount: number
  currency: string
  billingCycle: BillingCycle
  nextBillingDate: Date
  notes: string | null
}

export type UpdateSubscriptionInput = Partial<
  Pick<
    Subscription,
    | 'name'
    | 'provider'
    | 'amount'
    | 'currency'
    | 'billingCycle'
    | 'nextBillingDate'
    | 'notes'
  >
>

export type SubscriptionRepository = {
  create(data: CreateSubscriptionInput): Promise<Subscription>
  findById(id: string): Promise<Subscription | null>
  findAll(activeOnly: boolean): Promise<Subscription[]>
  update(id: string, data: UpdateSubscriptionInput): Promise<Subscription | null>
  cancel(id: string): Promise<Subscription | null>
}
