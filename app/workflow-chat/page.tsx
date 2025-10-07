"use client";

import { useState } from "react";

export default function WorkflowChatPage() {
  const [input, setInput] = useState("Show me my most recent emails");
  const [loading, setLoading] = useState(false);
  const [outputText, setOutputText] = useState<string | null>(null);
  const [raw, setRaw] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const send = async () => {
    setLoading(true);
    setOutputText(null);
    setRaw(null);
    setError(null);

    try {
      const res = await fetch("/api/workflows/sean-gmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input_as_text: input }),
      });

      const data = await res.json().catch(() => null);
      setRaw(data);

      if (!res.ok) {
        setError(data?.error ?? `Request failed: ${res.status}`);
      } else {
        setOutputText(data?.result?.output_text ?? "(no output_text)");
      }
    } catch (e: any) {
      setError(String(e?.message ?? e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="p-6">
      <h1 className="mb-4 text-2xl font-semibold">Workflow chat (test)</h1>

      <label className="block mb-2 font-medium">Message</label>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full mb-3 h-28 rounded border p-3"
      />

      <div className="flex gap-2 mb-6">
        <button
          disabled={loading}
          onClick={send}
          className="rounded bg-slate-800 px-4 py-2 text-white disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send"}
        </button>
        <button
          type="button"
          onClick={() => {
            setInput("Show me my most recent emails");
            setOutputText(null);
            setRaw(null);
            setError(null);
          }}
          className="rounded border px-4 py-2"
        >
          Reset
        </button>
      </div>

      <section className="mb-6">
        <h2 className="font-medium">Output</h2>
        {error ? (
          <div className="mt-2 text-red-600">{error}</div>
        ) : (
          <div className="mt-2">
            <pre className="whitespace-pre-wrap rounded bg-slate-100 p-3">
              {outputText ?? (loading ? "Waiting for response..." : "no response yet")}
            </pre>
          </div>
        )}
      </section>

      <section>
        <h2 className="font-medium">Raw response</h2>
        <div className="mt-2">
          <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded bg-slate-50 p-3 text-sm">
            {raw ? JSON.stringify(raw, null, 2) : "(no raw response yet)"}
          </pre>
        </div>
      </section>
    </main>
  );
}
