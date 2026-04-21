import path from 'node:path'
import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/server.ts'],
  outDir: 'dist',
  clean: true,
  format: ['cjs'],
  target: 'es2020',
  external: ['mongoose', 'fastify'],
  esbuildOptions(options) {
    options.alias = {
      '@': path.resolve(__dirname, 'src')
    }
  }
})
