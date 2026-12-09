export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/hello') {
      return Response.json({
        message: 'Привет из Cloudflare Worker!',
        time: new Date().toISOString(),
      })
    }

    return new Response(null, { status: 404 })
  },
} satisfies ExportedHandler
