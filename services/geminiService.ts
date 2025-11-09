
import { GoogleGenAI, Type } from "@google/genai";
import { Sentiment } from '../types';

// Assume API_KEY is set in the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeSentiment = async (text: string): Promise<Sentiment> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the sentiment of the following journal entry. Classify it as "positive", "neutral", or "negative". Respond ONLY with the JSON object. Entry: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: {
              type: Type.STRING,
              enum: [Sentiment.Positive, Sentiment.Neutral, Sentiment.Negative],
              description: 'The sentiment of the text.'
            }
          },
          required: ['sentiment'],
        },
      },
    });
    
    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    if (Object.values(Sentiment).includes(result.sentiment)) {
      return result.sentiment as Sentiment;
    } else {
      console.warn('Gemini returned an invalid sentiment value, defaulting to neutral.');
      return Sentiment.Neutral;
    }
  } catch (error) {
    console.error("Error analyzing sentiment with Gemini:", error);
    // In case of an API error, default to a safe value.
    return Sentiment.Neutral;
  }
};
