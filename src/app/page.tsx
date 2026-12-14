import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Nav */}
      <nav className="border-b border-zinc-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
              R
            </div>
            <span className="text-lg font-semibold tracking-tight">Reforge AI</span>
          </div>
          <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <a href="#how" className="hover:text-white transition">How it works</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/app"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition"
            >
              Start Free
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-20 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-xs text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Now in private beta — limited spots
        </div>
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          One piece of content.
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            10+ platform-ready posts.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
          Turn a blog, video transcript, podcast or idea into optimized posts for LinkedIn, X, Instagram, TikTok, Threads and newsletters — in under 60 seconds.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/app"
            className="rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500 transition"
          >
            Generate your first pack — free
          </Link>
          <a
            href="#how"
            className="rounded-xl border border-zinc-700 px-8 py-3.5 text-base font-medium text-zinc-300 hover:border-zinc-500 transition"
          >
            See how it works
          </a>
        </div>
        <p className="mt-4 text-sm text-zinc-500">No credit card required · 5 free packs</p>
      </section>

      {/* Social proof bar */}
      <section className="border-y border-zinc-800 bg-zinc-900/50 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-6 text-sm text-zinc-500">
          <span>Built for creators & SMBs in the US, UK & Europe</span>
          <span className="hidden sm:inline">•</span>
          <span>Saves 8–12 hours per week</span>
          <span className="hidden sm:inline">•</span>
          <span>Native voice matching</span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight">Everything you need to scale content</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-zinc-400">
          Stop rewriting the same idea for every platform. Reforge does the heavy lifting.
        </p>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Multi-format input",
              desc: "Paste a URL, drop a transcript, upload a video link or just type a rough idea. We handle the rest.",
            },
            {
              title: "Platform-native output",
              desc: "LinkedIn long-form, X threads, Instagram carousels, TikTok hooks, newsletter snippets — each optimized for the algorithm.",
            },
            {
              title: "Brand voice lock",
              desc: "Train once on your past posts. Every future pack matches your tone, vocabulary and style.",
            },
            {
              title: "One-click copy & calendar",
              desc: "Copy individual posts or export a full content calendar ready for your scheduler.",
            },
            {
              title: "Fast & affordable",
              desc: "Most packs ready in under 45 seconds. Plans start at $19/mo — less than one freelanced post.",
            },
            {
              title: "Built for growth",
              desc: "Track which formats convert best and double down. Simple analytics that matter.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-zinc-700 transition"
            >
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t border-zinc-800 bg-zinc-900/30 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">From idea to posts in 3 steps</h2>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              { step: "01", title: "Drop your source", text: "Blog URL, YouTube link, transcript, PDF or free-form notes." },
              { step: "02", title: "Choose platforms", text: "Select LinkedIn, X, Instagram, TikTok, Threads, newsletter or all." },
              { step: "03", title: "Get ready-to-post content", text: "Review, tweak if needed, copy or export. Done." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600/20 text-sm font-bold text-indigo-400">
                  {s.step}
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight">Simple, transparent pricing</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-zinc-400">
          Start free. Upgrade when you see the time savings.
        </p>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {/* Free */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8">
            <h3 className="text-lg font-semibold">Starter</h3>
            <p className="mt-1 text-sm text-zinc-400">For testing the workflow</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold">$0</span>
              <span className="text-zinc-500">/forever</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-zinc-300">
              <li>• 5 content packs / month</li>
              <li>• 4 platforms</li>
              <li>• Basic templates</li>
              <li>• Community support</li>
            </ul>
            <Link
              href="/app"
              className="mt-8 block w-full rounded-xl border border-zinc-700 py-3 text-center text-sm font-medium hover:border-zinc-500 transition"
            >
              Get started
            </Link>
          </div>

          {/* Pro */}
          <div className="relative rounded-2xl border-2 border-indigo-500 bg-zinc-900 p-8 shadow-xl shadow-indigo-500/10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-medium">
              Most popular
            </div>
            <h3 className="text-lg font-semibold">Pro</h3>
            <p className="mt-1 text-sm text-zinc-400">For serious creators & founders</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold">$19</span>
              <span className="text-zinc-500">/month</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-zinc-300">
              <li>• 60 content packs / month</li>
              <li>• All platforms + newsletter</li>
              <li>• Brand voice training</li>
              <li>• Calendar export</li>
              <li>• Priority generation</li>
            </ul>
            <Link
              href="/app"
              className="mt-8 block w-full rounded-xl bg-indigo-600 py-3 text-center text-sm font-semibold text-white hover:bg-indigo-500 transition"
            >
              Start Pro trial
            </Link>
          </div>

          {/* Agency */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8">
            <h3 className="text-lg font-semibold">Agency</h3>
            <p className="mt-1 text-sm text-zinc-400">For teams & client work</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="text-4xl font-bold">$49</span>
              <span className="text-zinc-500">/month</span>
            </div>
            <ul className="mt-8 space-y-3 text-sm text-zinc-300">
              <li>• Unlimited packs</li>
              <li>• 5 workspaces / clients</li>
              <li>• Team seats</li>
              <li>• API access (soon)</li>
              <li>• White-label export</li>
            </ul>
            <Link
              href="/app"
              className="mt-8 block w-full rounded-xl border border-zinc-700 py-3 text-center text-sm font-medium hover:border-zinc-500 transition"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-zinc-800 bg-gradient-to-b from-indigo-950/40 to-zinc-950 py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Stop rewriting. Start scaling.</h2>
          <p className="mt-4 text-zinc-400">
            Join the private beta and get your first 5 content packs free.
          </p>
          <Link
            href="/app"
            className="mt-8 inline-block rounded-xl bg-indigo-600 px-10 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition"
          >
            Claim your free packs →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-indigo-600 text-xs font-bold text-white">
              R
            </div>
            <span>Reforge AI</span>
          </div>
          <p>© 2026 Reforge AI. Built for creators who move fast.</p>
        </div>
      </footer>
    </div>
  );
}
