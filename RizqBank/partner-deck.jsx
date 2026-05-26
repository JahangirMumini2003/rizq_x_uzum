/* partner-deck.jsx — Rizq Partner Proposal (Kapitalbank × Uzum)
   Mirrors investor-deck.jsx but:
   - PartnerHeader badge says "Партнёрское предложение"
   - Team has 2 co-founders (Jahongir CEO, Shokhrukh CCO) + 3 founding partners
   - GTM mentions Clockster, Workly integrations + own sales
   - Adds S05Bank (что получает банк) into the flow
*/
/* global React, ReactDOM, RizqLogo, Icon, Btn, Reveal,
   SecHead, DataTable, AnimatedNumber,
   S01Hero, S02Problem, S03Solution, S05Bank, S07Halal, S08Revenue, S09Market, S10Uyda,
   S_WhyNow, S_BizIntro, S_Ask, S_Exit */

const { useState: useSP, useEffect: useEP } = React;

/* ============================================================
   PARTNER HEADER
   ============================================================ */
function PartnerHeader() {
  const [scrolled, setScrolled] = useSP(false);
  useEP(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "oklch(0.965 0.014 85 / 0.85)" : "transparent",
      backdropFilter: scrolled ? "saturate(180%) blur(14px)" : "none",
      WebkitBackdropFilter: scrolled ? "saturate(180%) blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
      transition: "background .2s, border-color .2s",
    }}>
      <div className="container bank-header-row" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 72, gap: 16,
      }}>
        <a href="index.html" className="bank-back" style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "var(--ink-3)", fontSize: 13, fontWeight: 600 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>
          <span className="bank-back-label">На главную</span>
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <RizqLogo/>
          <span className="bank-deck-badge" style={{
            fontFamily: "var(--f-mono)", fontSize: 10,
            padding: "5px 9px", borderRadius: 6,
            background: "oklch(0.95 0.05 200)", color: "oklch(0.35 0.13 240)",
            border: "1px solid oklch(0.80 0.10 230)",
            letterSpacing: "0.08em", textTransform: "uppercase",
          }}>Kapitalbank × Uzum</span>
        </div>
        <span className="bank-confidential" style={{
          fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 600,
          padding: "6px 10px", borderRadius: 999,
          background: "var(--bg-deep)", color: "var(--brand)",
          letterSpacing: "0.12em", textTransform: "uppercase",
        }}>● Партнёрское предложение</span>
      </div>
    </header>
  );
}

/* ============================================================
   PARTNER TEAM — 2 co-founders + 3 founding partners
   ============================================================ */
function S_PartnerTeam() {
  const cofounders = [
    {
      name: "Муминов Джахонгир", role: "CEO · Co-founder",
      b: "Основатель Screenix AI. 6+ лет в продукте. Руководил запуском продуктов с миллионами пользователей.",
      logos: ["Yandex", "Lamoda", "VK"], initials: "ДМ",
    },
    {
      name: "Shokhrukh Yulchiev", role: "CCO · Co-founder",
      b: "Коммерция, продажи, партнёрства. Managing Partner в Silkbridge Ventures. Отвечает за B2B-канал и стратегические партнёрства.",
      logos: ["Silkbridge", "Коммерция", "B2B"], initials: "SY",
    },
  ];
  const partners = [
    {
      name: "Muhammad Makhmudov", role: "Founding Partner · Tech",
      b: "Архитектура, бэкенд, инфраструктура. Руководил инженерными командами в крупнейших tech-компаниях.",
      logos: ["SberBank", "Wildberries"], initials: "MM",
    },
    {
      name: "Amirjon Qodirov", role: "Founding Partner · Infra",
      b: "DevOps, облачная инфраструктура, отказоустойчивость. Строил инфру для сервисов с миллионами запросов.",
      logos: ["Tinkoff", "Ozon", "Yandex"], initials: "AQ",
    },
    {
      name: "Muhammad Habibulloev", role: "Founding Partner · Product",
      b: "Продуктовая стратегия, UX, работа с банками.",
      logos: ["OTP Bank", "Humo Bank"], initials: "MH",
    },
  ];

  const CofounderCard = (p, i) => (
    <div key={i} className="card" style={{
      padding: 32, borderRadius: 22,
      background: "linear-gradient(160deg, oklch(0.97 0.04 145), var(--card) 70%)",
      border: "1.5px solid var(--brand)",
      display: "flex", flexDirection: "column", gap: 16,
      position: "relative", overflow: "hidden",
    }}>
      <div aria-hidden style={{
        position: "absolute", right: -50, top: -50, width: 200, height: 200, borderRadius: "50%",
        background: "radial-gradient(circle, oklch(0.78 0.24 142 / 0.18), transparent 70%)",
      }}/>
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.015em" }}>{p.name}</div>
        <div style={{
          fontSize: 11, fontFamily: "var(--f-mono)",
          color: "var(--brand-2)", letterSpacing: "0.08em",
          textTransform: "uppercase", fontWeight: 700, marginTop: 6,
        }}>{p.role}</div>
      </div>
      <p style={{ position: "relative", fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6 }}>{p.b}</p>
      <div style={{ position: "relative", marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: 6 }}>
        {p.logos.map((l, j) => (
          <span key={j} style={{
            fontSize: 11, fontFamily: "var(--f-mono)", fontWeight: 600,
            color: "var(--ink-3)",
            padding: "3px 8px", borderRadius: 6,
            background: "var(--bg-sand)", border: "1px solid var(--line)",
          }}>{l}</span>
        ))}
      </div>
    </div>
  );

  const PartnerCard = (p, i) => (
    <div key={i} className="card" style={{
      padding: 26, borderRadius: 22,
      display: "flex", flexDirection: "column", gap: 14,
    }}>
      <div>
        <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.01em" }}>{p.name}</div>
        <div style={{
          fontSize: 10.5, fontFamily: "var(--f-mono)",
          color: "var(--ink-3)", letterSpacing: "0.08em",
          textTransform: "uppercase", fontWeight: 700, marginTop: 4,
        }}>{p.role}</div>
      </div>
      <p style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.55 }}>{p.b}</p>
      <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--line)", display: "flex", flexWrap: "wrap", gap: 6 }}>
        {p.logos.map((l, j) => (
          <span key={j} style={{
            fontSize: 11, fontFamily: "var(--f-mono)", fontWeight: 600,
            color: "var(--ink-3)",
            padding: "3px 8px", borderRadius: 6,
            background: "var(--bg-sand)", border: "1px solid var(--line)",
          }}>{l}</span>
        ))}
      </div>
    </div>
  );

  return (
    <section>
      <div className="container">
        <SecHead num="11" kicker="Команда" title={<>2 ко-фаундера. <span className="display-serif" style={{color:"var(--ink-2)"}}>3 фаундинг-партнёра.</span></>} lead="Двое отвечают за компанию: продукт и коммерцию. Трое — за технологию, инфраструктуру и продуктовую работу с банками. Все — из Yandex, Tinkoff, Sber, OTP."/>

        {/* Co-founders */}
        <div style={{ marginTop: 40 }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--brand-2)", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, marginBottom: 14 }}>Co-founders</div>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16,
          }} className="pt-co-grid">
            {cofounders.map(CofounderCard)}
          </div>
        </div>

        {/* Founding Partners */}
        <div style={{ marginTop: 32 }}>
          <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, marginBottom: 14 }}>Founding Partners</div>
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14,
          }} className="pt-fp-grid">
            {partners.map(PartnerCard)}
          </div>
        </div>

        {/* Screenix AI block */}
        <div className="card" style={{
          marginTop: 32, padding: 36, borderRadius: 24,
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, alignItems: "center",
        }} >
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 12px", borderRadius: 999,
              background: "var(--bg-sand)", color: "var(--ink-2)",
              fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase",
              border: "1px solid var(--line)",
            }}>Одна из наших компаний</div>
            <h3 style={{ marginTop: 16, fontSize: 32, letterSpacing: "-0.03em" }}>Screenix AI</h3>
            <p style={{ marginTop: 12, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.6 }}>
              Один из наших успешных продуктов. IT-компания с 70+ B2B-клиентами по СНГ: сервис рекрутинга,
              HR-технологии, автоматизация бизнес-процессов. Rizq — новый продукт от той же команды,
              с опытом и базой клиентов из Screenix.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              ["70+", "B2B-клиентов"],
              ["СНГ", "география"],
              ["1+ год", "на рынке"],
              ["✓", "один из наших"],
            ].map(([k, v], i) => (
              <div key={i} style={{
                padding: "18px 20px", borderRadius: 16,
                background: "var(--bg-sand)", border: "1px solid var(--line)",
              }}>
                <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, color: i === 3 ? "var(--brand-2)" : "var(--ink)" }}>{k}</div>
                <div style={{ marginTop: 8, fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--f-mono)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .pt-co-grid { grid-template-columns: 1fr !important; }
            .pt-fp-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 600px) {
            .pt-fp-grid { grid-template-columns: 1fr !important; }
            .card[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   PARTNER GTM — Clockster + Workly + own sales
   ============================================================ */
function S_PartnerGTM() {
  const channels = [
    {
      icon: <Icon.bolt/>,
      tag: "Интеграция",
      t: "Clockster",
      b: "HR-платформа №1 в Центральной Азии. Прямая интеграция: каждый клиент Clockster получает Rizq «из коробки». Готовая база компаний — без отдельных продаж.",
      stat: "Партнёр",
    },
    {
      icon: <Icon.bolt/>,
      tag: "Интеграция",
      t: "Workly",
      b: "Учёт рабочего времени и зарплат для среднего бизнеса в УЗ. Подключаем Rizq как нативный модуль выплат. Сотрудники видят кнопку «Получить заработанное» прямо в Workly.",
      stat: "Партнёр",
    },
    {
      icon: <Icon.users/>,
      tag: "Sales",
      t: "Прямые B2B-продажи",
      b: "Свой sales-отдел. Прямые контракты с HR-директорами и CEO. База Screenix (70+ клиентов) — стартовый трамплин. Outbound, контент, конференции.",
      stat: "Свой отдел",
    },
    {
      icon: <Icon.bank/>,
      tag: "Канал",
      t: "B2B через банк-партнёра",
      b: "Kapitalbank и Uzum предлагают Rizq своим зарплатным клиентам. Доверие банка → конверсия выше. CAC = 0. Дополнительный канал масштабирования.",
      stat: "CAC = 0",
    },
  ];
  return (
    <section>
      <div className="container">
        <SecHead num="13" kicker="Go-to-market" title={<>Три канала.<br/><span className="display-serif" style={{color:"var(--ink-2)"}}>Один продукт.</span></>} lead="Интеграции с Clockster и Workly закрывают рынок HR-платформ. Свой sales-отдел работает с компаниями напрямую. Банк-партнёр приводит зарплатных клиентов. Параллельно, без конкуренции каналов."/>

        <div style={{
          marginTop: 48,
          display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14,
        }} className="pgtm-grid">
          {channels.map((c, i) => (
            <div key={i} className="card" style={{
              padding: 28, borderRadius: 22,
              display: "flex", flexDirection: "column", gap: 16,
              minHeight: 220,
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: "var(--brand)", color: "var(--brand-ink)",
                  display: "grid", placeItems: "center",
                }}>{c.icon}</div>
                <span style={{
                  fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700,
                  padding: "5px 10px", borderRadius: 999,
                  background: "var(--bg-sand)", color: "var(--ink-2)",
                  border: "1px solid var(--line)",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                }}>{c.tag}</span>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.1em" }}>0{i+1}</span>
                  <h3 style={{ fontSize: 22, letterSpacing: "-0.02em", lineHeight: 1.15 }}>{c.t}</h3>
                </div>
                <p style={{ marginTop: 10, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.6 }}>{c.b}</p>
              </div>
              <div style={{
                marginTop: "auto",
                padding: "10px 14px", borderRadius: 10,
                background: "var(--bg-sand)", border: "1px dashed var(--line-2)",
                fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
                color: "var(--brand-2)", letterSpacing: "0.06em",
                alignSelf: "flex-start",
              }}>{c.stat}</div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 800px) { .pgtm-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   PARTNER YEARLY PROJECTION — Y2 / Y3 based on Exit data
   ============================================================ */
function S_PartnerYearly() {
  const years = [
    {
      tag: "Год 1", sub: "Запуск · Pre-seed",
      reg: "120K", pay: "48K",
      mrr: "$74.4K", arr: "$0.9M",
      bankMrr: "$74.4K", bankArr: "$0.9M",
      color: "card",
      note: "Помесячная разбивка выше. Доход банка-партнёра растёт от $3.1K на M1 до $74.4K на M12.",
    },
    {
      tag: "Год 2", sub: "После Seed · Series A горизонт",
      reg: "450K", pay: "180K",
      mrr: "$469K", arr: "$5.6M",
      bankMrr: "$234K", bankArr: "$2.8M",
      color: "dark",
      note: "Расширение на 4–5 регионов УЗ. Подключение крупных розничных сетей через банк-канал и Clockster/Workly.",
    },
    {
      tag: "Год 3", sub: "Зрелость · Exit / Series B горизонт",
      reg: "1M", pay: "400K",
      mrr: "$1.04M", arr: "$12.5M",
      bankMrr: "$520K", bankArr: "$6.2M",
      color: "brand",
      note: "1M зарегистрированных, 400K активно выводят ежемесячно. ARR $12.5M — целевой горизонт для exit при оценке 8× ARR.",
    },
  ];

  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <SecHead num="08·b" kicker="Прогноз · 3 года" title={<>Выручка на горизонте <span className="display-serif" style={{color:"var(--ink-2)"}}>3 лет</span>.</>} lead="Год 1 — операционный пилот по помесячной разбивке выше. Год 2 и Год 3 — траектория из Exit-сценария. Доход делится 50/50 с банком на всех горизонтах (до МФО-лицензии)."/>

        <div style={{
          marginTop: 48,
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14,
        }} className="py-grid">
          {years.map((y, i) => {
            const isBrand = y.color === "brand";
            const isDark = y.color === "dark";
            const titleColor = isBrand ? "var(--brand-ink)" : isDark ? "var(--inverse)" : "var(--ink)";
            const subColor = isBrand ? "oklch(0.18 0.05 155 / 0.7)" : isDark ? "var(--brand)" : "var(--brand-2)";
            const dimColor = isBrand ? "oklch(0.18 0.05 155 / 0.7)" : isDark ? "var(--inverse-2)" : "var(--ink-3)";
            const lineColor = isBrand ? "oklch(0.18 0.05 155 / 0.2)" : isDark ? "oklch(0.30 0.04 158)" : "var(--line-2)";
            return (
              <div key={i} style={{
                padding: 32, borderRadius: 24,
                background: isBrand ? "var(--brand)" : isDark ? "var(--bg-deep)" : "var(--card)",
                color: titleColor,
                border: !isBrand && !isDark ? "1px solid var(--line)" : "none",
                boxShadow: isBrand ? "var(--sh-glow)" : "var(--sh-card)",
                display: "flex", flexDirection: "column", gap: 16,
                position: "relative", overflow: "hidden",
              }}>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                  <span style={{
                    fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 800,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    color: subColor,
                  }}>{y.tag}</span>
                  <span style={{
                    fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: dimColor,
                  }}>0{i+1}</span>
                </div>

                <div style={{ fontSize: 13, fontWeight: 700, color: dimColor }}>{y.sub}</div>

                <div style={{
                  marginTop: 4,
                  display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10,
                  padding: "16px 0",
                  borderTop: `1px dashed ${lineColor}`,
                  borderBottom: `1px dashed ${lineColor}`,
                }}>
                  <div>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: dimColor, letterSpacing: "0.08em", textTransform: "uppercase" }}>MRR</div>
                    <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, color: titleColor }}>{y.mrr}</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: dimColor, letterSpacing: "0.08em", textTransform: "uppercase" }}>ARR</div>
                    <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, color: titleColor }}>{y.arr}</div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    ["Зарегистрированных", y.reg],
                    ["Платящих / мес", y.pay],
                    ["Доля банка · MRR", y.bankMrr],
                    ["Доля банка · ARR", y.bankArr],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <span style={{ fontSize: 12.5, color: dimColor }}>{k}</span>
                      <span style={{ fontFamily: "var(--f-mono)", fontSize: 13.5, fontWeight: 700, color: titleColor }}>{v}</span>
                    </div>
                  ))}
                </div>

                <p style={{ marginTop: "auto", fontSize: 12.5, color: dimColor, lineHeight: 1.55 }}>{y.note}</p>
              </div>
            );
          })}
        </div>

        {/* Multiplier strip */}
        <div style={{
          marginTop: 24, padding: "22px 28px", borderRadius: 18,
          background: "var(--card)", border: "1px solid var(--line)",
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 18, alignItems: "center",
        }} className="py-mult">
          <div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>Источник прогноза</div>
            <div style={{ marginTop: 6, fontSize: 15, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.01em" }}>Exit-сценарий · 8× ARR</div>
          </div>
          {[
            { k: "Год 1 → Год 2", v: "×6.2", b: "по ARR" },
            { k: "Год 2 → Год 3", v: "×2.2", b: "по ARR" },
            { k: "Год 1 → Год 3", v: "×14", b: "по ARR" },
          ].map((m, i) => (
            <div key={i} style={{
              padding: "12px 14px", borderRadius: 12,
              background: "var(--bg-sand)", border: "1px solid var(--line)",
            }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 700 }}>{m.k}</div>
              <div style={{ marginTop: 6, fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--brand-2)", lineHeight: 1 }}>{m.v}</div>
              <div style={{ marginTop: 4, fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--ink-3)" }}>{m.b}</div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 1000px) {
            .py-grid { grid-template-columns: 1fr !important; }
            .py-mult { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 560px) {
            .py-mult { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   TWO-PATH ROADMAP — после инвестиций
   ============================================================ */
function S_TwoPathRoadmap() {
  const paths = [
    {
      kind: "mfo",
      tag: "Путь A · Своё МФО",
      sub: "Полная независимость",
      headline: "Зарабатываем больше · своя экосистема",
      blurb: "С МФО-лицензией ЦБ Узбекистана Rizq получает собственный баланс и право выдавать средства от своего имени. Юнит-экономика — полностью у нас. Банк-партнёр превращается в одного из каналов, а не точку блокировки.",
      products: [
        { t: "EWA на своём балансе", b: "Вся комиссия $3.10 у Rizq — не половина. Маржа удваивается с первого дня." },
        { t: "Платёжный сервис", b: "Собственное приложение, P2P, QR, оплата услуг. Без согласований с банком — продуктовые решения принимаем сами." },
        { t: "Кобрендинговые карты", b: "Карта Rizq с особыми условиями: повышенный кешбэк на категории, своя программа лояльности, partnerstvo с любым эмитентом." },
        { t: "BNPL и рассрочка", b: "Beznal halal-рассрочка через payroll. Murabaha-структура. Полный продуктовый стек." },
        { t: "Исламские финансы", b: "Mudaraba-депозиты, инвестпродукты, накопительные программы. Полная экосистема исламского финтеха." },
      ],
      perks: [
        "Независимость от одного банка",
        "Можем работать с любым банком как канал",
        "Полная маржа на каждом продукте",
        "Своё лицо · свой бренд · своя экосистема",
      ],
      stat: "$3.10",
      statLabel: "вся комиссия — у Rizq",
    },
    {
      kind: "bank",
      tag: "Путь B · С банком",
      sub: "Совместная экосистема",
      headline: "То же самое — под зонтом банка",
      blurb: "Без МФО продукты строятся в партнёрстве с банком. Тот же продуктовый стек — но под брендом и условиями банка-партнёра. Банк предоставляет лицензию, баланс и инфраструктуру, Rizq — продукт, технологию и аудиторию.",
      products: [
        { t: "EWA на балансе банка", b: "Делим комиссию 50/50. Банк финансирует выводы, Rizq обеспечивает продукт и компании." },
        { t: "Платёжный сервис", b: "По типу Monix (Ipak Yuli) или Tez (Hamkor). Совместный бренд, мобильное приложение, P2P, QR — на инфраструктуре банка." },
        { t: "Кобрендинговые карты", b: "Карта Rizq × Банк. Условия и категории кешбэка — по согласованию. Interchange-доход делим." },
        { t: "BNPL и рассрочка", b: "Halal-рассрочка под лицензией банка. Условия и лимиты определяет банк-партнёр." },
        { t: "Депозиты и инвестпродукты", b: "Mudaraba-депозиты на счетах банка. Накопительные продукты — под брендом и тарифами банка." },
      ],
      perks: [
        "Не нужен капитал на МФО ($160K)",
        "Используем готовую банковскую инфраструктуру",
        "Совместный go-to-market, банк подключает зарплатных клиентов",
        "Скорость запуска выше — пилотируем сразу",
      ],
      stat: "50/50",
      statLabel: "комиссия с банком",
    },
  ];

  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <SecHead num="14·b" kicker="После инвестиций · Roadmap" title={<>Два пути продуктовой экспансии. <span className="display-serif" style={{color:"var(--ink-2)"}}>Оба — рабочие.</span></>} lead="После закрытия раунда EWA — только старт. Дальше — платёжный сервис, кобрендинговые карты, BNPL, исламские продукты. Структура зависит от того, идём ли мы со своим МФО или строим экосистему совместно с банком. Оба сценария ведут к полноценному цифровому банку через payroll."/>

        <div style={{
          marginTop: 48,
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18,
        }} className="tpr-grid">
          {paths.map((p, i) => {
            const isMfo = p.kind === "mfo";
            return (
              <div key={i} style={{
                padding: 36, borderRadius: 28,
                position: "relative", overflow: "hidden",
                background: isMfo
                  ? "linear-gradient(160deg, oklch(0.22 0.06 155), oklch(0.16 0.03 158) 70%)"
                  : "var(--card)",
                color: isMfo ? "var(--inverse)" : "var(--ink)",
                border: isMfo ? "2px solid var(--brand)" : "1px solid var(--line)",
                boxShadow: isMfo ? "var(--sh-glow)" : "var(--sh-card)",
                display: "flex", flexDirection: "column", gap: 22,
              }} className="tpr-card">
                {isMfo && (
                  <div aria-hidden style={{
                    position: "absolute", right: -80, top: -80, width: 320, height: 320, borderRadius: "50%",
                    background: "radial-gradient(circle, oklch(0.78 0.24 142 / 0.15), transparent 70%)",
                  }}/>
                )}

                {/* Header */}
                <div style={{ position: "relative", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
                  <div>
                    <span style={{
                      display: "inline-block",
                      fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700,
                      letterSpacing: "0.14em", textTransform: "uppercase",
                      padding: "5px 12px", borderRadius: 999,
                      background: isMfo ? "var(--brand)" : "var(--bg-deep)",
                      color: isMfo ? "var(--brand-ink)" : "var(--brand)",
                    }}>{p.tag}</span>
                    <div style={{
                      marginTop: 14,
                      fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
                      color: isMfo ? "var(--brand)" : "var(--ink-3)",
                      letterSpacing: "0.1em", textTransform: "uppercase",
                    }}>{p.sub}</div>
                    <h3 style={{
                      marginTop: 8,
                      fontSize: 26, letterSpacing: "-0.025em", lineHeight: 1.15,
                      color: isMfo ? "var(--inverse)" : "var(--ink)",
                      maxWidth: 340,
                    }}>{p.headline}</h3>
                  </div>
                  <div style={{
                    padding: "14px 18px", borderRadius: 14,
                    background: isMfo ? "oklch(0.22 0.05 158)" : "var(--bg-sand)",
                    border: isMfo ? "1px solid var(--brand)" : "1px solid var(--line)",
                    textAlign: "right", flex: "none",
                  }}>
                    <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1, color: isMfo ? "var(--brand)" : "var(--brand-2)" }}>{p.stat}</div>
                    <div style={{ marginTop: 4, fontFamily: "var(--f-mono)", fontSize: 10, color: isMfo ? "var(--inverse-2)" : "var(--ink-3)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{p.statLabel}</div>
                  </div>
                </div>

                <p style={{ position: "relative", fontSize: 14.5, color: isMfo ? "var(--inverse-2)" : "var(--ink-2)", lineHeight: 1.6 }}>{p.blurb}</p>

                {/* Products list */}
                <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{
                    fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    color: isMfo ? "var(--brand)" : "var(--ink-3)",
                  }}>Продуктовый стек</div>
                  {p.products.map((pr, j) => (
                    <div key={j} style={{
                      padding: "14px 16px", borderRadius: 12,
                      background: isMfo ? "oklch(0.18 0.03 158)" : "var(--bg-sand)",
                      border: isMfo ? "1px solid oklch(0.30 0.04 158)" : "1px solid var(--line)",
                      display: "grid", gridTemplateColumns: "32px 1fr", gap: 12, alignItems: "flex-start",
                    }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: 8,
                        background: isMfo ? "var(--brand)" : "var(--bg-deep)",
                        color: isMfo ? "var(--brand-ink)" : "var(--brand)",
                        display: "grid", placeItems: "center",
                        fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 800,
                        marginTop: 1,
                      }}>{String(j+1).padStart(2,"0")}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: isMfo ? "var(--inverse)" : "var(--ink)", letterSpacing: "-0.01em" }}>{pr.t}</div>
                        <div style={{ marginTop: 4, fontSize: 12.5, color: isMfo ? "var(--inverse-2)" : "var(--ink-2)", lineHeight: 1.55 }}>{pr.b}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Perks */}
                <div style={{
                  position: "relative", marginTop: "auto",
                  padding: "18px 20px", borderRadius: 14,
                  background: isMfo ? "oklch(0.14 0.02 158)" : "var(--bg-deep)",
                  color: isMfo ? "var(--inverse)" : "var(--inverse)",
                  display: "flex", flexDirection: "column", gap: 10,
                }}>
                  <div style={{
                    fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700,
                    letterSpacing: "0.14em", textTransform: "uppercase",
                    color: "var(--brand)",
                  }}>Преимущества пути</div>
                  {p.perks.map((perk, k) => (
                    <div key={k} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div style={{
                        width: 18, height: 18, borderRadius: "50%",
                        background: "var(--brand)", color: "var(--brand-ink)",
                        display: "grid", placeItems: "center",
                        flex: "none", marginTop: 1,
                      }}>
                        <Icon.check size={11}/>
                      </div>
                      <div style={{ fontSize: 13, color: "var(--inverse-2)", lineHeight: 1.5 }}>{perk}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom message — both are good */}
        <div style={{
          marginTop: 24, padding: "22px 28px", borderRadius: 18,
          background: "var(--card)", border: "1px dashed var(--line-2)",
          display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap",
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: "var(--brand)", color: "var(--brand-ink)",
            display: "grid", placeItems: "center", flex: "none",
          }}>
            <Icon.check size={20}/>
          </div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.01em" }}>Оба пути — рабочие.</div>
            <div style={{ marginTop: 4, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.55 }}>
              Путь A даёт независимость и полную маржу. Путь B даёт скорость и нулевой капзатрат на лицензию.
              Продуктовая дорожная карта одинаковая — отличается структура владения и распределение дохода.
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 1000px) {
            .tpr-grid { grid-template-columns: 1fr !important; }
          }
          @media (max-width: 520px) {
            .tpr-card { padding: 24px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   PARTNER FOOTER
   ============================================================ */
function PartnerFooter() {
  return (
    <footer style={{ background: "var(--bg-deep)", color: "var(--inverse)", padding: "48px 0 32px" }}>
      <div className="container" style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        gap: 24, flexWrap: "wrap",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <RizqLogo tone="light"/>
          <span style={{ fontSize: 13, color: "var(--inverse-2)" }}>Kapitalbank × Uzum · Партнёрское предложение · 2026</span>
        </div>
        <a href="index.html" style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          padding: "12px 18px", borderRadius: 999,
          background: "transparent", color: "var(--inverse)",
          border: "1px solid oklch(0.32 0.04 155)",
          fontSize: 14, fontWeight: 600,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>
          Назад на главную
        </a>
      </div>
    </footer>
  );
}

/* ============================================================
   PARTNER APP — order requested by user
   ============================================================ */
function PartnerApp() {
  return (
    <React.Fragment>
      <PartnerHeader/>
      <main>
        {/* 1. Hero (investor) */}
        <S01Hero/>
        {/* 2. Problem */}
        <S02Problem/>
        {/* 3. Solution */}
        <S03Solution/>
        {/* 4. Market */}
        <S09Market/>
        {/* 5. Why now */}
        <S_WhyNow/>
        {/* 6. Shariah compliance */}
        <S07Halal/>
        {/* 7. Business model */}
        <S_BizIntro/>
        {/* 8. Expected revenue */}
        <S08Revenue/>
        {/* 8b. Y2 / Y3 projection from exit data */}
        <S_PartnerYearly/>
        {/* 9. What the bank gets (from bank page) */}
        <S05Bank/>
        {/* 10. NDA case */}
        <S10Uyda/>
        {/* 11. Team (2 co-founders + 3 founding partners) */}
        <S_PartnerTeam/>
        {/* 12. GTM (Clockster, Workly + own sales) */}
        <S_PartnerGTM/>
        {/* 13. Investor ask */}
        <S_Ask/>
        {/* 13b. Two-path roadmap after investment */}
        <S_TwoPathRoadmap/>
        {/* 14. Exit */}
        <S_Exit/>
      </main>
      <PartnerFooter/>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<PartnerApp/>);
