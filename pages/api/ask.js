import { QdrantClient } from "@qdrant/js-client-rest";

const qdrant = new QdrantClient({
  url: "http://localhost:6333",     // or your Qdrant URL
  apiKey: "YOUR_QDRANT_API_KEY",    // if needed
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { question } = body;

    if (!question) {
      return new Response(JSON.stringify({ error: "Missing question" }), {
        status: 400,
      });
    }

    console.log("🧠 ENV check:", {
      OPENROUTER_KEY: !!process.env.OPENROUTER_API_KEY,
      QDRANT_URL: process.env.QDRANT_URL,
    });

    // 🔹 Create embedding using OpenRouter
    const embRes = await setup.embeddingsCreate({
      model: "text-embedding-3-small",
      input: question,
    });

    // 🔍 Inspect response shape
    console.log("embRes:", JSON.stringify(embRes).slice(0, 200));

    // Handle both OpenRouter-like or fallback formats
    const qVec =
      embRes.data?.[0]?.embedding ||
      (Array.isArray(embRes) && embRes[0]?.embedding);

    if (!qVec) {
      console.error("❌ No embedding returned from API!");
      return new Response(
        JSON.stringify({ error: "Failed to get embedding" }),
        { status: 500 }
      );
    }

    // 🔹 Search vector in Qdrant
    const search = await qdrant.search("portfolio_vectors", {
      vector: qVec,
      limit: 3,
    });

    const context = search.map(
      (p) => p.payload.description || p.payload.title || ""
    ).join("\n\n");

    console.log("✅ Search results:", context);

    // 🔹 Return success
    return new Response(JSON.stringify({ answer: context }), { status: 200 });

  } catch (error) {
    console.error("❌ Server Error:", error.message);
    return new Response(
      JSON.stringify({
        error: error.message,
        stack: error.stack,
      }),
      { status: 500 }
    );
  }
}