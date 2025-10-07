export const runtime = "nodejs";

import { runWorkflow } from "@/lib/agents/seanGmailAgent";

export async function POST(request: Request): Promise<Response> {
  try {
    const body = await request.json().catch(() => ({}));

    if (!body || typeof body.input_as_text !== "string") {
      return new Response(
        JSON.stringify({ error: "Missing input_as_text" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const result = await runWorkflow({ input_as_text: body.input_as_text });

    return new Response(JSON.stringify({ success: true, result }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("/api/workflows/sean-gmail error", err);
    return new Response(JSON.stringify({ error: "Internal error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
