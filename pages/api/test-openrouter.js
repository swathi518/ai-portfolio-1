import OpenAI from "openai";

export default async function handler(req, res) {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL,
    });

    const chat = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: "Hello from OpenRouter!" }],
    });

    res.status(200).json(chat.choices[0].message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}