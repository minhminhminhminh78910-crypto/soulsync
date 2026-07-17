import { useState } from "react";
import { MOODS } from "../lib/constants";
import type { Mood, JournalEntry } from "../types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface Props {
  entries: JournalEntry[];
  onAdd: (entry: JournalEntry) => void;
}

function MoodPicker({ selected, onSelect }: { selected: Mood | null; onSelect: (m: Mood) => void }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {MOODS.map((m) => (
        <button
          key={m.id}
          onClick={() => onSelect(m)}
          className="py-2.5 px-1 rounded-xl flex flex-col items-center gap-1 cursor-pointer transition-all duration-200 hover:scale-105"
          style={{
            border: `2px solid ${selected?.id === m.id ? m.color : "transparent"}`,
            background: selected?.id === m.id ? m.bg : "rgba(255,255,255,0.6)",
          }}
        >
          <span className="text-2xl">{m.emoji}</span>
          <span className="text-[11px] text-soul-text2 font-semibold">{m.label}</span>
        </button>
      ))}
    </div>
  );
}

const CHART_COLORS = ["#7c6bc9", "#9b8bd4", "#5ba3d4", "#4db8a0", "#d86fa0", "#f7c948", "#9090b0"];

export default function EmotionJournal({ entries, onAdd }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [text, setText] = useState("");
  const [mood, setMood] = useState<Mood | null>(null);
  const [view, setView] = useState<"list" | "chart">("list");

  const submit = () => {
    if (!text.trim() || !mood) return;
    onAdd({
      id: Date.now().toString(),
      text,
      mood,
      date: new Date().toLocaleDateString("vi-VN"),
      timestamp: Date.now(),
    });
    setText("");
    setMood(null);
    setShowForm(false);
  };

  // Chart data: last 7 entries
  const chartData = [...entries]
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-7)
    .map((e) => ({
      name: e.date.slice(0, 5),
      score: e.mood.score,
      emoji: e.mood.emoji,
      color: e.mood.color,
    }));

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-lora text-soul-text text-xl font-medium">📔 Nhật ký cảm xúc</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setView(view === "list" ? "chart" : "list")}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1.5px solid #ddd3ef",
              color: "#7c6bc9",
            }}
          >
            {view === "list" ? "📊 Biểu đồ" : "📋 Danh sách"}
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="gradient-purple text-white border-none rounded-xl px-4 py-1.5 text-xs font-semibold cursor-pointer"
          >
            + Ghi hôm nay
          </button>
        </div>
      </div>

      {/* Add form */}
      {showForm && (
        <div
          className="rounded-2xl p-4 mb-4"
          style={{
            background: "rgba(255,255,255,0.82)",
            boxShadow: "0 4px 16px rgba(100,80,160,0.1)",
            animation: "fadeUp 0.3s ease forwards",
          }}
        >
          <p className="text-xs text-soul-text2 mb-3">Bạn đang cảm thấy thế nào hôm nay?</p>
          <MoodPicker selected={mood} onSelect={setMood} />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Hôm nay mình muốn ghi lại..."
            rows={3}
            className="w-full mt-3 p-3 rounded-xl resize-none outline-none text-sm text-soul-text leading-relaxed"
            style={{
              border: "1.5px solid #ddd3ef",
              background: "rgba(255,255,255,0.95)",
              fontFamily: "Nunito, sans-serif",
            }}
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={submit}
              disabled={!text.trim() || !mood}
              className="flex-1 gradient-purple text-white border-none rounded-xl py-2.5 text-sm font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Lưu lại 💜
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-4 py-2.5 text-soul-text3 text-sm rounded-xl cursor-pointer"
              style={{ background: "rgba(255,255,255,0.8)", border: "1px solid #ddd3ef" }}
            >
              Huỷ
            </button>
          </div>
        </div>
      )}

      {/* Chart view */}
      {view === "chart" && (
        <div
          className="rounded-2xl p-4 mb-4"
          style={{ background: "rgba(255,255,255,0.7)" }}
        >
          {chartData.length < 2 ? (
            <p className="text-center text-soul-text3 text-sm py-6">
              Cần ít nhất 2 ghi chú để xem biểu đồ 📈
            </p>
          ) : (
            <>
              <p className="text-xs text-soul-text2 mb-3">Xu hướng cảm xúc 7 ngày gần đây</p>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={chartData} barSize={24}>
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9090b0" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 5]} hide />
                  <Tooltip
                    formatter={(v: number) => [`Điểm: ${v}/5`, "Cảm xúc"]}
                    contentStyle={{ borderRadius: 8, border: "none", fontSize: 12, background: "rgba(255,255,255,0.95)" }}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, i) => (
                      <Cell key={i} fill={entry.color || CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </>
          )}
        </div>
      )}

      {/* List view */}
      {view === "list" && (
        <div className="flex flex-col gap-2.5 max-h-[400px] overflow-y-auto scrollbar-thin pr-1">
          {entries.length === 0 && (
            <p className="text-center text-soul-text3 text-sm py-10">
              Chưa có ghi chú nào. Hãy bắt đầu nhật ký của bạn nhé 🌸
            </p>
          )}
          {[...entries].sort((a, b) => b.timestamp - a.timestamp).map((e) => (
            <div
              key={e.id}
              className="rounded-xl px-3.5 py-3"
              style={{
                background: e.mood.bg,
                borderLeft: `3px solid ${e.mood.color}`,
                animation: "slideIn 0.3s ease",
              }}
            >
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xl">{e.mood.emoji}</span>
                <span className="text-[11px] text-soul-text3">{e.date}</span>
              </div>
              <p className="text-sm text-soul-text leading-relaxed">{e.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
