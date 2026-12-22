import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Относительные пути: dist/ работает и в корне домена, и во вложенной папке.
  base: './',
  plugins: [react(), tailwindcss()],
  // Явный IPv4: иначе localhost может открыться только на ::1 и быть недоступен.
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
})
