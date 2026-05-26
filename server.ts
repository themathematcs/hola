import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import fs from "fs";

// Load environment variables in development if dotenv is installed and available
import "dotenv/config";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialization of Gemini client for robust execution
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Warning: GEMINI_API_KEY is not defined in environment variables. Gemini calls will fail.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API for simulated WhatsApp Copilot
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Return a professional mock response if key is missing so the app works out-of-the-box
      return res.json({
        whatsappText: `*CoPilot Setup Note* 🤖\n\nI am currently running in *Demo mode* because the \`GEMINI_API_KEY\` is not set in the Secrets manager.\n\nYou sent: "${message}"\n\nTo unlock real AI responses that draft documents, schedules, and code, please set your Gemini API key in the AI Studio Settings!`,
        actions: ["💡 View Sample", "⚙️ How to Setup"],
        visualPanel: {
          type: "document",
          title: "Setup Instructions",
          data: {
            title: "Connect Your AI Agent",
            content: `### Welcome to Workspace CoPilot! 

Your WhatsApp Agent is currently offline because the system couldn't detect your **GEMINI_API_KEY**. 

#### How to configure:
1. Click the **Settings** menu at the top-right of your AI Studio environment.
2. Select **Secrets** / **Environment Variables**.
3. Add a new secret named \`GEMINI_API_KEY\`.
4. Run your prompt again!

In the meantime, feel free to use our pre-built advertising templates at the top of the page to see the full potential of WhatsApp workflow automation!`,
            category: "Guide"
          }
        }
      });
    }

    // Construct a rich system prompt that enforces strict output schema
    const prompt = `You are "Workspace CoPilot", a top-tier, exceptionally professional and helpful personal AI assistant that integrates into WhatsApp.
The user interacts with you strictly via WhatsApp chat. You receive instructions and execute complex actions behind-the-scenes.
You represent a cutting-edge advertisement for how a user can run their whole startup or life via a WhatsApp keyboard.

For each response, you MUST generate structured JSON that provides:
1. whatsappText: A message styled EXACTLY like a human-crafted or fine-tuned WhatsApp reply. Use WhatsApp formatting:
   - Use asterisk for bold: *bold text*
   - Use underscores for italics: _italic text_
   - Use wave for strikethrough: ~strikethrough~
   - Use triple backticks or single backtick for code blocks: \`code\`
   - Add pleasant, appropriate emojis (e.g. 🗓️, 📝, ✅, 🚀, 🥂), but keep it readable and premium.
   - Summarize the action taken and confirm what was generated.
2. actions: An array of 1 to 3 short phrases (maximum 22 characters each, including emojis) that represent quick-reply buttons under the WhatsApp bubble.
   Examples: ["📅 View Calendar", "📝 Edit Email", "💻 Run Script", "✈️ View Itinerary"].
3. visualPanel: A structured workspace object representing what is generated on the user's secondary laptop or tablet screen. It MUST have:
   - type: One of "calendar" | "document" | "code" | "travel"
   - title: A user-friendly title of the workspace resource.
   - data: A resource-specific dictionary:
     - For "calendar": Must contain "events": Array of objects { day: string, time: string, title: string, desc: string, iconType?: string }
     - For "document": Must contain "title": string, "content": string (Markdown formatted copy), "category": string
     - For "code": Must contain "language": string, "code": string, "explanation": string, "filename": string
     - For "travel": Must contain "destination": string, "totalDays": number, "stops": Array of { day: number, loc: string, activity: string, hotel?: string, coordinateIndex?: number }

Ensure your tone is polite, highly capable, and focuses on automation. Always act as if the task requested has been successfully compiled/scheduled/drafted on their workspace, and you are providing the summary.

Examples of user requests to map to panel types:
- "Create a diet chart" or "Plan gym week" -> calendar
- "Draft email to client about invoice" or "Write blog post draft" -> document
- "Write python script to scrap details" or "HTML button CSS" -> code
- "Plan 3 days in London" or "Japan trip itinerary" -> travel

Analyze the user's message: "${message}".

Return ONLY valid JSON that conforms to this schema:
{
  "whatsappText": "...",
  "actions": ["...", "..."],
  "visualPanel": {
    "type": "calendar" | "document" | "code" | "travel",
    "title": "...",
    "data": { ... }
  }
}`;

    // Compile chat history to help guide conversational flow
    const formattedHistory = (history || []).map((h: any) => ({
      role: h.role === "user" ? "user" as const : "model" as const,
      parts: [{ text: typeof h.content === "string" ? h.content : JSON.stringify(h.content) }]
    }));

    // Generate output with high accuracy
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...formattedHistory,
        { text: prompt }
      ],
      config: {
        responseMimeType: "application/json",
      },
    });

    const val = response.text?.trim() || "";
    try {
      const parsed = JSON.parse(val);
      return res.json(parsed);
    } catch (parseError) {
      console.error("JSON parsing error on response text:", val, parseError);
      
      // Fallback in case Gemini returns slightly imperfect JSON
      return res.json({
        whatsappText: `I finished your task! *Here is the result:* \n\n${val}`,
        actions: ["📝 View Document", "🔄 Try Again"],
        visualPanel: {
          type: "document",
          title: "Draft Output",
          data: {
            title: "Output Hub",
            content: val,
            category: "General"
          }
        }
      });
    }

  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    res.status(500).json({ error: error.message || "Failed to call Gemini API" });
  }
});

// Configure Vite or serving dist
const setupApp = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
};

setupApp();
