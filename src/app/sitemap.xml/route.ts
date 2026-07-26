import { getSitemapData } from '@/utilities/getSitemapData'

export async function GET() {
  const sitemapData = await getSitemapData()

  return new Response(sitemapData.rawXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
