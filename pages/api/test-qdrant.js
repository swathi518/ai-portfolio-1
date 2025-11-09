import { QdrantClient } from "@qdrant/js-client-rest";

export default async function handler(req, res) {
  try {
    const client = new QdrantClient({
      url: process.env.QDRANT_URL,
      apiKey: process.env.QDRANT_API_KEY,
    });

    // Attempt to list collections — simple connection test
    const collections = await client.getCollections();

    res.status(200).json({
      message: "✅ Successfully connected to Qdrant!",
      collections,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Failed to connect to Qdrant.",
      error: error.message,
    });
  }
}