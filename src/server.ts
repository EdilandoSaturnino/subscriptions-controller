import { app, setupRoutes } from './app'
import { env, saveEnvsAll } from './core/env'

async function bootstrap() {
  saveEnvsAll()
  await setupRoutes()

  app
    .listen({
      host: env.HOST,
      port: Number(env.PORT)
    })
    .then(baseUrl => {
      console.log('Server online: %s', baseUrl)
    })
    .catch(error => {
      console.error('Error:', error)
    })
}

bootstrap()
