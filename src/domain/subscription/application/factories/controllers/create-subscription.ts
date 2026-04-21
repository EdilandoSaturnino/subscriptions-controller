import { CreateSubscriptionController } from '@/domain/subscription/http/controllers/create-subscription'

export function makeCreateSubscriptionController() {
  return new CreateSubscriptionController()
}
