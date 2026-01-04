import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

export async function POST(request) {
  try {
    const { userId } = await request.json();

    console.log("Debug: Checking credentials...");
    console.log("STREAM_API_KEY present:", !!apiKey);
    console.log("STREAM_API_SECRET present:", !!apiSecret);
    console.log("Current Env:", process.env.NODE_ENV);

    if (!apiKey || !apiSecret) {
      console.error("Missing credentials. Key:", !!apiKey, "Secret:", !!apiSecret);
      return Response.json(
        { error: `Missing API credentials. Key present: ${!!apiKey}, Secret present: ${!!apiSecret}` },
        { status: 500 }
      );
    }

    const serverClient = new StreamClient(apiKey, apiSecret);

    // Create/upsert the user first
    const newUser = {
      id: userId,
      role: "admin",
      name: userId,
    };
    await serverClient.upsertUsers([newUser]);

    // Generate token valid for 24 hours
    const validity = 60 * 60; // 1 hour
    const token = serverClient.createToken(userId, Math.floor(Date.now() / 1000) + validity);

    return Response.json({ token });
  } catch (error) {
    console.error("Token generation error:", error);
    return Response.json(
      { error: "Failed to generate token" },
      { status: 500 }
    );
  }
}
