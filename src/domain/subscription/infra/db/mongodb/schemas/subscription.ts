import { randomUUID } from 'node:crypto'
import { Schema, model } from 'mongoose'
import { getEnv } from '@/core/env'
import type { Subscription } from '@/domain/subscription/entities/subscription'

const SubscriptionSchema = new Schema<Subscription>(
  {
    id: {
      type: String,
      required: true,
      default: () => randomUUID()
    },
    name: { type: String, required: true, trim: true },
    provider: { type: String, required: false, default: null },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, default: 'BRL' },
    billingCycle: {
      type: String,
      required: true,
      enum: ['monthly', 'yearly']
    },
    nextBillingDate: { type: Date, required: true },
    cancelledAt: { type: Date, required: false, default: null },
    notes: { type: String, required: false, default: null },
    createdAt: { type: Date, required: true, default: Date.now },
    updatedAt: { type: Date, required: true, default: Date.now }
  },
  {
    collection:
      getEnv('NODE_ENV') === 'production'
        ? 'subscriptionsProd'
        : 'subscriptionsDev',
    timestamps: false,
    versionKey: false
  }
)

SubscriptionSchema.index({ name: 1 })
SubscriptionSchema.index({ nextBillingDate: 1 })
SubscriptionSchema.index({ cancelledAt: 1 })

const SubscriptionModel = model<Subscription>('Subscription', SubscriptionSchema)

export default SubscriptionModel
