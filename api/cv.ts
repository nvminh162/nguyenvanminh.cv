import type { IncomingMessage, ServerResponse } from 'node:http'
import { cvUrl } from '../src/cv.js'

export default async function serveCv(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }

  try {
    const response = await fetch(cvUrl, { signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error(`CV download failed (HTTP ${response.status})`)
    const pdf = Buffer.from(await response.arrayBuffer())
    if (pdf.toString('ascii', 0, 5) !== '%PDF-') throw new Error('Invalid CV PDF')

    res.writeHead(200, {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline',
      'Content-Length': pdf.length,
      'Cache-Control': 'public, max-age=0, s-maxage=60, stale-if-error=86400',
    }).end(req.method === 'HEAD' ? undefined : pdf)
  } catch (error) {
    console.error(error)
    res.writeHead(502).end('CV temporarily unavailable')
  }
}
