// app/setup.js

const API_KEY = process.env.OPENROUTER_API_KEY;
const BASE = process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1";

async function embeddingsCreate(params) {
  const res = await fetch(`${BASE}/embeddings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(params),
  });

  if (!res.ok) {
    console.error("OpenRouter API error:", res.status);
    throw new Error(`OpenRouter returned ${res.status}`);
  }

  return res.json();
}

// ✅ export as object with named methods
export default { embeddingsCreate };