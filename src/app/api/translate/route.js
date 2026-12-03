import { NextResponse } from "next/server";

export async function POST(request) {
  const token = process.env.HUGGINGFACE_API_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "Translation service is not configured" }, { status: 503 });
  }

  try {
    const { text, selectedLanguage } = await request.json();
    if (typeof text !== "string" || !text.trim()) {
      return NextResponse.json({ error: "A non-empty text value is required" }, { status: 400 });
    }

    const response = await fetch(
      "https://api-inference.huggingface.co/models/Helsinki-NLP/opus-mt-en-ROMANCE",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: text }),
        cache: "no-store",
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json({ error: "Translation provider request failed" }, { status: response.status });
    }

    return NextResponse.json({ translation: data?.[0]?.translation_text || "", selectedLanguage });
  } catch {
    return NextResponse.json({ error: "Invalid translation request" }, { status: 400 });
  }
}
