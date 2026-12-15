export const runtime = "edge";

const headers = { "Cache-Control": "no-store" };

export function GET() {
  return Response.json({ service: "mercadolivre-notifications", status: "ok" }, { headers });
}

// Public, untrusted notifications. Acknowledge only. Never follow resource URLs
// or mutate the catalog without independent verification through the API.
export async function POST(request: Request) {
  const limit = 16384;
  if (Number(request.headers.get("content-length")) > limit) {
    return new Response(null, { status: 413 });
  }
  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });

  try {
    const decoder = new TextDecoder();
    let size = 0;
    let body = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        void reader.cancel().catch(() => {});
        return new Response(null, { status: 413 });
      }
      body += decoder.decode(value, { stream: true });
    }
    const event = JSON.parse(body + decoder.decode());
    if (typeof event?.topic !== "string" || !event.topic.trim() ||
        typeof event.resource !== "string" || !event.resource.trim()) {
      return new Response(null, { status: 400 });
    }
    return Response.json({ received: true }, { status: 200, headers });
  } catch {
    return new Response(null, { status: 400 });
  }
}
