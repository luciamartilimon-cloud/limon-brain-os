export default async function handler(req: any, res: any) {
  const token = req.headers['x-notion-token'] || process.env.NOTION_TOKEN || 'NOTION_TOKEN_PLACEHOLDER'
  const dbId = '3c37b70a-4887-80e1-882e-c1cc45868c33'

  const headers = {
    'Authorization': `Bearer ${token}`,
    'Notion-Version': '2022-06-28',
    'Content-Type': 'application/json'
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})
    const action = body.action || (req.method === 'GET' ? 'query' : '')

    if (action === 'query') {
      const response = await fetch(`https://api.notion.com/v1/databases/${dbId}/query`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          filter: {
            property: 'Estado',
            status: { does_not_equal: 'Hecha' }
          },
          sorts: [{ property: 'Fecha', direction: 'ascending' }]
        })
      })
      const data = await response.json()
      return res.status(response.status).json(data)
    }

    if (action === 'toggle') {
      const { pageId, completed } = body
      const response = await fetch(`https://api.notion.com/v1/pages/${pageId}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({
          properties: {
            Estado: {
              status: { name: completed ? 'Hecha' : 'Programada' }
            }
          }
        })
      })
      const data = await response.json()
      return res.status(response.status).json(data)
    }

    if (action === 'create') {
      const { title, date } = body
      const properties: any = {
        Nombre: { title: [{ text: { content: title } }] },
        Estado: { status: { name: 'Programada' } }
      }
      if (date) {
        properties.Fecha = { date: { start: date } }
      }
      const response = await fetch('https://api.notion.com/v1/pages', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          parent: { database_id: dbId },
          properties
        })
      })
      const data = await response.json()
      return res.status(response.status).json(data)
    }

    return res.status(400).json({ error: 'Invalid action' })
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Notion API error' })
  }
}
