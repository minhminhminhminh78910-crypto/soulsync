import { useState, useEffect } from "react";

interface Props {
  onEnter: () => void;
}

const steps = [
  { emoji: "🌸", title: "Chào mừng đến với SoulSync", sub: "Nơi bạn luôn được lắng nghe" },
  { emoji: "💜", title: "Bạn không cần phải ổn",      sub: "Mình ở đây để đồng hành cùng bạn" },
  { emoji: "✨", title: "Sẵn sàng chưa?",              sub: "Hãy bắt đầu hành trình của bạn" },
];

export default function WelcomeScreen({ onEnter }: Props) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step < 2) {
      const t = setTimeout(() => setStep((s) => s + 1), 1900);
      return () => clearTimeout(t);
    }
  }, [step]);

  return (
    <div className="min-h-screen gradient-soul flex flex-col items-center justify-center px-8">
      <div
        className="text-center max-w-sm w-full"
        style={{ animation: "fadeUp 0.8s ease forwards" }}
      >
        {/* Logo */}
        <div className="mb-3">
          <span
            className="text-[5rem] block"
            style={{ animation: "float 3s ease-in-out infinite" }}
          >
            {steps[step].emoji}
          </span>
        </div>

        {/* Text */}
        <h1
          key={step + "-title"}
          className="font-lora text-3xl font-medium text-soul-text mb-3 leading-snug"
          style={{ animation: "fadeUp 0.5s ease forwards" }}
        >
          {steps[step].title}
        </h1>
        <p
          key={step + "-sub"}
          className="text-soul-text2 text-lg mb-10"
          style={{ animation: "fadeUp 0.5s 0.1s ease forwards", opacity: 0 }}
        >
          {steps[step].sub}
        </p>

        {/* Progress dots */}
        <div className="flex gap-2 justify-center mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: i === step ? 24 : 8,
                background: i === step ? "#7c6bc9" : "#ddd3ef",
              }}
            />
          ))}
        </div>

        {/* CTA */}
        {step === 2 && (
          <button
            onClick={onEnter}
            className="gradient-purple text-white border-none rounded-full px-10 py-4 text-base font-semibold cursor-pointer font-nunito transition-transform hover:scale-105 active:scale-95"
            style={{
              boxShadow: "0 8px 24px rgba(124,107,201,0.35)",
              animation: "fadeUp 0.4s ease forwards",
            }}
          >
            Bắt đầu nào 💜
          </button>
        )}
      </div>

      {/* Footer */}
      <p className="fixed bottom-6 text-xs text-soul-text3">
        🔒 Hoàn toàn riêng tư · Chỉ bạn mới thấy
      </p>
    </div>
  );
}
