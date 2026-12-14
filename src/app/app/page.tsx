"use client";

import { useState } from "react";
import Link from "next/link";

const PLATFORMS = [
  { id: "linkedin", label: "LinkedIn", emoji: "💼" },
  { id: "x", label: "X / Twitter", emoji: "𝕏" },
  { id: "instagram", label: "Instagram", emoji: "📸" },
  { id: "tiktok", label: "TikTok", emoji: "🎵" },
  { id: "threads", label: "Threads", emoji: "🧵" },
  { id: "newsletter", label: "Newsletter", emoji: "✉️" },
];

export default function AppPage() {
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState<string[]>(["linkedin", "x", "instagram"]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Record<string, string> | null>(null);
  const [error, setError] = useState<string | null>(null);

  function togglePlatform(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  }

  async function handleGenerate() {
    if (!input.trim() || selected.length === 0) return;
    setLoading(true);
    setResults(null);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: input, platforms: selected }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Generation failed");
        return;
      }

      setResults(data.results);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
              R
            </div>
            <span className="text-lg font-semibold">Reforge AI</span>
          </Link>
          <div className="text-sm text-zinc-500">5 free packs remaining · Demo mode</div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="text-2xl font-bold tracking-tight">Create a content pack</h1>
        <p className="mt-1 text-zinc-400">
          Paste a URL, transcript or idea. We generate optimized posts for your selected platforms.
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">
              Source content
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste a blog URL, YouTube transcript, podcast notes, or just write a rough idea..."
              rows={6}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-zinc-300">
              Platforms
            </label>
            <div className="flex flex-wrap gap-3">
              {PLATFORMS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => togglePlatform(p.id)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                    selected.includes(p.id)
                      ? "border-indigo-500 bg-indigo-600/20 text-indigo-300"
                      : "border-zinc-700 text-zinc-400 hover:border-zinc-500"
                  }`}
                >
                  <span>{p.emoji}</span>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !input.trim() || selected.length === 0}
            className="rounded-xl bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition"
          >
            {loading ? "Generating pack..." : "Generate content pack"}
          </button>

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}
        </div>

        {results && (
          <div className="mt-12 space-y-6">
            <h2 className="text-xl font-semibold">Your content pack</h2>
            {Object.entries(results).map(([platform, text]) => {
              const meta = PLATFORMS.find((p) => p.id === platform);
              return (
                <div
                  key={platform}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-medium">
                      <span>{meta?.emoji}</span>
                      {meta?.label}
                    </div>
                    <button
                      onClick={() => navigator.clipboard.writeText(text)}
                      className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 transition"
                    >
                      Copy
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-300">
                    {text}
                  </pre>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
