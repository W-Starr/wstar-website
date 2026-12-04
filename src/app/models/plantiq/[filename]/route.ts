// Retired public model URLs must never serve an attachment.
export function GET() {
  return new Response(null, { status: 410, headers: { "Cache-Control": "no-store" } });
}
