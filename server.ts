import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON body parsing
app.use(express.json());

// Initialize Gemini SDK lazily, with warning fallback handlers
let aiClient: GoogleGenAI | null = null;
const api_key = process.env.GEMINI_API_KEY;

function getAI(): GoogleGenAI | null {
  if (!aiClient && api_key && api_key !== "MY_GEMINI_API_KEY" && api_key !== "") {
    try {
      aiClient = new GoogleGenAI({
        apiKey: api_key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      console.log("Gemini SDK loaded successfully.");
    } catch (e) {
      console.error("Failed to load GoogleGenAI SDK:", e);
    }
  }
  return aiClient;
}

// ---------------------------------------------------------
// Backup AI Responses (Rule-based & Interactive Fallbacks)
// ---------------------------------------------------------
const FALLBACK_PSYCHOLOGY_REPLIES = {
  price: {
    suggestedResponse: "I completely understand. Price is always an important consideration when investing. But let me ask you: if this system could guarantee to save you 10+ hours of manual outreach and close 2 additional clients per month, would the $997 still feel like a barrier, or is it more about finding the initial starting cash?",
    alternativeResponse: "That makes perfect sense. Cash flow can be tight when launching. We do offer a 3-part flexible payment plan of $390 per month to make the onboarding process completely smooth. Would that ease the pressure and make it easier to get started?",
    psychologyExplanation: "The lead is feeling loss aversion (parting with money details). They scale down their budget because they do not yet see the solid bridge between your price tag and their escape from pain.",
    nextStep: "Acknowledge their budget concern safely, re-establish ROI, and offer either a high-value lower tier or a flexible installment plan.",
    confidenceScore: 92
  },
  trust: {
    suggestedResponse: "I totally respect that! The market is filled with quick-fix courses that deliver zero results. That is why we offer our audited student wins and a 100% money-back guarantee. I'd love to send you a 2-minute video touring our exact workspace, completely friction-free. Would that help set your mind at rest?",
    alternativeResponse: "No problem at all skeptic block is healthy! What if we did a quick 5-minute audit of your current messages over direct chat, no sales pitch, just pure value, to see if my strategy works for your niche?",
    psychologyExplanation: "The prospect has likely been burned in the past, or feels that online offers are commodity traps. They need to experience your expertise firsthand to lower their risk shield.",
    nextStep: "Lead with peer review proof, custom video audit, or interactive micro-wins.",
    confidenceScore: 89
  },
  default: {
    suggestedResponse: "That is incredibly interesting! Tell me, when you encounter that roadblock, how does it affect your week-to-week client acquisition efforts and your overall stress levels?",
    alternativeResponse: "I appreciate you sharing that. What have you tried so far to resolve this specific bottleneck, and what do you think is holding you back from making it click?",
    psychologyExplanation: "The customer is hinting at surface problems. By inviting them to expand, they are diagnosing their own pain point in their own words.",
    nextStep: "Prompt them for details so they state their exact pain point, creating emotional buy-in.",
    confidenceScore: 85
  }
};

const SIMULATOR_SCENARIOS: { [key: string]: { name: string; info: string; initial: string; fallbackReplies: string[] } } = {
  interested: {
    name: "Interested Sean",
    info: "Sean is an agency owner with moderate budget but looking to ensure high quality.",
    initial: "Hey, saw your post about DM conversion framework. Sounds neat. I run an agency but we struggle to close chat leads. What does your coaching entail?",
    fallbackReplies: [
      "Interesting. What kind of guarantee do you offer? My team can be sloppy.",
      "How long does it take to see results? We need more sales closed this month.",
      "Got it. $1,500 seems a little high for us right now, but I can see how it saves time. Can we do a payment plan?",
      "Perfect! Send over the link, I am ready to get started. Let's do it."
    ]
  },
  skeptical: {
    name: "Skeptical Sarah",
    info: "Sarah has been burned by 3 masterclasses. Extremely critical of online gurus.",
    initial: "Honestly, how is this different from every other generic DM sales course? I've spent thousands and got nothing.",
    fallbackReplies: [
      "Everyone says that. Do you have actual audited proof of coaches in my specific high-ticket B2B niche?",
      "Well, the micro-audit sounds fair. If we do that and I see zero value, we end the chat. Deal?",
      "Okay, I liked that advice. It made sense. What is the investment cost to work with you?",
      "That is a reasonable plan. Sure, drop the payment link and let's see if you can break my pattern."
    ]
  },
  price: {
    name: "Budget-Conscious Ben",
    info: "Ben is a freelancer starting out. Low cash, high motivation.",
    initial: "I'm desperate for incoming clients, but my budget is practically zero. Do you have a cheap guide or is everything high ticket?",
    fallbackReplies: [
      "I want to scale up, but $500 is literally my next rent payment. Is there any way to pay after I land my first client?",
      "The payment split of $150 helps, but I'm still nervous. If I don't close a client in 30 days, am I screwed?",
      "You make a solid point. If I use your scripts with 20 leads, I should clear rent easily. Let's make it work.",
      "Let's do it. Send the split link. I will commit to the work."
    ]
  },
  ghost: {
    name: "Distracted Diana",
    info: "Diana is a busy coach. Constantly gets distracted and stops replying.",
    initial: "Ooh, I love the sounding of this! Tell me the pricing, please.",
    fallbackReplies: [
      "...",
      "Hey, sorry! Got busy with client calls. What were we saying about the onboarding dates?",
      "...",
      "Okay, yes! Tuesday at 2 PM works. Wrap it up, send the signup link."
    ]
  },
  cold: {
    name: "Cold Chris",
    info: "Chris accepted your friend request but didn't ask to buy. Needs gentle qualification.",
    initial: "Hey, thanks for the invite. Just scanning around. What do you do?",
    fallbackReplies: [
      "I'm an affiliate marketer. It's okay, but conversions are tough lately.",
      "We rely mostly on posting reels, but engagement is totally random.",
      "Yeah, I have about 10 people in my inbox but I don't know how to pitch them without sounding spammy.",
      "That 'so you can' script actually looks amazing. How much is the full masterclass?"
    ]
  },
  hot: {
    name: "Hot Hakeem",
    info: "Hakeem has the cash, knows you, and wants to buy today. Ready for immediate action.",
    initial: "Hey boss, I'm tired of guessing my sales calls. You have the DM Conversions OS right? I want to buy the full program. Send the details.",
    fallbackReplies: [
      "Excellent. Do you offer an implementation group or is it self-paced?",
      "Self-paced with review is perfect. $997 is fine. Give me the checkout link and I'll jump right in.",
      "Done. I'm filling out the payment details now. What should my day 1 target be?",
      "Awesome! Let's conquer this month."
    ]
  }
};

// ---------------------------------------------------------
// API ROUTES
// ---------------------------------------------------------

// Helper to sanitize Gemini response text
function cleanMarkdownJson(text: string): string {
  let cleaned = text.trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.substring(7);
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.substring(3);
  }
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  return cleaned.trim();
}

// 1. AI sales assistant route
app.post("/api/gemini/assistant", async (req, res) => {
  const { leadMessage, objectionType, question } = req.body;
  const ai = getAI();

  const prompt = `You are the master DM Closer and Sales Psychologist behind 'DM CONVERSION OS'.
A user is requesting advice.
Analyze the following parameters:
Lead Message: "${leadMessage || "None"}"
Objection Type / Category Selected: "${objectionType || "None"}"
Additional Question/Context: "${question || "None"}"

Provide a structured coaching response in clean, parseable JSON format. The object MUST strictly match this schema:
{
  "suggestedResponse": "Exact recommended word-for-word response to send to the lead",
  "alternativeResponse": "An alternative softer/different angle response",
  "psychologyExplanation": "1-2 sentences explaining why the lead said what they said and their deeper emotional motivation",
  "nextStep": "The recommended next strategic micro-objective in the conversation",
  "confidenceScore": 95
}
Do not return any markdown code blocks other than pure raw JSON. Only respond in valid JSON format.`;

  if (!ai) {
    // Return high quality fallback instantly
    console.log("Serving offline simulated assistant response.");
    const fallbackKey = objectionType ? (objectionType.toLowerCase().includes("price") || objectionType.toLowerCase().includes("budget") ? "price" : (objectionType.toLowerCase().includes("trust") ? "trust" : "default")) : "default";
    const resPayload = FALLBACK_PSYCHOLOGY_REPLIES[fallbackKey as keyof typeof FALLBACK_PSYCHOLOGY_REPLIES] || FALLBACK_PSYCHOLOGY_REPLIES.default;
    return res.json(resPayload);
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "";
    const cleanedJson = cleanMarkdownJson(text);
    const parsed = JSON.parse(cleanedJson);
    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini Assistant API Error:", error);
    res.json(FALLBACK_PSYCHOLOGY_REPLIES.default);
  }
});

// 2. Simulator chat replies route
app.post("/api/gemini/simulator", async (req, res) => {
  const { scenarioId, history } = req.body;
  const ai = getAI();

  const scenarioMeta = SIMULATOR_SCENARIOS[scenarioId] || SIMULATOR_SCENARIOS.interested;
  const userThread = history || [];
  
  const formattedHistory = userThread.map((m: any) => `${m.sender === "user" ? "USER (as Closer)" : "PROSPECT"}: ${m.text}`).join("\n");

  const prompt = `You are role-playing as the prospect "${scenarioMeta.name}" in a private chat thread.
Your personality/context: ${scenarioMeta.info}

Below is the chat history:
${formattedHistory}

Your target: Output your NEXT response in character. Keep it brief (1-3 sentences) as standard social media chat messages.
Also, determine if the Closer (User) has done a good job qualifying/building value and presented the offer cleanly so that you are ready to purchase if they send the link.

Provide your response in JSON format. The JSON MUST match this structure:
{
  "replyText": "your next direct message in character",
  "isCloseOpportunity": false
}
Do not return anything other than pure JSON.`;

  if (!ai) {
    console.log("Serving simulated offline prospect answer.");
    // Determine fallback reply based on current index in thread
    const userMsgCount = userThread.filter((m: any) => m.sender === "user").length;
    let replyText = "Hey! Let's continue.";
    if (userMsgCount > 0 && userMsgCount <= scenarioMeta.fallbackReplies.length) {
      replyText = scenarioMeta.fallbackReplies[userMsgCount - 1];
    } else {
      replyText = scenarioMeta.fallbackReplies[scenarioMeta.fallbackReplies.length - 1];
    }
    const isCloseOpportunity = userMsgCount >= 3;
    return res.json({ replyText, isCloseOpportunity });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "";
    const cleanedJson = cleanMarkdownJson(text);
    const parsed = JSON.parse(cleanedJson);
    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini Simulator API Error:", error);
    // Safe fallback
    res.json({
      replyText: scenarioMeta.fallbackReplies[Math.min(userThread.length, scenarioMeta.fallbackReplies.length - 1)] || "That sounds fair.",
      isCloseOpportunity: userThread.length >= 4
    });
  }
});

// 3. Simulator evaluation / grading
app.post("/api/gemini/simulator-eval", async (req, res) => {
  const { history } = req.body;
  const ai = getAI();

  const formattedHistory = (history || []).map((m: any) => `${m.sender === "user" ? "Closer" : "Prospect"}: ${m.text}`).join("\n");

  const prompt = `You are a world-class High-Ticket Sales Coach evaluating a seller's chat performance.
Below is the conversation transcript:
${formattedHistory}

Evaluate the seller (Closer) across 5 core indicators (0-100 score):
1. Confidence (No desperation, peer-to-peer framing)
2. Persuasion (Active validation, linking pain to ROI)
3. Clarity (Direct, structured sentences, readable questions)
4. Empathy (Active listening, building core connection)
5. Closing Ability (Suggesting direct micro-onboarding or binary choice closes)

Provide your complete evaluation in standard JSON matching this exact outline:
{
  "confidence": 85,
  "persuasion": 80,
  "clarity": 90,
  "empathy": 88,
  "closingAbility": 78,
  "overall": 84,
  "feedback": "An overall descriptive evaluation summary (2-3 sentences)",
  "suggestions": [
    "Constructive suggestion bullet 1",
    "Constructive suggestion bullet 2",
    "Constructive suggestion bullet 3"
  ]
}
Do not write any markdown code blocks or introduction. Pure JSON only.`;

  if (!ai) {
    console.log("Serving offline evaluation scorecard.");
    const userClosed = (history || []).some((m: any) => m.text.toLowerCase().includes("payment") || m.text.toLowerCase().includes("link") || m.text.toLowerCase().includes("onboard"));
    return res.json({
      confidence: Math.min(85 + (userClosed ? 10 : 0), 100),
      persuasion: 78,
      clarity: 82,
      empathy: 85,
      closingAbility: userClosed ? 90 : 65,
      overall: userClosed ? 84 : 75,
      feedback: "Great job completing your simulation session! You maintained a friendly tone and asked relevant questions. To boost closing ability, remember to use specific binary choices and isolate their primary pocket of fear.",
      suggestions: [
        "Ask how high of a priority resolving their specific challenge is before introducing pricing.",
        "Use active reflection to mirror their emotional pain points.",
        "Propose neat onboarding dates (e.g. Tuesday vs Thursday) instead of asking if they want to buy."
      ]
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "";
    const cleanedJson = cleanMarkdownJson(text);
    const parsed = JSON.parse(cleanedJson);
    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini Eval API Error:", error);
    res.json({
      confidence: 75,
      persuasion: 70,
      clarity: 80,
      empathy: 75,
      closingAbility: 65,
      overall: 73,
      feedback: "Completed evaluation. Keep practicing your pace control and ensure you always seek permission before sharing links.",
      suggestions: [
        "Listen carefully to the prospect's real budget concerns.",
        "Apply the 'So You Can' formula to custom-tailor your offer features."
      ]
    });
  }
});

// 4. Quick Response Generator
app.post("/api/gemini/quick-response", async (req, res) => {
  const { customerMessage, niche, productPrice } = req.body;
  const ai = getAI();

  const prompt = `You are a legendary DM Closer inside DM CONVERSION OS.
Analyze this context:
Customer Message: "${customerMessage || "None"}"
Niche / Industry: "${niche || "Consulting/Coaching"}"
Product Price: "${productPrice || "$500"}"

Generate 5 distinct high-converting, micro-copyable chat variations to send right now.
Return them as a parseable JSON object matching this structure:
{
  "shortReply": "Brief 1-sentence quick response keeping the flow warm",
  "mediumReply": "A longer 2-sentence response showing diagnostic consulting",
  "detailedReply": "Detailed 3-sentence diagnostic response explaining ROI",
  "aggressiveClose": "Direct high-intent close asking for payment execution now",
  "softClose": "Gentle, extremely low-friction question to book an audit or seek validation permission"
}
Do not write markdown, headers, or any comments. Only valid, pure JSON.`;

  if (!ai) {
    console.log("Serving offline raw response templates.");
    return res.json({
      shortReply: "Got it! Honestly, most clients in " + (niche || "your niche") + " run into the same barrier. Are you looking to fix this before Friday?",
      mediumReply: "I completely appreciate you sharing that. Usually when people ask about our " + (productPrice || "program") + " work, they want to ensure it works for " + (niche || "their team") + ". Let me ask, how many open leads are you currently managing?",
      detailedReply: "That makes absolute sense! A " + (productPrice || "$997") + " investment is an active factor. But since our framework is tailored specifically for " + (niche || "your business") + ", you only need 1 sales close to completely clear that cost and hit profit. Does that sound like a fair target?",
      aggressiveClose: "Awesome! Let's get you set up today so you can implement this tonight. I'll drop the secure payment checkout link here—once done, your custom scripts unlock instantly.",
      softClose: "That makes total sense. Before we chat about pricing or checkout links, do you mind if I send over a 2-minute Loom showcasing exactly how we built this for similar operators?"
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "";
    const cleanedJson = cleanMarkdownJson(text);
    const parsed = JSON.parse(cleanedJson);
    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini QuickResponse API Error:", error);
    res.json({
      shortReply: "Understood. Will check back tomorrow.",
      mediumReply: "I see what you mean. Let's look at your current leads list to see what we can save.",
      detailedReply: "Got it. When budget is an active discussion, focus on the immediate return on investment. Our program helps recover ghosted leads so you can neutralize the cost instantly.",
      aggressiveClose: "Ready to get started? Let's process the invoice now and kick off.",
      softClose: "No problem. Let me send a quick video audit. Let me know if that triggers any ideas."
    });
  }
});

// 5. Text-To-Speech (TTS) Voice Generation Route
app.post("/api/tts", async (req, res) => {
  const { text, voiceName = "Kore" } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Missing text parameter" });
  }

  const ai = getAI();
  if (!ai) {
    console.log("Serving simulated offline text-to-speech fallback (No API configured).");
    return res.status(400).json({ error: "API key not configured" });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(500).json({ error: "Failed to locate audio data track in Gemini response." });
    }

    res.json({ base64Audio, format: "pcm/24000" });
  } catch (error: any) {
    console.error("Gemini TTS Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate text-to-speech audio" });
  }
});


// ---------------------------------------------------------
// VITE OR STATIC FILE MIDDLEWARE
// ---------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT MODE with Vite middleware.");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION MODE serving static dist/.");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
