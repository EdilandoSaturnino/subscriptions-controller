export type BillingCycle = 'monthly' | 'yearly'

export type Subscription = {
  id: string
  name: string
  provider: string | null
  amount: number
  currency: string
  billingCycle: BillingCycle
  nextBillingDate: Date
  cancelledAt: Date | null
  notes: string | null
  createdAt: Date
  updatedAt: Date
}
