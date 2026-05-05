import { GoogleGenAI, Type } from "@google/genai";
import { UsageData, WittyInsights } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateWittyInsights(data: UsageData): Promise<WittyInsights> {
  const prompt = `
    Analyze this phone usage data and provide honest, witty, and slightly mocking (but not rude) insights.
    The goal is to discourage the user from using their phone too much.
    
    Usage Data:
    - Total Screen Time: ${Math.floor(data.screenTimeMinutes / 60)}h ${data.screenTimeMinutes % 60}m
    - Top Apps: ${data.topApps.map(a => `${a.name} (${a.minutes}m)`).join(', ')}
    - Notifications: ${data.notificationCount} today
    - Screen Unlocks: ${data.unlocks} times
    - Most Tapped Notifications: ${data.mostTappedNotificationApp}
    
    Requirements:
    1. A "Widget Text": 2-3 lines of witty, honest observation that makes the user want to put the phone down.
    2. A "Detailed Paragraph": A longer witty breakdown of where their time is going and why they should stop.
    3. A "Recommendation": One witty thing to do instead of using the phone.
    4. A "Usage Grade": A single letter grade from A+ (excellent/no usage) to F (total failure/too much usage).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            widgetText: { type: Type.STRING },
            detailedParagraph: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            usageGrade: { type: Type.STRING },
          },
          required: ["widgetText", "detailedParagraph", "recommendation", "usageGrade"],
        },
      },
    });

    if (!response.text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error generating insights:", error);
    return {
      widgetText: "We're speechless. Your phone usage is so high even the AI needs a break.",
      detailedParagraph: "Seriously, check your settings. You've spent way too much time staring at this slab of glass today. Your apps are winning, and you're losing.",
      recommendation: "Go look at a real tree. It has 4K resolution and no tracking cookies.",
    };
  }
}
