import {
  getAnalysisModel,
  getChatModel,
  getIntentModel,
  getLlmProviderLabel,
  getSearchModel,
  getTranscribeModel,
  getVisionModel,
  getWorldModel,
  isAimlConfigured,
  isLlmConfigured,
} from "@/lib/llm/client";
import {
  getFeatherlessChatModel,
  getFeatherlessVisionModel,
  isFeatherlessConfigured,
} from "@/lib/llm/featherless";
import { isSpeechmaticsConfigured } from "@/services/speechmatics-tts";
import { isSpeechmaticsSttConfigured } from "@/services/speechmatics-stt";
import { ensurePlatformSecrets, getPlatformSecretsSource } from "@/lib/secrets/platform-secrets";

export function getIntegrationStatus() {
  const llmReady = isLlmConfigured();
  const secretsSource = getPlatformSecretsSource();

  return {
    secretsSource,
    supabase: Boolean(
      process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
        (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()),
    ),
    aiml: isAimlConfigured(),
    openai: isLlmConfigured(),
    llm: {
      ready: llmReady,
      provider: getLlmProviderLabel(),
      models: llmReady
        ? {
            analysis: getAnalysisModel(),
            chat: getChatModel(),
            search: getSearchModel(),
            intent: getIntentModel(),
            world: getWorldModel(),
            vision: getVisionModel(),
            transcribe: getTranscribeModel(),
          }
        : null,
    },
    aimlVoice: isSpeechmaticsConfigured(),
    speechmaticsVoice: isSpeechmaticsConfigured(),
    speechmaticsStt: isSpeechmaticsSttConfigured(),
    featherless: isFeatherlessConfigured(),
    featherlessModels: isFeatherlessConfigured()
      ? {
          chat: getFeatherlessChatModel(),
          vision: getFeatherlessVisionModel(),
        }
      : null,
    deployment: {
      track: "Startup Intelligence Platform" as const,
      production: process.env.NODE_ENV === "production",
      demoFallbackAllowed: true,
    },
  };
}

export async function getIntegrationStatusWithDiscovery() {
  await ensurePlatformSecrets();
  return getIntegrationStatus();
}
