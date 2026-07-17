# 🌸 SoulSync — Người Đồng Hành Tâm Lý Thông Minh

SoulSync là ứng dụng AI đồng hành tâm lý, giúp người dùng cảm thấy được lắng nghe, thấu hiểu và bớt cô đơn trong cuộc sống hằng ngày.

---

## ✨ Tính Năng

| Tính năng | Mô tả |
|---|---|
| 💬 Chat AI | Trò chuyện tự nhiên với AI thấu hiểu cảm xúc |
| 🤫 Chế độ Im Lặng | AI chỉ lắng nghe, phản hồi ngắn gọn |
| 📔 Nhật ký cảm xúc | Ghi lại tâm trạng hàng ngày |
| 📊 Biểu đồ cảm xúc | Theo dõi xu hướng cảm xúc theo tuần |
| ⏰ Nhắc nhở | Uống nước, ngủ đúng giờ, nghỉ ngơi |
| 🎵 Gợi ý nhạc | Nhạc phù hợp với tâm trạng hiện tại |
| 💡 Gợi ý hoạt động | Hoạt động phù hợp với cảm xúc |
| 💜 Lời tích cực | Affirmation thay đổi mỗi lần vào app |
| 🔒 Riêng tư | Nhật ký lưu cục bộ, không upload |

---

## 🚀 Cài Đặt & Chạy

### Yêu cầu

- Node.js 18+
- Anthropic API Key ([lấy tại đây](https://console.anthropic.com))

### 1. Clone & cài dependencies

```bash
git clone <repo-url>
cd soulsync

# Cài root dependencies
npm install

# Cài client dependencies
cd client && npm install && cd ..

# Cài server dependencies
cd server && npm install && cd ..
```

### 2. Cấu hình API Key

```bash
cd server
cp .env.example .env
# Mở .env và điền ANTHROPIC_API_KEY của bạn
```

### 3. Chạy development

```bash
# Từ thư mục root — chạy cả client và server
npm run dev
```

- **Client**: http://localhost:5173
- **Server API**: http://localhost:3001

### 4. Build production

```bash
cd client && npm run build
```

---

## 📁 Cấu Trúc Dự Án

```
soulsync/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── WelcomeScreen.tsx   # Màn hình chào
│   │   │   ├── ChatPage.tsx        # Trang chat AI
│   │   │   ├── ChatBubble.tsx      # Tin nhắn
│   │   │   ├── EmotionJournal.tsx  # Nhật ký + biểu đồ
│   │   │   └── Reminders.tsx       # Nhắc nhở + nhạc
│   │   ├── hooks/
│   │   │   ├── useChat.ts          # Chat với API
│   │   │   ├── useLocalStorage.ts  # Lưu dữ liệu local
│   │   │   └── useMoodDetection.ts # Phân tích cảm xúc
│   │   ├── lib/
│   │   │   └── constants.ts        # Dữ liệu tĩnh
│   │   ├── types/
│   │   │   └── index.ts            # TypeScript types
│   │   ├── App.tsx                 # Root component
│   │   └── main.tsx                # Entry point
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                     # Express backend
│   ├── src/
│   │   └── index.js            # API server
│   ├── .env.example
│   └── package.json
│
├── package.json                # Root (monorepo)
└── README.md
```

---

## 🔧 Cấu Hình

### Biến môi trường (`server/.env`)

```env
ANTHROPIC_API_KEY=sk-ant-...   # Bắt buộc
PORT=3001                       # Tùy chọn
CLIENT_URL=http://localhost:5173 # Tùy chọn
```

### Tùy chỉnh AI

Chỉnh sửa `BASE_SYSTEM` trong `server/src/index.js` để thay đổi personality của AI.

---

## 🌐 Deploy

### Frontend (Vercel / Netlify)

```bash
cd client
npm run build
# Upload thư mục dist/
```

### Backend (Railway / Render)

```bash
cd server
# Set environment variable ANTHROPIC_API_KEY
npm start
```

Nhớ cập nhật `CLIENT_URL` trong server `.env` sau khi deploy frontend.

---

## 🛡️ Bảo Mật

- Rate limiting: 100 requests/15 phút/IP
- Helmet.js cho HTTP headers
- CORS chỉ cho phép client URL
- Nhật ký lưu `localStorage` trình duyệt, không upload
- Không lưu lịch sử chat trên server

---

## 📞 Hỗ Trợ Khủng Hoảng

Nếu bạn hoặc ai đó cần hỗ trợ ngay:
- **Đường dây hỗ trợ tâm lý**: 1800 599 920 (miễn phí, 24/7)

---

Made with 💜 by SoulSync Team
