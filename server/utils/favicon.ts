export function serveFavicon(event: Parameters<typeof setResponseHeader>[0], base64: string, contentType: string) {
  setResponseHeader(event, 'Content-Type', contentType)
  setResponseHeader(event, 'Cache-Control', 'public, max-age=86400')
  return Buffer.from(base64, 'base64')
}
