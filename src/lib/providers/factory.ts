import { AIProvider } from "@/lib/providers/ai-provider";
import { MockAIProvider } from "@/lib/providers/mock-provider";
import { OpenAIProvider } from "@/lib/providers/openai-provider";

export const buildAIProvider = (): AIProvider => {
  const provider = process.env.AI_PROVIDER?.toLowerCase();
  const key = process.env.OPENAI_API_KEY;

  if (provider === "openai" && key) {
    return new OpenAIProvider(key);
  }

  return new MockAIProvider();
};
