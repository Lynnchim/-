import { GoogleGenAI } from "@google/genai";
import { AIInsight } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize client only if key exists (handled gracefully in UI if not)
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const fetchLocationInsights = async (locationName: string, region: string): Promise<AIInsight> => {
  if (!ai) {
    // Fallback if no API key is present
    return {
      summary: "未检测到 API 密钥。请配置环境变量以查看 AI 历史洞察。",
      funFact: "你知道吗？丝绸之路不是一条单一的道路，而是一个贸易路线网络。"
    };
  }

  try {
    const model = "gemini-2.5-flash";
    // Updated prompt to request Chinese response
    const prompt = `
      请提供关于${locationName}（${region}）在古代丝绸之路贸易中角色的简要有趣的历史摘要（最多2句话）和一个令人惊讶的“冷知识”。
      请以JSON格式返回，包含键："summary"（摘要）和 "funFact"（冷知识）。请确保内容为中文。
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");

    const data = JSON.parse(text);
    return {
      summary: data.summary || `关于 ${locationName} 的历史信息。`,
      funFact: data.funFact || "丝绸之路连接了多元文化。"
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      summary: "我们的历史学家暂时无法连接（网络错误）。",
      funFact: "骆驼商队通常在夜间行进以避开酷热。"
    };
  }
};