import express from "express";
import Anthropic from "@anthropic-ai/sdk";
import path from "path";
import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: "15mb" }));
app.use(express.static(path.join(here, "public")));

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment
if (!process.env.ANTHROPIC_API_KEY) {
  console.warn("⚠️  ANTHROPIC_API_KEY is not set. Photo analysis will fail until you set it.");
}

const MODEL = "claude-opus-5-5";

// JSON shape we want back from Claude.
const nutritionSchema = {
  type: "object",
  additionalProperties: false,
  required: ["is_food", "meal_name", "items", "total_calories", "total_protein_g", "total_carbs_g", "total_fat_g", "confidence", "notes"],
  properties: {
    is_food: { type: "boolean" },
    meal_name: { type: "string" },
    items: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["name", "portion", "calories"],
        properties: {
          name: { type: "string" },
          portion: { type: "string" },
          calories: { type: "integer" },
        },
      },
    },
    total_calories: { type: "integer" },
    total_protein_g: { type: "integer" },
    total_carbs_g: { type: "integer" },
    total_fat_g: { type: "integer" },
    confidence: { type: "string", enum: ["low", "medium", "high"] },
    notes: { type: "string" },
  },
};

const SYSTEM = `You are a nutrition assistant. Look at the meal photo and estimate what is on the plate.
Identify each distinct food item, estimate a realistic portion size from visual cues (plate size, utensils, hands),
and estimate calories per item plus total calories and macros (protein, carbs, fat in grams).
Be realistic about hidden calories like oil, butter, sauces and dressings, and mention them in notes.
Keep notes to one or two short sentences. If the image is not food, set is_food to false, use 0 for numbers and an empty items list.`;

app.post("/api/analyze", async (req, res) => {
  const { image, mediaType, note } = req.body ?? {};
  if (!image || !mediaType) return res.status(400).json({ error: "No image received." });

  try {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default", // if the model declines, the API retries on a fallback model
      output_config: { effort: "low", format: { type: "json_schema", schema: nutritionSchema } },
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: mediaType, data: image } },
            { type: "text", text: note ? `Extra context from the user: ${note}` : "Estimate the calories in this meal." },
          ],
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      return res.status(422).json({ error: "Couldn't analyze this photo. Try another one." });
    }
    const text = response.content.find((b) => b.type === "text")?.text;
    if (!text) return res.status(502).json({ error: "No result returned. Please try again." });
    res.json(JSON.parse(text));
  } catch (err) {
    console.error(err);
    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(500).json({ error: "Server isn't set up yet: missing ANTHROPIC_API_KEY." });
    }
    const status = err instanceof Anthropic.APIError && err.status ? err.status : 500;
    res.status(status).json({ error: status === 401 ? "Server API key is missing or invalid." : "Analysis failed. Please try again." });
  }
});

app.get("/healthz", (req, res) => res.send("ok"));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Calorie Snap running at http://localhost:${port}`));
