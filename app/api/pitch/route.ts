import { NextResponse } from "next/server";
import OpenAI from "openai";

export const runtime = "nodejs";

const MOCK_OUTPUT = `OPENAI_API_KEY is not set. Mock coach output:

1. NATURAL JAPANESE — 私たちは請求業務を自動化するSaaSを開発しています。
2. BUSINESS JAPANESE — 弊社は請求業務の効率化を支援するクラウドサービスを提供しております。
3. KEIGO FOR EXTERNAL — 弊社は〜を開発・提供しております／ご説明の機会に感謝します。
4. 30-SECOND VERSION — 請求の手間を減らすクラウドサービスです。導入で月次締めが半日短縮できます。
5. BJT VOCAB — 請求（せいきゅう）／効率化（こうりつか）／導入（どうにゅう）

Shadowing chunks:
弊社は / 請求業務を / 自動化する / SaaSを / 提供しています。`;

export async function POST(request: Request) {
  let body: { pitch?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const pitch = body?.pitch;
  if (!pitch || typeof pitch !== "string" || pitch.trim().length === 0) {
    return NextResponse.json({ error: "Missing pitch text." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ output: MOCK_OUTPUT });
  }

  const client = new OpenAI({ apiKey });

  const systemPrompt = `You are a Japanese business language coach for BJT/JLPT learners.
Convert English startup pitches into study materials with clear keigo direction notes.
Prefer concise business Japanese; avoid copyrighted textbook excerpts.`;

  const userPrompt = `Convert this English pitch into Japanese study sections with headers:
Natural JP, Business JP, Keigo version, 30-second version, vocab list, chunked shadowing script, keigo notes.

English pitch:
${pitch}`;

  try {
    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 2000,
    });

    const output = completion.choices[0]?.message?.content ?? "No output returned.";
    return NextResponse.json({ output });
  } catch (error) {
    console.error("OpenAI error:", error);
    return NextResponse.json({ output: MOCK_OUTPUT, warning: "API error — mock output returned." });
  }
}
