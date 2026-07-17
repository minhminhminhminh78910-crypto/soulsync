import type { Message } from "../types";

interface Props {
  msg: Message;
}

function formatTime(date: Date) {
  return new Date(date).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ChatBubble({ msg }: Props) {
  const isUser = msg.role === "user";

  return (
    <div
      className={`flex mb-3 ${isUser ? "justify-end" : "justify-start"}`}
      style={{ animation: "bubbleIn 0.4s ease forwards" }}
    >
      {/* Avatar for assistant */}
      {!isUser && (
        <div
          className="w-9 h-9 rounded-full gradient-purple flex items-center justify-center mr-2.5 flex-shrink-0 text-base self-end mb-5"
        >
          🌸
        </div>
      )}

      <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} max-w-[78%]`}>
        <div
          className="px-4 py-3 text-sm leading-relaxed"
          style={{
            borderRadius: isUser ? "20px 20px 4px 20px" : "20px 20px 20px 4px",
            background: isUser
              ? "linear-gradient(135deg, #7c6bc9, #5ba3d4)"
              : "rgba(255,255,255,0.92)",
            color: isUser ? "#fff" : "#2d2d3a",
            boxShadow: "0 2px 12px rgba(100,80,160,0.1)",
            backdropFilter: "blur(8px)",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {msg.content}
        </div>
        <span className="text-[10px] text-soul-text3 mt-1 px-1">
          {formatTime(msg.timestamp)}
        </span>
      </div>
    </div>
  );
}
