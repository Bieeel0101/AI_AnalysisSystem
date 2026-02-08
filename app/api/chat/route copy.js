import { NextResponse } from "next/server";
export async function POST(req) {
  try {
    const { message, coin } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "API key not configured" },
        { status: 500 },
      );
    }

    const prompt = `
Você é um analista de criptomoedas.
Moeda: ${coin}
Pergunta: ${message}

Responda:
- Tendência (alta, baixa ou lateral)
- Motivo
- Nível de risco
Não dê recomendação financeira.
`;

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
          { role: "user", content: prompt },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data);
      return Response.json({ error: data }, { status: 500 });
    }

    return Response.json({
      reply: data.choices[0].message.content,
    });
  } catch (error) {
    console.error("API Error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
