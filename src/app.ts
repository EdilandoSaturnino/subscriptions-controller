import { fastify } from 'fastify'
import { ZodError } from 'zod'

import { connect } from './database/mongo'
import { routes } from './routes'

export const app = fastify({ logger: true })

export async function setupRoutes() {
  await connect()
  routes(app)
}

app.setErrorHandler((error, _, reply) => {
  console.error(error)

  if (error instanceof ZodError) {
    return reply.status(400).send({
      message: 'Validation error.',
      issues: error.issues.map(erro => ({
        path: erro.path.join('.'),
        message: erro.message
      }))
    })
  }

  return reply.status(500).send({ message: 'Internal server error' })
})
