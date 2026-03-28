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
      <div className="lux-noise" />

      <div className="lux-card">
        {/* Top accent line */}
        <div className="lux-top-accent" />

        {/* Header */}
        <div className="lux-header">
          <div className="lux-icon-wrap">
            {/* Scales of justice */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 3v18M12 3l-7 4.5v5c0 2.5 1.5 4.5 3.5 5.5M12 3l7 4.5v5c0 2.5-1.5 4.5-3.5 5.5" stroke="#8B6914" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M5 7.5l-3 5h6l-3-5zM19 7.5l-3 5h6l-3-5z" stroke="#8B6914" strokeWidth="1.4" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="lux-header-text">
            <span className="lux-title">Легальность</span>
            <span className="lux-subtitle">Юридическая экспертиза</span>
          </div>
          {/* Sparkle star */}
          <div className="lux-star-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l2.2 7.8H22l-6.5 4.7 2.5 7.8L12 17.5l-6 4.8 2.5-7.8L2 9.8h7.8L12 2z" stroke="#B8922A" strokeWidth="1.4" fill="none"/>
            </svg>
          </div>
        </div>

        {/* Ornament divider */}
        <div className="lux-ornament">
          <div className="lux-orn-line" />
          <div className="lux-orn-diamond" />
          <div className="lux-orn-line" />
        </div>

        {/* Description */}
        <p className="lux-description">
          Профессиональная правовая экспертиза по вопросам лицензирования,
          юрисдикции и международного права. Ответы верифицированы
          сертифицированными юристами.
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

        {/* Thin section divider */}
        <div className="lux-section-line" />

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
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 2L15 22l-4-9-9-4 20-7z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Cost badge — sparkle icon matching user's screenshot */}
        <div className="lux-cost-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="lux-sparkle">
            <path d="M12 2l1.8 7.2 7.2 1.8-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2z" fill="#B8922A"/>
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
