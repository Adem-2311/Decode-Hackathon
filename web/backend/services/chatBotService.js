import { GoogleGenAI } from '@google/genai'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export default async function generateChatBotContent(prompt) {
    try {
        const result = await ai.models.generateContent({
            model: 'gemini-2.0-flash',
            contents: [
                {
                    parts: [
                        { text: prompt }
                    ]
                }
            ]
        });
        console.log('Gemini raw output: ', result.text);
        return result.text;
    }
    catch (error) {
        console.error('Gemini API error: ', error);
    }
}