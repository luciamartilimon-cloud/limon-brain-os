import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function localNotionMiddleware() {
  return {
    name: 'local-notion-api',
    configureServer(server: any) {
      server.middlewares.use('/api/notion', async (req: any, res: any) => {
        const chunks: Buffer[] = []
        req.on('data', (c: Buffer) => chunks.push(c))
        req.on('end', async () => {
          try {
            const raw = Buffer.concat(chunks).toString('utf8')
            const body = raw ? JSON.parse(raw) : {}
            const token = req.headers['x-notion-token'] || 'NOTION_TOKEN_PLACEHOLDER'
            const dbId = '3c37b70a-4887-80e1-882e-c1cc45868c33'
            const headers = {
              'Authorization': `Bearer ${token}`,
              'Notion-Version': '2022-06-28',
              'Content-Type': 'application/json'
            }

            const action = body.action || (req.method === 'GET' ? 'query' : '')
            let upstreamRes: Response

            if (action === 'query') {
              upstreamRes = await fetch(`https://api.notion.com/v1/databases/${dbId}/query`, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                  filter: { property: 'Estado', status: { does_not_equal: 'Hecha' } },
                  sorts: [{ property: 'Fecha', direction: 'ascending' }]
                })
              })
            } else if (action === 'toggle') {
              upstreamRes = await fetch(`https://api.notion.com/v1/pages/${body.pageId}`, {
                method: 'PATCH',
                headers,
                body: JSON.stringify({
                  properties: { Estado: { status: { name: body.completed ? 'Hecha' : 'Programada' } } }
                })
              })
            } else if (action === 'create') {
              const properties: any = {
                Nombre: { title: [{ text: { content: body.title } }] },
                Estado: { status: { name: 'Programada' } }
              }
              if (body.date) properties.Fecha = { date: { start: body.date } }
              upstreamRes = await fetch('https://api.notion.com/v1/pages', {
                method: 'POST',
                headers,
                body: JSON.stringify({ parent: { database_id: dbId }, properties })
              })
            } else {
              res.statusCode = 400
              res.end(JSON.stringify({ error: 'Invalid action' }))
              return
            }

            const text = await upstreamRes.text()
            res.statusCode = upstreamRes.status
            res.setHeader('Content-Type', 'application/json')
            res.end(text)
          } catch (e: any) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: e.message }))
          }
        })
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localNotionMiddleware()],
  server: {
    port: 3000,
    host: true
  }
})
