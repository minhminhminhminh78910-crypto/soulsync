import { useState } from "react";
import { MUSIC_SUGGESTIONS, ACTIVITIES } from "../lib/constants";
import type { Mood } from "../types";

interface Props {
  currentMood: Mood | null;
}

export default function Reminders({ currentMood }: Props) {
  const [water, setWater] = useState(0);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setChecked((p) => ({ ...p, [id]: !p[id] }));

  const reminders = [
    {
      id: "sleep",
      icon: "🌙",
      label: "Ngủ đủ 7-8 tiếng",
      sub: "Giờ ngủ đề xuất: 22:30 - 06:30",
      color: "#ede8f5",
      accent: "#7c6bc9",
    },
    {
      id: "break",
      icon: "🧘",
      label: "Nghỉ ngơi 5 phút",
      sub: "Mỗi 45 phút học/làm",
      color: "#e6f4f1",
      accent: "#4db8a0",
    },
    {
      id: "phone",
      icon: "📵",
      label: "Giảm thời gian điện thoại",
      sub: "Tắt thông báo 1 tiếng trước ngủ",
      color: "#fce8f0",
      accent: "#d86fa0",
    },
    {
      id: "walk",
      icon: "🚶",
      label: "Đi bộ nhẹ 15 phút",
      sub: "Tốt cho tâm trạng và sức khỏe",
      color: "#e8f4fd",
      accent: "#5ba3d4",
    },
  ];

  const music = currentMood ? MUSIC_SUGGESTIONS[currentMood.id] ?? [] : [];
  const activities = currentMood ? ACTIVITIES[currentMood.id] ?? [] : [];

  return (
    <div className="space-y-5">
      {/* Water tracker */}
      <div
        className="rounded-2xl p-4"
        style={{ background: "rgba(255,255,255,0.75)", boxShadow: "0 2px 12px rgba(91,163,212,0.1)" }}
      >
        <div className="flex justify-between items-center mb-3">
          <div>
            <p className="font-semibold text-soul-text text-sm">💧 Uống đủ nước</p>
            <p className="text-xs text-soul-text3 mt-0.5">Mục tiêu: 8 ly / ngày</p>
          </div>
          <span className="text-xl font-bold text-soul-blue">{water}/8</span>
        </div>
        <div className="flex gap-1.5 mb-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-3 rounded-full transition-all duration-300 cursor-pointer"
              style={{ background: i < water ? "#5ba3d4" : "rgba(91,163,212,0.18)" }}
              onClick={() => setWater(i < water ? i : i + 1)}
            />
          ))}
        </div>
        <button
          onClick={() => setWater((w) => Math.min(w + 1, 8))}
          disabled={water >= 8}
          className="w-full py-2 rounded-xl text-xs font-semibold text-white border-none cursor-pointer disabled:opacity-40"
          style={{ background: "linear-gradient(135deg,#5ba3d4,#7ab8e0)" }}
        >
          {water >= 8 ? "Đã đủ nước rồi 🎉" : "Uống thêm một ly +"}
        </button>
      </div>

      {/* Reminder cards */}
      <div className="space-y-2.5">
        <h3 className="font-lora text-soul-text text-base font-medium">⏰ Danh sách nhắc nhở</h3>
        {reminders.map((r) => (
          <div
            key={r.id}
            className="rounded-xl px-3.5 py-3 flex items-center gap-3 cursor-pointer transition-opacity"
            style={{
              background: r.color,
              borderLeft: `3px solid ${r.accent}`,
              opacity: checked[r.id] ? 0.55 : 1,
            }}
            onClick={() => toggle(r.id)}
          >
            <span className="text-xl">{r.icon}</span>
            <div className="flex-1">
              <p
                className="text-sm font-semibold"
                style={{
                  color: "#2d2d3a",
                  textDecoration: checked[r.id] ? "line-through" : "none",
                }}
              >
                {r.label}
              </p>
              <p className="text-[11px] text-soul-text3 mt-0.5">{r.sub}</p>
            </div>
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
              style={{
                background: checked[r.id] ? r.accent : "rgba(255,255,255,0.7)",
                border: `1.5px solid ${r.accent}`,
              }}
            >
              {checked[r.id] && <span className="text-white text-xs">✓</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Music suggestions */}
      {currentMood && (
        <div
          className="rounded-2xl p-4"
          style={{ background: "linear-gradient(135deg,rgba(124,107,201,0.1),rgba(91,163,212,0.07))" }}
        >
          <h3 className="font-lora text-soul-text text-base font-medium mb-3">
            🎵 Nhạc cho tâm trạng {currentMood.emoji} {currentMood.label}
          </h3>
          <div className="space-y-2 mb-4">
            {music.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5"
                style={{ background: "rgba(255,255,255,0.8)" }}
              >
                <span className="text-soul-purple text-base">🎵</span>
                <span className="text-sm text-soul-text">{s}</span>
              </div>
            ))}
          </div>

          <h3 className="font-lora text-soul-text text-base font-medium mb-3">💡 Gợi ý hoạt động</h3>
          <div className="space-y-2">
            {activities.map((a, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5"
                style={{ background: "rgba(255,255,255,0.8)" }}
              >
                <span className="text-base">✦</span>
                <span className="text-sm text-soul-text">{a}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!currentMood && (
        <div
          className="rounded-2xl p-5 text-center"
          style={{ background: "rgba(255,255,255,0.5)" }}
        >
          <p className="text-2xl mb-2">🎶</p>
          <p className="text-sm text-soul-text2">
            Chia sẻ tâm trạng trong phần trò chuyện để mình gợi ý nhạc và hoạt động phù hợp nhé
          </p>
        </div>
      )}
    </div>
  );
}
