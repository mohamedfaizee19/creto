import OpenAI from "openai";

let openRouterClient;

export const getOpenRouterClient = () => {
  if (openRouterClient) return openRouterClient;

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not set");
  }

  openRouterClient = new OpenAI({
    apiKey,
    baseURL: "https://openrouter.ai/api/v1",
  });

  return openRouterClient;
};
