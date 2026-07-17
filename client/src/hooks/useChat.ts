import { useState, useCallback, useRef } from "react";
import type { Message } from "../types";

const API_BASE = "/api";

interface UseChatOptions {
  silentMode: boolean;
  userProfile?: { name?: string; recentMoods?: string[] };
}

export function useChat({ silentMode, userProfile }: UseChatOptions) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Xin chào 🌸 Mình là SoulSync — người bạn đồng hành của bạn. Hôm nay bạn đang cảm thấy thế nào?",
      timestamp: new Date(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || loading) return;

      const userMsg: Message = {
        id: Date.now().toString(),
        role: "user",
        content: content.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);
      setError(null);

      // Abort previous request if any
      abortRef.current?.abort();
      abortRef.current = new AbortController();

      try {
        const apiMessages = [...messages, userMsg]
          .slice(-20)
          .map(({ role, content }) => ({ role, content }));

        const res = await fetch(`${API_BASE}/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: abortRef.current.signal,
          body: JSON.stringify({
            messages: apiMessages,
            silentMode,
            userProfile,
          }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Lỗi kết nối server");
        }

        const data = await res.json();
        const assistantMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") return;
        const msg = err instanceof Error ? err.message : "Lỗi không xác định";
        setError(msg);
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: "Xin lỗi, mình gặp chút trục trặc. Bạn thử lại sau nhé 🌸",
            timestamp: new Date(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [messages, loading, silentMode, userProfile]
  );

  const clearChat = useCallback(() => {
    setMessages([
      {
        id: "welcome-new",
        role: "assistant",
        content: "Mình ở đây, sẵn sàng lắng nghe bạn 💜 Hôm nay thế nào?",
        timestamp: new Date(),
      },
    ]);
    setError(null);
  }, []);

  return { messages, loading, error, sendMessage, clearChat };
}
