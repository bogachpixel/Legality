import { useState } from "react";
import "./legality.css";

const SUGGESTIONS = [
  "Легальность клуба",
  "Регистрации и лицензии",
  "Юрисдикция и штаб-квартира",
  "Гарантии и защита",
  "Международное право",
];

export function LegalityPage() {
  const [value, setValue] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const handleSuggestion = (s: string) => {
    setActive(s);
    setValue(s);
  };

  return (
    <div className="lux-root">
      {/* Ambient background orbs */}
      <div className="lux-orb lux-orb-1" />
      <div className="lux-orb lux-orb-2" />

      <div className="lux-card">
        {/* Header */}
        <div className="lux-header">
          <div className="lux-icon-wrap">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3L4 7v5c0 5 3.6 9.7 8 10.9C16.4 21.7 20 17 20 12V7l-8-4z"
                stroke="#C9A84C"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M9 12l2 2 4-4"
                stroke="#C9A84C"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="lux-header-text">
            <span className="lux-title">Легальность</span>
            <span className="lux-subtitle">Юридическая консультация</span>
          </div>
          <div className="lux-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill="#C9A84C"
              />
            </svg>
            Premium
          </div>
        </div>

        {/* Divider */}
        <div className="lux-divider" />

        {/* Description */}
        <p className="lux-description">
          Получите экспертный правовой анализ по любым вопросам легальности,
          лицензирования и юрисдикции. Ответы подготовлены опытными юридическими
          специалистами с международной практикой.
        </p>

        {/* Suggestions label */}
        <p className="lux-suggest-label">Задайте вопрос по легальности:</p>

        {/* Suggestion chips */}
        <div className="lux-chips">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              className={`lux-chip ${active === s ? "lux-chip-active" : ""}`}
              onClick={() => handleSuggestion(s)}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input area */}
        <div className="lux-input-wrap">
          <textarea
            className="lux-textarea"
            placeholder="Задайте вопрос по легальности..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={3}
          />
          <button className="lux-send" aria-label="Отправить">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M22 2L11 13"
                stroke="#1a1409"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 2L15 22l-4-9-9-4 20-7z"
                stroke="#1a1409"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Cost badge */}
        <div className="lux-cost-badge">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
              fill="#C9A84C"
            />
          </svg>
          <span>
            Стоимость этого ответа:{" "}
            <span className="lux-cost-amount">0.2 InCoin</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default LegalityPage;
