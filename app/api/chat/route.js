import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { message, coin } = await req.json();

    console.log("Mensagem:", message);
    console.log("Coin:", coin);
    console.log("API KEY existe?", !!process.env.OPENAI_API_KEY);

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Você é um analista financeiro." },
          { role: "user", content: `Analise ${coin}: ${message}` },
        ],
      }),
    });

    const data = await response.json();

    console.log("Resposta OpenAI:", data);

    if (!response.ok) {
      return NextResponse.json({ error: data }, { status: 500 });
    }

    return NextResponse.json({
      reply: data.choices[0].message.content,
    });
  } catch (error) {
    console.error("ERRO NA API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
