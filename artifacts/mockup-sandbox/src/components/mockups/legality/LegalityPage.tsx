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
    <div className="lp-root">
      <div className="lp-noise" />

      {/* ── Hero header ── */}
      <header className="lp-header">
        <div className="lp-header-inner">
          <div className="lp-icon-wrap">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 3l-7 4v5c0 3.3 2 6.3 5 7.7 1 .5 2 .8 2 .8s1-.3 2-.8c3-1.4 5-4.4 5-7.7V7l-7-4z" stroke="#6b3f10" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(107,63,16,0.08)"/>
              <path d="M8 12l2.5 2.5L16 9" stroke="#8B5A1A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h1 className="lp-title">Легальность</h1>
            <p className="lp-tagline">Юридическая экспертиза</p>
          </div>
          <div className="lp-badge-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24"><path d="M12 2l1.8 7.2 7.2 1.8-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2z" fill="#7a4d14"/></svg>
          </div>
        </div>

        {/* Bronze ornament */}
        <div className="lp-ornament">
          <div className="lp-orn-line" />
          <div className="lp-orn-diamond" />
          <div className="lp-orn-line" />
        </div>

        {/* Description */}
        <p className="lp-desc">
          Получите экспертный правовой анализ по вопросам легальности,
          лицензирования и международной юрисдикции. Ответы верифицированы
          сертифицированными юристами.
        </p>
      </header>

      {/* ── Main content ── */}
      <main className="lp-main">
        {/* Suggestions label */}
        <p className="lp-label">Задайте вопрос по легальности:</p>

        {/* Chips */}
        <div className="lp-chips">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              className={`lp-chip ${active === s ? "lp-chip-active" : ""}`}
              onClick={() => handleSuggestion(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </main>

      {/* ── Footer: input then cost ── */}
      <footer className="lp-footer">
        <div className="lp-input-wrap">
          {/* Top-left label inside the input area */}
          <div className="lp-input-label">Ваш вопрос</div>
          <textarea
            className="lp-textarea"
            placeholder="Задайте вопрос по легальности..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            rows={3}
          />
          <button className="lp-send" aria-label="Отправить">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M22 2L15 22l-4-9-9-4 20-7z" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="lp-cost-badge">
          <svg width="10" height="10" viewBox="0 0 24 24">
            <path d="M12 2l1.8 7.2 7.2 1.8-7.2 1.8L12 20l-1.8-7.2L3 11l7.2-1.8L12 2z" fill="#9a6820"/>
          </svg>
          <span>
            Стоимость ответа:{" "}
            <span className="lp-cost-val">0.2 InCoin</span>
          </span>
        </div>
      </footer>
    </div>
  );
}

export default LegalityPage;
