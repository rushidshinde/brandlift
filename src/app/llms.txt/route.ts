import { getLlmsTxtContent } from '@/utilities/getLlmsData'
import { DEFAULT_LOCALE } from '@/utilities/locale'

export async function GET() {
  const content = await getLlmsTxtContent(DEFAULT_LOCALE)

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
