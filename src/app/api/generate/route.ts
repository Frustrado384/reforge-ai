import { NextRequest, NextResponse } from "next/server";

const PLATFORM_PROMPTS: Record<string, string> = {
  linkedin: `Write a professional LinkedIn post (150-300 words). Start with a strong hook, use short paragraphs, include 1-2 insights, and end with a question. Tone: thoughtful founder/creator. No hashtags overload.`,
  x: `Write a concise X/Twitter post or short thread (max 280 chars for single, or 3-5 short tweets). Punchy, opinionated, high signal. Use line breaks.`,
  instagram: `Write an Instagram caption (100-200 words). Conversational, emotional, use line breaks and 3-5 relevant emojis. End with a soft CTA.`,
  tiktok: `Write a TikTok-style caption + hook script (under 150 words). Start with a strong POV or question hook for the first 1.5 seconds.`,
  threads: `Write a Threads post. Casual, conversational, slightly longer than X. Authentic voice.`,
  newsletter: `Write a short newsletter section or subject + opening paragraph. Subject line under 50 chars. Body: engaging, value-first.`,
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { source, platforms } = body as {
      source?: string;
      platforms?: string[];
    };

    if (!source || typeof source !== "string" || source.trim().length < 10) {
      return NextResponse.json(
        { error: "Source content is required (min 10 characters)" },
        { status: 400 }
      );
    }

    if (!platforms || !Array.isArray(platforms) || platforms.length === 0) {
      return NextResponse.json(
        { error: "At least one platform is required" },
        { status: 400 }
      );
    }

    // TODO: Replace with real LLM call (Anthropic Claude / OpenAI)
    // For now: structured mock that demonstrates the product

    const results: Record<string, string> = {};

    for (const platform of platforms) {
      const instruction = PLATFORM_PROMPTS[platform] || PLATFORM_PROMPTS.linkedin;
      // Placeholder generation — will be replaced by real AI
      results[platform] = `[${platform.toUpperCase()}]\n\nBased on your source:\n"${source.slice(0, 120)}${source.length > 120 ? "..." : ""}"\n\n${instruction}\n\n---\n(This is a demo response. Real AI generation will be connected in the next iteration.)`;
    }

    return NextResponse.json({
      success: true,
      results,
      meta: {
        sourceLength: source.length,
        platforms,
        generatedAt: new Date().toISOString(),
        mode: "demo",
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
