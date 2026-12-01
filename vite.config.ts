import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from https://9faish.github.io/Portfolio/
export default defineConfig({ base: '/Portfolio/', plugins: [react()] })
