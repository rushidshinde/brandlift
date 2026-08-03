import { getLlmsFullTxtContent } from '@/utilities/getLlmsData'
import { isNonDefaultLocale, type TypedLocale } from '@/utilities/locale'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params

  if (!isNonDefaultLocale(locale)) {
    return new Response('Not Found', { status: 404 })
  }

  const content = await getLlmsFullTxtContent(locale as TypedLocale)

  if (!content) {
    return new Response('Not Found', { status: 404 })
  }

  return new Response(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
