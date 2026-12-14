# Reforge AI

**AI Content Repurposing SaaS** — Turn one piece of content into 10+ platform-optimized posts.

Micro-SaaS focused on creators and SMBs in the US, UK and Europe.

## Status

- Landing page: ready
- App UI (demo generation): ready
- Real AI backend: next (Day 3-5)
- Auth + payments: planned (Week 2)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Product positioning

**Problem**: Creators and small businesses spend hours rewriting the same idea for LinkedIn, X, Instagram, TikTok, Threads and newsletters.

**Solution**: Drop a URL, transcript or idea → get native posts for every selected platform in under 60 seconds.

**Pricing (planned)**
- Starter: Free (5 packs/month)
- Pro: $19/mo (60 packs + brand voice)
- Agency: $49/mo (unlimited + multi-workspace)

## Competitive landscape (Dec 2026)

| Tool            | Focus                  | From   | Gap we attack                  |
|-----------------|------------------------|--------|--------------------------------|
| Opus Clip       | Video → short clips    | $15    | Text & multi-platform writing  |
| Castmagic       | Audio/video → text     | $19-29 | Simpler UX + price             |
| Predis.ai       | Prompt → visual posts  | $19-32 | Source-based repurposing       |
| Blotato         | Write + publish        | $29    | Lower entry + better voice     |
| Repurpose.io    | Distribution only      | $35    | Actual content rewriting       |
| Taplio          | LinkedIn only          | $32-39 | Multi-platform                 |

**Our edge**: Source-agnostic (text + links + transcripts), multi-platform native writing, brand-voice lock, aggressive $19 entry price, extremely fast time-to-value.

## 14-day execution plan

### Days 1-2 (Done / In progress)
- [x] Market research & competitor pricing
- [x] Product name + positioning
- [x] Landing page
- [x] App shell with mock generation
- [ ] GitHub repo + Vercel project (pending full GitHub permissions)

### Days 3-5
- Real generation pipeline (Claude / GPT via API)
- Brand voice training (paste 3-5 past posts)
- Better prompt engineering per platform

### Days 6-8
- Auth (Clerk or Supabase)
- Usage limits + free tier enforcement
- Stripe checkout ($19 / $49)

### Days 9-11
- Export calendar (CSV / Notion / Metricool-ready)
- Basic analytics (which formats users keep)
- Polish UX + mobile

### Days 12-14
- Private beta launch (Product Hunt + LinkedIn + X)
- Collect 20-30 waitlist / paying users
- Iterate on feedback

## Tech stack

- Next.js 16 (App Router)
- TypeScript + Tailwind
- Vercel hosting
- AI: Anthropic / OpenAI (to be wired)
- Auth & payments: TBD (Clerk + Stripe recommended)

## Repo structure

```
src/app/
  page.tsx          → Landing
  app/page.tsx      → Product UI
```

---

Built and operated by AI agents under human direction.
