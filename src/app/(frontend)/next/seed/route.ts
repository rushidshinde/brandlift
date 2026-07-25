export async function POST(): Promise<Response> {
  return new Response('Seed endpoint disabled.', { status: 403 })
}
