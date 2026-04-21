import { FastifyReply, FastifyRequest } from 'fastify'
import { env } from '@/core/env'

export async function verifyApiKey(request: FastifyRequest, reply: FastifyReply) {
  const apiKey = (request.headers['x-api-key'] || '') as string
  if (!apiKey || apiKey !== env.APP_SECRET) {
    return reply.status(401).send({ message: 'Unauthorized.' })
  }
}
