import { execSync } from 'node:child_process'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import { seo } from './seo.ts'

// Shown on the About page: the site reports which commit it is running.
function commit() {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)
  try {
    return execSync('git rev-parse --short HEAD').toString().trim()
  } catch {
    return 'dev'
  }
}

const page = (f: string) => resolve(import.meta.dirname, f)

export default defineConfig({
  plugins: [
    seo(),
    {
      // Vite rewrites entry scripts and drops blocking="render". The pages need it so the
      // project title exists before a cross-document view transition takes its snapshot.
      name: 'render-blocking-entry',
      transformIndexHtml: {
        order: 'post',
        handler: html => html.replace(/<script type="module" crossorigin/g, '<script type="module" blocking="render" crossorigin'),
      },
    },
  ],
  define: {
    __COMMIT__: JSON.stringify(commit()),
    // en-CA formats as ISO (YYYY-MM-DD); dated in Hyderabad, not UTC.
    __BUILT__: JSON.stringify(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })),
  },
  build: {
    rollupOptions: {
      input: { index: page('index.html'), work: page('work.html'), project: page('project.html'), about: page('about.html'), lab: page('lab.html'), backstage: page('backstage.html'), build: page('build.html'), notes: page('notes.html'), note: page('note.html') },
    },
  },
})
