import { SubscriptionSummaryController } from '@/domain/subscription/http/controllers/subscription-summary'

export function makeSubscriptionSummaryController() {
  return new SubscriptionSummaryController()
}
