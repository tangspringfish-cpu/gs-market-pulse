import { GoogleGenAI } from "@google/genai";
import { DailyReport, WeeklyReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to clean Markdown code blocks to extract JSON
const cleanJson = (text: string): string => {
  let clean = text.trim();
  if (clean.startsWith('```json')) {
    clean = clean.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (clean.startsWith('```')) {
    clean = clean.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return clean;
};

export const fetchDailyReport = async (): Promise<DailyReport> => {
  const model = 'gemini-2.5-flash';
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const prompt = `
    你是一位高盛的资深华尔街金融分析师。
    请为今天（${today}）生成一份详尽的“美股盘前简报”。
    
    你必须使用 'googleSearch' 工具来获取最新的实时数据、新闻、股价和财报信息。
    
    【重要指令】：
    1. **宏观数据**：务必全面覆盖今日发布的 CPI、PCE、非农、GDP 等重磅数据。必须包含预期值和重要性。
    2. **财报关注**：对于今日公布财报的重点公司，必须提供“简要点评（outlook）”，例如“预计云业务增长放缓”或“关注iPhone销量指引”。
    3. **行业热点**：必须列出 **至少 6 个** 当前市场热门或异动的行业板块。
    
    请以有效的 JSON 对象格式返回响应。不要包含 JSON 之外的任何对话文本。所有内容必须使用简体中文。
    JSON 结构必须严格符合以下格式：
    {
      "date": "202x年x月x日 星期x",
      "topNews": [
        { "title": "新闻标题", "analysis": "简要深度解析为何这对市场很重要。", "source": "来源媒体" }
        // (10 items)
      ],
      "macroData": [
        { "time": "美东时间 8:30 AM", "event": "PCE物价指数 / CPI 数据", "expected": "3.1%", "significance": "对美联储政策有高影响。" }
      ],
      "fomcUpdate": "基于最新数据，简要总结美联储的最新情绪或加息/降息概率。",
      "earnings": {
        "preMarket": [{ "ticker": "AAPL", "name": "苹果", "time": "盘前", "outlook": "市场关注大中华区营收及AI功能推出的时间表。" }],
        "afterHours": [{ "ticker": "TSLA", "name": "特斯拉", "time": "盘后", "outlook": "毛利率压力及Cybertruck产能爬坡是焦点。" }]
      },
      "preMarketMovers": [
        { "ticker": "NVDA", "change": "+2.5%", "reason": "分析师上调评级。" }
      ],
      "industryHotspots": [
        { "sector": "半导体", "summary": "由于AI需求激增而反弹。" }
        // (Must have at least 6 items)
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "{}";
    const jsonStr = cleanJson(text);
    return JSON.parse(jsonStr) as DailyReport;

  } catch (error) {
    console.error("Gemini Daily API Error:", error);
    throw new Error("生成日报失败。");
  }
};

export const fetchWeeklyReport = async (): Promise<WeeklyReport> => {
  const model = 'gemini-2.5-flash';
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  const prompt = `
    你是一位资深的华尔街策略师。
    请生成从今天（${today}）开始的下周“美股市场展望”。
    
    你必须使用 'googleSearch' 工具来查找下周实际的预定事件。
    务必包含下周发布的 **PCE**、**CPI** 或 **非农** 等关键宏观数据预告。
    
    请以有效的 JSON 对象格式返回响应。所有内容必须使用简体中文。
    JSON 结构必须严格符合以下格式：
    {
      "weekOf": "x月x日 当周",
      "marketSummary": "上周市场收盘总结。",
      "macroOutlook": [
         { "day": "周二", "event": "CPI 发布", "importance": "High" }
      ],
      "industryEvents": [
         { "day": "周三", "event": "CES 2024 主题演讲", "importance": "Medium" }
      ],
      "earningsCalendar": [
         { "day": "周四", "event": "苹果 (AAPL) 财报", "importance": "High" }
      ],
      "companyEvents": [
         { "day": "周五", "event": "特斯拉投资者日", "importance": "High" }
      ],
      "fedActivities": [
         { "day": "周一", "event": "鲍威尔讲话", "importance": "High" }
      ],
      "keyTakeaway": "投资者下周需要关注的最重要主题。"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "{}";
    const jsonStr = cleanJson(text);
    return JSON.parse(jsonStr) as WeeklyReport;

  } catch (error) {
    console.error("Gemini Weekly API Error:", error);
    throw new Error("生成周报失败。");
  }
};