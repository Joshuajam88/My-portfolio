import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    base: process.env.GITHUB_ACTIONS === 'true' ? '/portfolio-site-complete/' : '/',
    server: {
        port: 8000
    },
    build: {
        chunkSizeWarningLimit: 1000
    }
})