import { useCallback } from "react";
import { MOOD_KEYWORDS, MOODS } from "../lib/constants";
import type { Mood, MoodId } from "../types";

export function useMoodDetection() {
  const detectMood = useCallback((text: string): Mood | null => {
    const lower = text.toLowerCase();
    let bestMatch: MoodId | null = null;
    let bestScore = 0;

    for (const [moodId, keywords] of Object.entries(MOOD_KEYWORDS)) {
      const score = keywords.filter((kw) => lower.includes(kw)).length;
      if (score > bestScore) {
        bestScore = score;
        bestMatch = moodId as MoodId;
      }
    }

    if (!bestMatch) return null;
    return MOODS.find((m) => m.id === bestMatch) ?? null;
  }, []);

  return { detectMood };
}
