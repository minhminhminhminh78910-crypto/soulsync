import { useState, useRef, useEffect, useCallback } from "react";
import { useChat } from "../hooks/useChat";
import { useMoodDetection } from "../hooks/useMoodDetection";
import ChatBubble from "./ChatBubble";
import { MOODS, MUSIC_SUGGESTIONS, ACTIVITIES } from "../lib/constants";
import type { Mood } from "../types";

interface Props {
  silentMode: boolean;
  currentMood: Mood | null;
  onMoodDetected: (mood: Mood) => void;
}

function TypingIndicator() {
  return (
    <div className="flex items-center mb-3">
      <div className="w-9 h-9 rounded-full gradient-purple flex items-center justify-center mr-2.5 flex-shrink-0 text-base">
        🌸
      </div>
      <div
        className="flex items-center gap-1.5 px-4 py-3 rounded-[20px_20px_20px_4px]"
        style={{ background: "rgba(255,255,255,0.92)", boxShadow: "0 2px 12px rgba(100,80,160,0.1)" }}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              background: "#9b8bd4",
              animation: `pulse 1s ${i * 0.2}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ChatPage({ silentMode, currentMood, onMoodDetected }: Props) {
  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { detectMood } = useMoodDetection();

  const { messages, loading, sendMessage, clearChat } = useChat({
    silentMode,
    userProfile: {
      recentMoods: currentMood ? [currentMood.label] : undefined,
    },
  });

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 100) + "px";
    }
  }, [input]);

  const handleSend = useCallback(async () => {
    if (!input.trim() || loading) return;
    const detected = detectMood(input);
    if (detected) onMoodDetected(detected);
    await sendMessage(input.trim());
    setInput("");
  }, [input, loading, detectMood, onMoodDetected, sendMessage]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickMoods = MOODS.slice(0, 6);
  const showQuickPick = messages.length <= 1;

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-thin">
        {messages.map((m) => (
          <ChatBubble key={m.id} msg={m} />
        ))}
        {loading && <TypingIndicator />}
        <div ref={chatEndRef} />
      </div>

      {/* Quick mood selector */}
      {showQuickPick && (
        <div className="px-4 pb-2" style={{ animation: "fadeUp 0.5s ease" }}>
          <p className="text-[11px] text-soul-text3 mb-2 text-center">Chọn nhanh tâm trạng</p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {quickMoods.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  onMoodDetected(m);
                  setInput(`Hôm nay mình cảm thấy ${m.label} ${m.emoji}`);
                  textareaRef.current?.focus();
                }}
                className="flex-shrink-0 px-3 py-2 rounded-2xl text-xs text-soul-text2 font-semibold cursor-pointer transition-all hover:scale-105"
                style={{ background: m.bg, border: `1.5px solid ${m.color}25` }}
              >
                {m.emoji} {m.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mood-based suggestions */}
      {currentMood && messages.length > 2 && (
        <div className="px-4 pb-2">
          <div
            className="rounded-xl px-3 py-2.5"
            style={{ background: currentMood.bg, border: `1px solid ${currentMood.color}20` }}
          >
            <p className="text-[10px] text-soul-text3 mb-1.5">Gợi ý cho bạn</p>
            <div className="flex flex-wrap gap-1.5">
              {(MUSIC_SUGGESTIONS[currentMood.id] ?? []).slice(0, 2).map((s, i) => (
                <span
                  key={"m" + i}
                  className="text-[11px] text-soul-text2 px-2.5 py-1 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.85)" }}
                >
                  🎵 {s}
                </span>
              ))}
              {(ACTIVITIES[currentMood.id] ?? []).slice(0, 1).map((a, i) => (
                <span
                  key={"a" + i}
                  className="text-[11px] text-soul-text2 px-2.5 py-1 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.85)" }}
                >
                  💡 {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input area */}
      <div
        className="px-4 py-3 flex gap-2.5 items-end"
        style={{
          background: "rgba(255,255,255,0.65)",
          backdropFilter: "blur(8px)",
          borderTop: "1px solid rgba(124,107,201,0.08)",
        }}
      >
        <button
          onClick={clearChat}
          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-soul-text3 hover:text-soul-purple transition-colors cursor-pointer"
          style={{ background: "rgba(255,255,255,0.8)", border: "1px solid #ddd3ef" }}
          title="Bắt đầu cuộc trò chuyện mới"
        >
          🔄
        </button>

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={silentMode ? "Mình đang lắng nghe bạn... 🤫" : "Chia sẻ với mình nhé... 💬"}
          rows={1}
          className="flex-1 resize-none outline-none text-sm text-soul-text leading-relaxed"
          style={{
            padding: "10px 14px",
            borderRadius: 16,
            border: "1.5px solid #ddd3ef",
            background: "rgba(255,255,255,0.95)",
            fontFamily: "Nunito, sans-serif",
            maxHeight: 100,
          }}
        />

        <button
          onClick={handleSend}
          disabled={!input.trim() || loading}
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-none cursor-pointer transition-all duration-200 disabled:cursor-not-allowed"
          style={{
            background:
              input.trim() && !loading
                ? "linear-gradient(135deg,#7c6bc9,#9b8bd4)"
                : "#ddd3ef",
            transform: input.trim() && !loading ? "scale(1)" : "scale(0.9)",
          }}
        >
          {loading ? (
            <div
              className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"
            />
          ) : (
            <span className="text-lg">💜</span>
          )}
        </button>
      </div>
    </div>
  );
}
