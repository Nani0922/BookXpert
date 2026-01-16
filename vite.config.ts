import { defineConfig } from 'vite'

// Dynamically import the ESM-only plugin at runtime to avoid `require` loading issues
export default defineConfig(async () => {
  const react = (await import('@vitejs/plugin-react')).default
  return {
    plugins: [react()],
  }
})
