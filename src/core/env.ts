import { z } from 'zod'

export const envSchema = z.object({
  NODE_ENV: z.enum(['production', 'development']).default('development'),
  HOST: z.string().default('0.0.0.0'),
  PORT: z.coerce.number().default(3334),
  APP_SECRET: z.string().min(1),
  DATABASE_URL: z.url()
})

type EnvSchema = z.infer<typeof envSchema>

let _env = envSchema.safeParse(process.env)
export let env: EnvSchema

export function getEnv<K extends keyof z.infer<typeof envSchema>>(
  key: K
): z.infer<typeof envSchema>[K] {
  return _env.data?.[key] as z.infer<typeof envSchema>[K]
}

export function saveEnvsAll() {
  const envVar = envSchema.safeParse(process.env)

  if (envVar.success === false) {
    console.error('❌ Invalid environment variables', envVar.error.format())
    throw new Error('Invalid environment variables.')
  }

  env = envVar.data
  _env = envVar
}
