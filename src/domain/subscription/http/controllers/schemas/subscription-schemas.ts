import { z } from 'zod'

export const createSubscriptionSchema = z.object({
  name: z.string().min(1),
  provider: z.string().nullable().optional(),
  amount: z.coerce.number().int().positive(),
  currency: z.string().min(3).max(3).default('BRL'),
  billingCycle: z.enum(['monthly', 'yearly']),
  nextBillingDate: z.coerce.date(),
  notes: z.string().nullable().optional()
})

export const updateSubscriptionSchema = z
  .object({
    name: z.string().min(1).optional(),
    provider: z.string().nullable().optional(),
    amount: z.coerce.number().int().positive().optional(),
    currency: z.string().min(3).max(3).optional(),
    billingCycle: z.enum(['monthly', 'yearly']).optional(),
    nextBillingDate: z.coerce.date().optional(),
    notes: z.string().nullable().optional()
  })
  .strict()

export const listSubscriptionsQuerySchema = z.object({
  activeOnly: z
    .union([z.literal('true'), z.literal('false')])
    .optional()
    .transform(v => (v === undefined ? true : v === 'true'))
})

export const subscriptionIdParamsSchema = z.object({
  id: z.string().uuid()
})
