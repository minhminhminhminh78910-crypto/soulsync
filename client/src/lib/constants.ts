import type { Mood } from "../types";

export const MOODS: Mood[] = [
  { id: "happy",    label: "Vui vẻ",    emoji: "😊", color: "#f7c948", bg: "#fffbeb", score: 5 },
  { id: "calm",     label: "Bình yên",  emoji: "😌", color: "#4db8a0", bg: "#e6f4f1", score: 4 },
  { id: "grateful", label: "Biết ơn",   emoji: "🙏", color: "#e8914a", bg: "#fef3e8", score: 4 },
  { id: "excited",  label: "Hứng khởi", emoji: "✨", color: "#7c6bc9", bg: "#ede8f5", score: 5 },
  { id: "tired",    label: "Mệt mỏi",   emoji: "😴", color: "#9090b0", bg: "#f0f0f8", score: 3 },
  { id: "lonely",   label: "Cô đơn",    emoji: "🌙", color: "#7c6bc9", bg: "#ede8f5", score: 2 },
  { id: "anxious",  label: "Lo lắng",   emoji: "😰", color: "#d86fa0", bg: "#fce8f0", score: 2 },
  { id: "sad",      label: "Buồn",      emoji: "😢", color: "#5ba3d4", bg: "#e8f4fd", score: 1 },
];

export const AFFIRMATIONS = [
  "Bạn đang làm rất tốt hơn mức bạn nghĩ đấy 💜",
  "Mỗi ngày bạn tồn tại là một chiến thắng nhỏ ✨",
  "Cảm xúc của bạn hoàn toàn hợp lệ và xứng đáng được lắng nghe 🌿",
  "Bạn không cần phải hoàn hảo để xứng đáng được yêu thương 🌸",
  "Hãy nhẹ nhàng với bản thân như bạn nhẹ nhàng với người bạn yêu 🤗",
  "Sau mưa trời lại sáng — và bạn đã vượt qua rất nhiều cơn mưa rồi 🌈",
  "Sự hiện diện của bạn trên đời này là một món quà 🎁",
  "Bạn không cần phải có câu trả lời cho mọi thứ ngay lúc này 🕊️",
  "Nghỉ ngơi cũng là một cách làm việc hiệu quả 🌙",
  "Bạn đủ tốt. Bạn đủ mạnh. Bạn đủ xứng đáng 💫",
];

export const MUSIC_SUGGESTIONS: Record<string, string[]> = {
  happy:    ["Lo-fi happy beats", "Indie pop nhẹ nhàng", "Jazz buổi sáng"],
  calm:     ["Lo-fi chill", "Nature sounds", "Tibetan bowls"],
  sad:      ["Nhạc không lời", "Piano buồn nhẹ nhàng", "Rain + lo-fi"],
  anxious:  ["Binaural beats 40Hz", "Nhạc thiền định", "Ocean waves"],
  lonely:   ["Indie folk ấm áp", "Acoustic guitar", "Nhạc phòng yên tĩnh"],
  tired:    ["Sleep music 432Hz", "Delta waves", "Nhạc ngủ nhẹ"],
  grateful: ["Morning meditation", "Uplifting instrumental", "Nhạc cảm ơn"],
  excited:  ["Indie electro nhẹ", "Upbeat lo-fi", "Feel-good playlist"],
};

export const ACTIVITIES: Record<string, string[]> = {
  happy:    ["Ghi lại 3 điều tốt đẹp hôm nay", "Chia sẻ niềm vui với ai đó", "Làm điều gì đó sáng tạo"],
  calm:     ["Ngồi thiền 5 phút", "Đọc sách yêu thích", "Đi dạo ngắm thiên nhiên"],
  sad:      ["Viết nhật ký cảm xúc", "Gọi điện cho người thân", "Cho phép bản thân nghỉ ngơi"],
  anxious:  ["Thở sâu 4-7-8", "Viết ra những lo lắng", "Tập yoga nhẹ 10 phút"],
  lonely:   ["Nhắn tin hỏi thăm ai đó", "Tham gia cộng đồng online", "Tự đưa mình đi cà phê"],
  tired:    ["Nghỉ ngơi không cần lý do", "Ngủ sớm tối nay", "Uống trà thảo mộc ấm"],
  grateful: ["Viết thư cảm ơn ai đó", "Chia sẻ điều bạn trân trọng", "Thực hành mindfulness"],
  excited:  ["Lên kế hoạch cho ước mơ", "Bắt đầu dự án mới nhỏ", "Chia sẻ năng lượng tích cực"],
};

export const MOOD_KEYWORDS: Record<string, string[]> = {
  sad:      ["buồn", "khóc", "tệ", "chán", "thất vọng", "cô đơn", "một mình", "trống rỗng"],
  anxious:  ["lo", "sợ", "căng thẳng", "áp lực", "stress", "hồi hộp", "bất an", "lo lắng"],
  happy:    ["vui", "hạnh phúc", "tuyệt", "hay", "tốt lắm", "mừng", "phấn khởi", "thích"],
  tired:    ["mệt", "kiệt sức", "uể oải", "chán nản", "không muốn", "burnout"],
  grateful: ["cảm ơn", "biết ơn", "trân trọng", "may mắn", "hạnh phúc vì"],
  excited:  ["hào hứng", "thú vị", "không thể chờ", "tuyệt vời", "wow", "amazing"],
  lonely:   ["cô đơn", "một mình", "không ai", "trống rỗng", "lạc lõng"],
  calm:     ["bình yên", "nhẹ nhàng", "thoải mái", "relax", "ổn"],
};
