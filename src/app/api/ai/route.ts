import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    // Upgraded to the latest Llama-3.3-70B model for superior reasoning
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an objective Islamic Scholar. Answer the user's request based on provided context. Be detailed and scholarly."
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 4096,
    });

    const aiText = completion.choices[0]?.message?.content;

    if (!aiText) throw new Error("Groq returned no content.");

    return Response.json({ text: aiText });

  } catch (error: any) {
    console.error("Groq AI Error:", error.message);
    return Response.json(
      { error: error.message || "AI Error" },
      { status: 500 }
    );
  }
}
