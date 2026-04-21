import { UpdateSubscriptionController } from '@/domain/subscription/http/controllers/update-subscription'

export function makeUpdateSubscriptionController() {
  return new UpdateSubscriptionController()
}
