export default async function handler(req, res) {
  const openaiKey = process.env.OPENAI_API_KEY;
  const qdrantUrl = process.env.QDRANT_URL;
  const qdrantKey = process.env.QDRANT_API_KEY;

  if (!openaiKey || !qdrantUrl || !qdrantKey) {
    return res.status(500).json({
      error: "❌ One or more environment variables are missing",
      openaiKey,
      qdrantUrl,
      qdrantKey,
    });
  }

  return res.status(200).json({
    message: "✅ All environment variables found!",
    openaiKey: openaiKey.slice(0, 8) + "...",
    qdrantUrl,
    qdrantKey: qdrantKey.slice(0, 6) + "...",
  });
}