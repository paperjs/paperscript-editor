import { defineConfig } from 'vite'

// Builds the worker of the language service. The other modules are used as
// they are.
export default defineConfig({
  build: {
    lib: {
      entry: 'src/worker.js',
      formats: ['iife'],
      name: 'worker',
      fileName: () => 'worker.js'
    }
  }
})
