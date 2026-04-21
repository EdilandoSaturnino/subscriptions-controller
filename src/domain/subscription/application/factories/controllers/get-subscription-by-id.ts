import { GetSubscriptionByIdController } from '@/domain/subscription/http/controllers/get-subscription-by-id'

export function makeGetSubscriptionByIdController() {
  return new GetSubscriptionByIdController()
}
