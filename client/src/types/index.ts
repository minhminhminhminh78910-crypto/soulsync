export type MoodId =
  | "happy"
  | "calm"
  | "sad"
  | "anxious"
  | "lonely"
  | "tired"
  | "grateful"
  | "excited";

export interface Mood {
  id: MoodId;
  label: string;
  emoji: string;
  color: string;
  bg: string;
  score: number; // 1-5 for chart
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface JournalEntry {
  id: string;
  text: string;
  mood: Mood;
  date: string; // formatted
  timestamp: number;
}

export interface UserProfile {
  name?: string;
  recentMoods?: string[];
}

export type AppScreen = "welcome" | "main";
export type AppTab = "chat" | "journal" | "reminders";
