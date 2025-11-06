import { onRequest } from "firebase-functions/v2/https";
import Anthropic from "@anthropic-ai/sdk";

export const claudeProxy = onRequest(async (req, res) => {
  try {
    const apiKey = process.env.CLAUDE_API_KEY;
    if (!apiKey) {
      res.status(500).send("Claude API key not set");
      return;
    }
    const anthropic = new Anthropic({ apiKey });
    const { prompt, model = "claude-sonnet-4-5", max_tokens = 1000 } = req.body;
    if (!prompt) {
      res.status(400).send("Missing prompt");
      return;
    }
    const msg = await anthropic.messages.create({
      model,
      max_tokens,
      messages: [
        { role: "user", content: prompt }
      ]
    });
    res.json(msg);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).send(message);
  }
});
