import { CancelSubscriptionController } from '@/domain/subscription/http/controllers/cancel-subscription'

export function makeCancelSubscriptionController() {
  return new CancelSubscriptionController()
}
