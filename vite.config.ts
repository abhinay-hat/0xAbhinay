import { execSync } from 'node:child_process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Shown in the footer colophon: the site reports which commit it is running.
function commit() {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)
  try {
    return execSync('git rev-parse --short HEAD').toString().trim()
  } catch {
    return 'dev'
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __COMMIT__: JSON.stringify(commit()),
    // en-CA formats as ISO (YYYY-MM-DD); dated in Hyderabad, not UTC.
    __BUILT__: JSON.stringify(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })),
  },
})
