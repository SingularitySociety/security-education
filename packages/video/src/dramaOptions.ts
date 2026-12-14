import type { CourseLanguage } from "@security-education/course";
import type { VoiceProvider } from "./drama.ts";

export type DramaProvider = VoiceProvider | "mock";
export type NarratorEngine = "kokoro" | "elevenlabs" | "mock";

const KNOWN_FLAGS = new Set(["--mock", "--kotodama"]);

/** Course ids (each once) and the actors' provider; a mistyped flag stops before any paid voice is used. */
export const parseDramaArgs = (args: readonly string[]): { courseIds: string[]; provider: DramaProvider } => {
  const flags = args.filter((arg) => arg.startsWith("--"));
  const unknown = flags.filter((flag) => !KNOWN_FLAGS.has(flag));
  if (unknown.length > 0) throw new Error(`Unknown option: ${unknown.join(", ")} (use --mock or --kotodama)`);
  const provider: DramaProvider = flags.includes("--mock")
    ? "mock"
    : flags.includes("--kotodama")
      ? "kotodama"
      : "elevenlabs";
  const courseIds = [...new Set(args.filter((arg) => !arg.startsWith("--")))];
  return { courseIds, provider };
};

/** Kotodama speaks only Japanese, so English actors fall back to ElevenLabs. */
export const actorProviderFor = (language: CourseLanguage, requested: DramaProvider): DramaProvider =>
  requested === "kotodama" && language === "en" ? "elevenlabs" : requested;

/** Japanese narrators are read locally; English ones by ElevenLabs, or the offline mock when testing the flow. */
export const narratorEngineFor = (language: CourseLanguage, provider: DramaProvider): NarratorEngine =>
  language === "ja" ? "kokoro" : provider === "mock" ? "mock" : "elevenlabs";
