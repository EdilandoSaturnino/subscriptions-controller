import type { Subscription } from '@/domain/subscription/entities/subscription'
import SubscriptionModel from '@/domain/subscription/infra/db/mongodb/schemas/subscription'
import type {
  CreateSubscriptionInput,
  SubscriptionRepository,
  UpdateSubscriptionInput
} from '../subscription-repository'

function toSubscription(
  doc: Record<string, unknown> | null | undefined
): Subscription | null {
  if (!doc) return null
  const { _id: _mongoId, ...rest } = doc
  return rest as Subscription
}

export class SubscriptionMongoDbRepository implements SubscriptionRepository {
  async create(data: CreateSubscriptionInput): Promise<Subscription> {
    const now = new Date()
    const created = await SubscriptionModel.create({
      ...data,
      cancelledAt: null,
      createdAt: now,
      updatedAt: now
    })
    return toSubscription(created.toObject()) as Subscription
  }

  async findById(id: string): Promise<Subscription | null> {
    const doc = await SubscriptionModel.findOne({ id }).lean<Record<string, unknown>>()
    return toSubscription(doc)
  }

  async findAll(activeOnly: boolean): Promise<Subscription[]> {
    const filter = activeOnly ? { cancelledAt: null } : {}
    const docs = await SubscriptionModel.find(filter)
      .sort({ nextBillingDate: 1 })
      .lean<Record<string, unknown>[]>()
    return docs.map(d => toSubscription(d) as Subscription)
  }

  async update(id: string, data: UpdateSubscriptionInput): Promise<Subscription | null> {
    const updated = await SubscriptionModel.findOneAndUpdate(
      { id },
      { $set: { ...data, updatedAt: new Date() } },
      { new: true }
    ).lean<Record<string, unknown> | null>()
    return toSubscription(updated)
  }

  async cancel(id: string): Promise<Subscription | null> {
    const updated = await SubscriptionModel.findOneAndUpdate(
      { id, cancelledAt: null },
      { $set: { cancelledAt: new Date(), updatedAt: new Date() } },
      { new: true }
    ).lean<Record<string, unknown> | null>()
    return toSubscription(updated)
  }
}
