import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

/**
 * Dev-only Vite plugin that saves uploaded images into `public/assets/`
 * when running `npm run dev` locally.
 */
function localAssetUploadPlugin() {
  return {
    name: 'local-asset-upload',
    configureServer(server) {
      server.middlewares.use('/__api/upload-asset', (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }

        let body = ''
        req.on('data', (chunk) => {
          body += chunk
          if (body.length > 12 * 1024 * 1024) {
            res.statusCode = 413
            res.end(JSON.stringify({ error: 'Payload too large' }))
            req.destroy()
          }
        })

        req.on('end', () => {
          try {
            const { filename = 'image.jpg', dataUrl } = JSON.parse(body)
            const match = String(dataUrl || '').match(
              /^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/i
            )
            if (!match) {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid image data URL' }))
              return
            }

            const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase()
            const baseName = path
              .basename(filename, path.extname(filename))
              .replace(/[^a-zA-Z0-9_-]/g, '-')
              .slice(0, 40) || 'image'
            const safeName = `${Date.now()}-${baseName}.${ext}`

            const assetsDir = path.resolve(process.cwd(), 'public', 'assets')
            fs.mkdirSync(assetsDir, { recursive: true })
            fs.writeFileSync(
              path.join(assetsDir, safeName),
              Buffer.from(match[2], 'base64')
            )

            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ url: `/assets/${safeName}` }))
          } catch {
            res.statusCode = 400
            res.end(JSON.stringify({ error: 'Failed to save asset' }))
          }
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localAssetUploadPlugin()],
})
