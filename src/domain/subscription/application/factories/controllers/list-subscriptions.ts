import { ListSubscriptionsController } from '@/domain/subscription/http/controllers/list-subscriptions'

export function makeListSubscriptionsController() {
  return new ListSubscriptionsController()
}
