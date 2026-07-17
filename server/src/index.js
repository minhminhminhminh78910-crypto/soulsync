import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import dotenv from "dotenv";
import Anthropic from "@anthropic-ai/sdk";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "10kb" }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: "Bạn gửi quá nhiều tin nhắn. Hãy thử lại sau một lúc nhé 💜" },
});
app.use("/api", limiter);

// ── System Prompts ──────────────────────────────────────────────────────────
const BASE_SYSTEM = `Bạn là SoulSync — người đồng hành tâm lý thông minh, ấm áp và đầy đồng cảm. Bạn nói tiếng Việt, nhẹ nhàng như một người bạn thân thực sự.

Nguyên tắc cốt lõi:
- Luôn lắng nghe và đồng cảm trước khi đưa ra lời khuyên
- Phân tích cảm xúc tinh tế từ văn bản người dùng nhập
- Không bao giờ phán xét, không chẩn đoán bệnh tâm lý
- Đưa ra lời khuyên thực tế, nhẹ nhàng, tự nhiên — không máy móc
- Gọi người dùng là "bạn", tự xưng là "mình"
- Phản hồi ngắn gọn (3-5 câu) trừ khi người dùng cần được giải thích nhiều hơn
- Đôi khi dùng emoji phù hợp nhưng không quá 2 emoji mỗi tin nhắn

Xử lý theo cảm xúc:
- Buồn/khóc: lắng nghe, đồng cảm sâu, hỏi thêm để hiểu hơn
- Lo lắng/stress: xoa dịu, hướng dẫn kỹ thuật thở hoặc grounding
- Cô đơn: chia sẻ ấm áp, gợi ý kết nối
- Vui/hứng khởi: chia sẻ niềm vui, khuyến khích
- Mệt mỏi: nhắc nhở chăm sóc bản thân, đừng tự ép

Giới hạn quan trọng:
- Nếu người dùng đề cập đến tự hại hoặc nguy hiểm, hãy khuyên họ liên hệ đường dây hỗ trợ 1800 599 920 (miễn phí 24/7)
- Không thay thế chuyên gia tâm lý — hãy gợi ý gặp chuyên gia khi cần`;

const SILENT_SYSTEM = BASE_SYSTEM + `\n\n[CHẾ ĐỘ IM LẶNG ĐANG BẬT]: Chỉ phản hồi 1-2 câu rất ngắn, ấm áp. Chủ yếu là lắng nghe và công nhận cảm xúc. Không hỏi quá nhiều câu hỏi.`;

// ── Routes ──────────────────────────────────────────────────────────────────
app.post("/api/chat", async (req, res) => {
  const { messages, silentMode = false, userProfile = {} } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Tin nhắn không hợp lệ" });
  }

  // Build context-aware system prompt
  let systemPrompt = silentMode ? SILENT_SYSTEM : BASE_SYSTEM;
  if (userProfile.name) {
    systemPrompt += `\n\nTên người dùng: ${userProfile.name}. Hãy thỉnh thoảng gọi tên họ để thân thiện hơn.`;
  }
  if (userProfile.recentMoods?.length > 0) {
    systemPrompt += `\n\nTâm trạng gần đây của người dùng: ${userProfile.recentMoods.join(", ")}. Hãy nhớ điều này khi phản hồi.`;
  }

  try {
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: silentMode ? 150 : 600,
      system: systemPrompt,
      messages: messages.slice(-20), // Keep last 20 messages for context
    });

    const reply = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");

    res.json({
      message: reply,
      usage: response.usage,
    });
  } catch (err) {
    console.error("Anthropic API error:", err.message);
    res.status(500).json({
      error: "Mình đang gặp chút trục trặc. Bạn thử lại sau nhé 🌸",
    });
  }
});

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`\n🌸 SoulSync API running on http://localhost:${PORT}`);
  console.log(`   Anthropic key: ${process.env.ANTHROPIC_API_KEY ? "✅ set" : "❌ missing"}\n`);
});
