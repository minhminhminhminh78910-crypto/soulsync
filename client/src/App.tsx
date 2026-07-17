import { useState } from "react";
import WelcomeScreen from "./components/WelcomeScreen";
import ChatPage from "./components/ChatPage";
import EmotionJournal from "./components/EmotionJournal";
import Reminders from "./components/Reminders";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { AFFIRMATIONS } from "./lib/constants";
import type { AppScreen, AppTab, Mood, JournalEntry } from "./types";

const AFFIRMATION = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];

const TABS: { id: AppTab; label: string }[] = [
  { id: "chat",      label: "💬 Trò chuyện" },
  { id: "journal",   label: "📔 Nhật ký" },
  { id: "reminders", label: "⏰ Nhắc nhở" },
];

export default function App() {
  const [screen, setScreen] = useState<AppScreen>("welcome");
  const [tab, setTab] = useState<AppTab>("chat");
  const [silentMode, setSilentMode] = useState(false);
  const [currentMood, setCurrentMood] = useState<Mood | null>(null);
  const [journalEntries, setJournalEntries] = useLocalStorage<JournalEntry[]>(
    "soulsync_journal",
    []
  );

  if (screen === "welcome") {
    return <WelcomeScreen onEnter={() => setScreen("main")} />;
  }

  return (
    <div
      className="flex flex-col gradient-soul"
      style={{ minHeight: "100vh", maxHeight: "100dvh" }}
    >
      {/* ── Header ── */}
      <header
        className="glass flex items-center justify-between px-4 py-3 sticky top-0 z-50"
        style={{ borderBottom: "1px solid rgba(124,107,201,0.1)" }}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full gradient-purple flex items-center justify-center text-lg">
            🌸
          </div>
          <div>
            <div className="font-lora font-medium text-soul-text text-base leading-tight">
              SoulSync
            </div>
            <div className="text-[11px] text-soul-teal">● Luôn ở đây với bạn</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {currentMood && (
            <span
              className="text-xs text-soul-text2 px-2.5 py-1 rounded-2xl hidden sm:inline-flex items-center gap-1"
              style={{ background: currentMood.bg }}
            >
              {currentMood.emoji} {currentMood.label}
            </span>
          )}
          <button
            onClick={() => setSilentMode((p) => !p)}
            className="rounded-2xl px-3 py-1.5 text-xs font-bold cursor-pointer border-none font-nunito transition-all"
            style={{
              background: silentMode
                ? "linear-gradient(135deg,#7c6bc9,#9b8bd4)"
                : "rgba(255,255,255,0.85)",
              color: silentMode ? "#fff" : "#7c6bc9",
              border: silentMode ? "none" : "1.5px solid #ddd3ef",
            }}
          >
            {silentMode ? "🤫 Im lặng" : "🎙️ Bình thường"}
          </button>
        </div>
      </header>

      {/* ── Affirmation banner ── */}
      <div
        className="text-center py-2.5 px-4"
        style={{
          background: "linear-gradient(135deg,rgba(124,107,201,0.12),rgba(91,163,212,0.08))",
          borderBottom: "1px solid rgba(124,107,201,0.07)",
        }}
      >
        <p className="font-lora italic text-soul-purple text-sm">💜 {AFFIRMATION}</p>
      </div>

      {/* ── Tabs ── */}
      <nav
        className="flex glass-soft"
        style={{
          borderBottom: "1px solid rgba(124,107,201,0.08)",
          padding: "0 8px",
        }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="flex-1 py-3 text-xs font-bold cursor-pointer border-none font-nunito transition-all"
            style={{
              background: "transparent",
              borderBottom: `2.5px solid ${tab === t.id ? "#7c6bc9" : "transparent"}`,
              color: tab === t.id ? "#7c6bc9" : "#9090b0",
            }}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {/* ── Content ── */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {tab === "chat" && (
          <ChatPage
            silentMode={silentMode}
            currentMood={currentMood}
            onMoodDetected={(m) => setCurrentMood(m)}
          />
        )}

        {tab === "journal" && (
          <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
            <EmotionJournal
              entries={journalEntries}
              onAdd={(entry) => setJournalEntries((prev) => [entry, ...prev])}
            />
          </div>
        )}

        {tab === "reminders" && (
          <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
            <Reminders currentMood={currentMood} />
          </div>
        )}
      </main>

      {/* ── Privacy footer ── */}
      <footer className="text-center py-2" style={{ background: "rgba(255,255,255,0.3)" }}>
        <p className="text-[10px] text-soul-text3">🔒 Dữ liệu lưu cục bộ · Không gửi lên server</p>
      </footer>
    </div>
  );
}
