import { env } from '@/core/env'
import mongoose from 'mongoose'

export const connect = async () => {
  try {
    if (!env.DATABASE_URL) {
      throw new Error('URL de conexão não existente')
    }

    let timeout = 25
    while (mongoose.connection.readyState !== 1) {
      if (timeout === 0) {
        throw new Error('Timeout occured with mongoose connection')
      }
      await mongoose.connect(env.DATABASE_URL, {
        socketTimeoutMS: 0,
        connectTimeoutMS: 0,
        directConnection: true
      })
      timeout--
    }
    console.log('🔑 MONGODB connected!')
  } catch (err) {
    throw new Error('⛔️ MONGODB Error' + err)
  }
}
