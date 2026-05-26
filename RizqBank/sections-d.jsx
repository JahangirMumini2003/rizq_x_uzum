/* sections-d.jsx — Audiences (Кому подойдёт) */
/* global React, Icon, Btn, RizqMark */
const { useState: useStateD, useEffect: useEffectD, useRef: useRefD } = React;

/* Industry-specific simple icons — stroke set in Rizq voice */
const IndIcon = {
  retail: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8l2-4h14l2 4"/>
      <path d="M3 8v12h18V8"/>
      <path d="M3 8c0 1.7 1.3 3 3 3s3-1.3 3-3M9 8c0 1.7 1.3 3 3 3s3-1.3 3-3M15 8c0 1.7 1.3 3 3 3s3-1.3 3-3"/>
      <path d="M9 20v-6h6v6"/>
    </svg>
  ),
  horeca: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 11h13v3a5 5 0 01-5 5h-3a5 5 0 01-5-5v-3z"/>
      <path d="M17 11h2a2 2 0 012 2v1a2 2 0 01-2 2h-2"/>
      <path d="M8 6c0-1 .5-1.5.5-2.5M11.5 6c0-1 .5-1.5.5-2.5M14.5 6c0-1 .5-1.5.5-2.5"/>
    </svg>
  ),
  factory: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21V11l5 3V11l5 3V8l8 6v7z"/>
      <path d="M7 17h1M11 17h1M15 17h1M19 17h1"/>
    </svg>
  ),
  truck: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="11" height="9" rx="1.5"/>
      <path d="M13 10h4l4 3v3h-8z"/>
      <circle cx="7" cy="18" r="2"/>
      <circle cx="17" cy="18" r="2"/>
    </svg>
  ),
  code: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 7l-5 5 5 5"/>
      <path d="M16 7l5 5-5 5"/>
      <path d="M14 5l-4 14"/>
    </svg>
  ),
  gig: () => (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="6" r="3"/>
      <path d="M7 10h10l-1 4h2l-1 7h-2l-1-5h-4l-1 5H7l-1-7h2l-1-4z"/>
      <path d="M16 6h2l1 3"/>
    </svg>
  ),
};

function Audiences() {
  const list = [
    {
      key: "retail",
      title: "Ритейл",
      sub: "Супермаркеты, fashion, бытовая техника, аптеки",
      icon: <IndIcon.retail/>,
      chips: ["Кассиры", "Продавцы-консультанты", "Мерчандайзеры", "Логисты склада"],
      headline: "Сезонные пики, текучка на старте, посменный график.",
      pain: "Соцпакет — главный аргумент при найме линейного персонала. Уходят туда, где платят чаще.",
      persona: {
        name: "Аббос К., 24",
        role: "Кассир-операционист · Asia Market",
        salary: "5 800 000 сум",
        usage: "≈ 320 000 сум каждые 2 недели",
      },
      kpi: [
        { v: "−24%", l: "текучка за 3 мес" },
        { v: "+38%", l: "конверсия офера" },
      ],
      examples: ["Asia Market", "Korzinka", "Idea Style", "Mediapark"],
      glow: "oklch(0.78 0.24 142 / 0.45)",
    },
    {
      key: "horeca",
      title: "HoReCa",
      sub: "Отели, рестораны, кафе, фастфуд-сети",
      icon: <IndIcon.horeca/>,
      chips: ["Официанты", "Бариста", "Повара", "Хостес", "Линейный персонал отелей"],
      headline: "Чаевые — каждый день, а зарплата — раз в месяц.",
      pain: "Сотрудники привыкли к ежедневному кэшу. Удержать в межсезонье — критично.",
      persona: {
        name: "Дилора М., 22",
        role: "Бариста · сеть кофеен",
        salary: "4 200 000 сум",
        usage: "≈ 150 000 сум каждые 5 дней",
      },
      kpi: [
        { v: "+42%", l: "удержание ≥3 мес" },
        { v: "−31%", l: "уходов в межсезон" },
      ],
      examples: ["Hyatt Regency", "Bibigon", "Caffeine", "Evos"],
      glow: "oklch(0.84 0.18 80 / 0.45)",
    },
    {
      key: "factory",
      title: "Производство",
      sub: "Заводы, фабрики, цеха, текстиль, агрокомплексы",
      icon: <IndIcon.factory/>,
      chips: ["Операторы линий", "Слесари", "Швеи", "Грузчики", "Сменные бригады"],
      headline: "Соседний цех платит раз в неделю — уходят сменами.",
      pain: "Линейные рабочие — самые чувствительные к графику выплат. Один аванс в месяц не закрывает быт.",
      persona: {
        name: "Бахром Т., 34",
        role: "Оператор линии · ООО «Машина»",
        salary: "6 500 000 сум",
        usage: "≈ 400 000 сум раз в неделю",
      },
      kpi: [
        { v: "−61%", l: "МФО среди рабочих" },
        { v: "−24%", l: "текучка цехов" },
      ],
      examples: ["UzAuto", "Indorama", "Artel", "Текстиль-Холдинг"],
      glow: "oklch(0.50 0.18 200 / 0.35)",
    },
    {
      key: "logistics",
      title: "Логистика и такси",
      sub: "Транспортные компании, курьеры, склады, таксопарки",
      icon: <IndIcon.truck/>,
      chips: ["Водители-экспедиторы", "Курьеры", "Кладовщики", "Диспетчеры", "Грузчики"],
      headline: "Деньги нужны до рейса — заправка, гостиница, дом.",
      pain: "Водитель берёт микрозайм перед рейсом — это его «оборотка». Rizq заменяет МФО.",
      persona: {
        name: "Рустам К., 31",
        role: "Водитель-экспедитор · Dushanbe Logistics",
        salary: "7 200 000 сум",
        usage: "≈ 500 000 сум перед рейсом",
      },
      kpi: [
        { v: "−39%", l: "пропусков смен" },
        { v: "4.9★", l: "оценка водителей" },
      ],
      examples: ["Yandex Go", "Express24", "MyTaxi", "Globaltrans"],
      glow: "oklch(0.70 0.16 60 / 0.40)",
    },
    {
      key: "it",
      title: "ИТ-компании",
      sub: "Студии разработки, продуктовые команды, аутсорс",
      icon: <IndIcon.code/>,
      chips: ["Разработчики", "QA", "Дизайнеры", "DevOps", "Аналитики", "Project-менеджеры"],
      headline: "Бенефиты в офере решают, к кому пойдёт мидл.",
      pain: "Гибкая выплата — современный benefit, который заметен в EVP и на собеседовании.",
      persona: {
        name: "Зухра А., 27",
        role: "Middle Frontend Developer",
        salary: "$1 800 / мес",
        usage: "≈ $300–500 раз в месяц",
      },
      kpi: [
        { v: "+38%", l: "конверсия офера" },
        { v: "+12 NPS", l: "сотрудников" },
      ],
      examples: ["Astrum", "iTechArt", "EPAM Tashkent", "Wolfpack"],
      glow: "oklch(0.65 0.20 280 / 0.40)",
    },
    {
      key: "gig",
      title: "Гиг-экономика",
      sub: "Платформы-агрегаторы, фриланс-биржи, доставка",
      icon: <IndIcon.gig/>,
      chips: ["Курьеры-партнёры", "Водители-партнёры", "Самозанятые", "Подрядчики"],
      headline: "Заказ выполнен — оплата нужна тогда же, а не через неделю.",
      pain: "Чем чаще выплата — тем больше активных часов на платформе. Это прямой driver GMV.",
      persona: {
        name: "Жасур М., 26",
        role: "Курьер платформы доставки",
        salary: "180 заказов / неделя",
        usage: "Ежедневно, после смены",
      },
      kpi: [
        { v: "×2.4", l: "часов на платформе" },
        { v: "+19%", l: "повторных заказов" },
      ],
      examples: ["Express24", "Yandex Eda", "Wolt", "Glovo"],
      glow: "oklch(0.75 0.20 18 / 0.40)",
    },
  ];

  const [active, setActive] = useStateD(0);
  const [paused, setPaused] = useStateD(false);
  const cycleMs = 5200;

  // auto-cycle, paused on hover/focus
  useEffectD(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % list.length), cycleMs);
    return () => clearInterval(id);
  }, [paused, list.length]);

  const it = list[active];

  return (
    <section id="audiences" style={{ background: "var(--bg-sand)", position: "relative", overflow: "hidden" }}>
      {/* very soft decorative blob */}
      <div aria-hidden style={{
        position: "absolute", right: "-180px", top: "8%",
        width: 460, height: 460, borderRadius: "50%",
        background: "radial-gradient(circle, oklch(0.78 0.24 142 / 0.18) 0%, transparent 70%)",
        filter: "blur(40px)",
        pointerEvents: "none",
      }}/>

      <div className="container" style={{ position: "relative" }}>
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"/>Кому подойдёт</span>
          <h2>Любому бизнесу, где платят зарплату — <span style={{ color: "var(--brand-2)" }}>и кто хочет платить умнее</span>.</h2>
          <p className="lead">
            Rizq особенно полезен там, где много линейного и сменного персонала, высокая текучка или ярко выраженная сезонность. Шесть сегментов ниже — наш основной фокус, но не единственный.
          </p>
        </div>

        {/* ======= Main interactive split ======= */}
        <div
          className="aud-split"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(280px, 380px) 1fr",
            gap: 18,
            alignItems: "stretch",
          }}>

          {/* ── LEFT: industry rail ── */}
          <div className="aud-rail" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {list.map((g, i) => {
              const hl = i === active;
              return (
                <button
                  key={g.key}
                  onClick={() => { setActive(i); setPaused(true); }}
                  onMouseEnter={() => setActive(i)}
                  className="aud-tab"
                  style={{
                    all: "unset",
                    cursor: "pointer",
                    display: "grid",
                    gridTemplateColumns: "44px 1fr auto",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 16px",
                    borderRadius: 16,
                    background: hl ? "var(--bg-deep)" : "var(--card)",
                    color: hl ? "var(--inverse)" : "var(--ink)",
                    border: hl ? "1px solid var(--bg-deep)" : "1px solid var(--line)",
                    transition: "all .35s cubic-bezier(.4,.7,.2,1)",
                    transform: hl ? "translateX(2px)" : "translateX(0)",
                    boxShadow: hl ? "var(--sh-card)" : "var(--sh-soft)",
                    position: "relative",
                    overflow: "hidden",
                  }}>
                  {/* progress bar on active */}
                  {hl && !paused && (
                    <div aria-hidden style={{
                      position: "absolute", left: 0, bottom: 0,
                      height: 2, width: "100%",
                      background: "var(--brand)",
                      transformOrigin: "left",
                      animation: `aud-fill ${cycleMs}ms linear`,
                    }}/>
                  )}

                  <div style={{
                    width: 40, height: 40, borderRadius: 11,
                    background: hl ? "var(--brand)" : "var(--bg-sand)",
                    color: hl ? "var(--brand-ink)" : "var(--ink)",
                    display: "grid", placeItems: "center",
                    transition: "all .35s",
                    transform: hl ? "rotate(-6deg) scale(1.08)" : "rotate(0) scale(1)",
                    flex: "none",
                  }}>{g.icon}</div>

                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.01em" }}>{g.title}</div>
                    <div style={{
                      fontSize: 12,
                      color: hl ? "var(--inverse-2)" : "var(--ink-3)",
                      marginTop: 2,
                      lineHeight: 1.35,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}>{g.sub}</div>
                  </div>

                  <div style={{
                    width: 22, height: 22, borderRadius: "50%",
                    border: `1.5px solid ${hl ? "var(--brand)" : "var(--line-2)"}`,
                    display: "grid", placeItems: "center",
                    color: hl ? "var(--brand)" : "var(--ink-3)",
                    background: hl ? "oklch(0.78 0.24 142 / 0.12)" : "transparent",
                    transition: "all .35s",
                    flex: "none",
                  }}>
                    <Icon.arrow size={11}/>
                  </div>
                </button>
              );
            })}

            {/* + others pill */}
            <div className="card" style={{
              marginTop: 6,
              padding: "16px 18px",
              borderRadius: 16,
              borderStyle: "dashed",
              background: "transparent",
              boxShadow: "none",
            }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)", fontWeight: 600 }}>
                И ещё
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                {["Колл-центры", "BPO", "Клининг", "Охрана", "Сервис", "Медицина", "Образование", "Стройка"].map((t) => (
                  <span key={t} style={{
                    fontSize: 12,
                    padding: "5px 10px",
                    borderRadius: 999,
                    background: "var(--card)",
                    border: "1px solid var(--line)",
                    color: "var(--ink-2)",
                    fontWeight: 500,
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: featured preview ── */}
          <div className="aud-preview grain" style={{
            position: "relative",
            background: "var(--bg-deep)",
            color: "var(--inverse)",
            borderRadius: 28,
            padding: 36,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            minHeight: 580,
            boxShadow: "0 30px 70px -24px oklch(0.20 0.04 158 / 0.45)",
          }}>
            {/* dynamic glow per industry */}
            <div aria-hidden key={`glow-${it.key}`} style={{
              position: "absolute",
              right: -120, top: -120,
              width: 420, height: 420, borderRadius: "50%",
              background: `radial-gradient(circle at 30% 30%, ${it.glow}, transparent 70%)`,
              transition: "background .6s",
              pointerEvents: "none",
            }}/>
            {/* secondary glow */}
            <div aria-hidden style={{
              position: "absolute",
              left: -80, bottom: -80,
              width: 320, height: 320, borderRadius: "50%",
              background: `radial-gradient(circle, ${it.glow.replace("0.45", "0.22").replace("0.40", "0.20").replace("0.35", "0.18")}, transparent 70%)`,
              filter: "blur(40px)",
              transition: "background .6s",
              pointerEvents: "none",
            }}/>

            {/* HEADER row */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              gap: 16, position: "relative", zIndex: 1,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 16,
                  background: "var(--brand)", color: "var(--brand-ink)",
                  display: "grid", placeItems: "center",
                  boxShadow: "0 12px 32px -8px oklch(0.55 0.20 142 / 0.55)",
                  animation: "aud-icon-in .55s cubic-bezier(.34,1.4,.64,1) both",
                }} key={`icon-${it.key}`}>
                  {it.icon}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--brand)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700 }}>
                    Сегмент · {String(active + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 2, letterSpacing: "-0.02em" }}>{it.title}</div>
                </div>
              </div>
              <div style={{
                fontSize: 12, color: "var(--inverse-2)",
                maxWidth: 240, textAlign: "right",
                lineHeight: 1.4,
              }}>{it.sub}</div>
            </div>

            {/* BODY */}
            <div key={`body-${it.key}`} className="aud-body" style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "1.05fr 1fr",
              gap: 24,
              position: "relative", zIndex: 1,
              animation: "aud-fade-up .55s cubic-bezier(.2,.7,.2,1) both",
              flex: 1,
            }}>
              {/* Left text column */}
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{
                  fontSize: "clamp(20px, 1.8vw, 24px)",
                  lineHeight: 1.25,
                  fontWeight: 700,
                  color: "var(--inverse)",
                  letterSpacing: "-0.02em",
                  maxWidth: "26ch",
                }}>{it.headline}</div>
                <div style={{
                  fontSize: 14.5,
                  color: "var(--inverse-2)",
                  lineHeight: 1.55,
                  maxWidth: "44ch",
                }}>{it.pain}</div>

                {/* roles chips */}
                <div>
                  <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 10 }}>
                    Кому особенно
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {it.chips.map((c, ci) => (
                      <span key={c} style={{
                        fontSize: 12.5, fontWeight: 600,
                        padding: "6px 12px",
                        borderRadius: 999,
                        background: "oklch(0.22 0.04 158)",
                        border: "1px solid oklch(0.32 0.05 155)",
                        color: "var(--inverse)",
                        display: "inline-flex", alignItems: "center", gap: 6,
                        animation: `aud-chip-in .5s cubic-bezier(.34,1.4,.64,1) ${ci * 60}ms both`,
                      }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand)" }}/>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* KPIs */}
                <div style={{ marginTop: "auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {it.kpi.map((k, ki) => (
                    <div key={ki} style={{
                      padding: "14px 16px",
                      borderRadius: 14,
                      background: "oklch(0.22 0.04 158 / 0.65)",
                      border: "1px solid oklch(0.32 0.05 155)",
                      backdropFilter: "blur(4px)",
                    }}>
                      <div style={{
                        fontSize: 24, fontWeight: 800,
                        letterSpacing: "-0.03em",
                        color: "var(--brand)",
                        lineHeight: 1,
                      }}>{k.v}</div>
                      <div style={{
                        fontSize: 11, color: "var(--inverse-2)",
                        marginTop: 6, fontFamily: "var(--f-mono)",
                        textTransform: "uppercase", letterSpacing: "0.06em",
                      }}>{k.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right scene column — persona card + activity feed */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {/* Persona card */}
                <div style={{
                  padding: 18,
                  borderRadius: 18,
                  background: "linear-gradient(160deg, oklch(0.96 0.012 85) 0%, oklch(0.92 0.02 80) 100%)",
                  color: "var(--ink)",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: "0 18px 40px -16px oklch(0.10 0.04 158 / 0.5)",
                }}>
                  {/* corner stamp */}
                  <div aria-hidden style={{
                    position: "absolute", top: 12, right: 12,
                    fontFamily: "var(--f-mono)", fontSize: 9,
                    padding: "3px 7px", borderRadius: 4,
                    background: "var(--brand)", color: "var(--brand-ink)",
                    fontWeight: 800, letterSpacing: "0.08em",
                  }}>ТИПИЧНЫЙ СОТРУДНИК</div>

                  <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 18 }}>
                    {/* avatar */}
                    <div style={{
                      width: 48, height: 48, borderRadius: "50%",
                      background: "var(--bg-deep)",
                      color: "var(--brand)",
                      display: "grid", placeItems: "center",
                      fontWeight: 800, fontSize: 18,
                      fontFamily: "var(--f-sans)",
                      flex: "none",
                      boxShadow: "0 0 0 3px var(--brand), 0 6px 14px -4px oklch(0.20 0.04 158 / 0.4)",
                    }}>{it.persona.name.charAt(0)}</div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: "-0.01em" }}>{it.persona.name}</div>
                      <div style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 2, lineHeight: 1.35 }}>{it.persona.role}</div>
                    </div>
                  </div>

                  <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr", gap: 8 }}>
                    <div style={{
                      display: "flex", justifyContent: "space-between", alignItems: "baseline",
                      padding: "10px 12px",
                      borderRadius: 10,
                      background: "var(--bg-sand)",
                    }}>
                      <span style={{ fontSize: 11, fontFamily: "var(--f-mono)", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink-3)" }}>Доход</span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.01em" }}>{it.persona.salary}</span>
                    </div>
                    <div style={{
                      display: "flex", justifyContent: "space-between", alignItems: "baseline",
                      padding: "10px 12px",
                      borderRadius: 10,
                      background: "oklch(0.78 0.24 142 / 0.18)",
                      border: "1px solid oklch(0.78 0.24 142 / 0.25)",
                    }}>
                      <span style={{ fontSize: 11, fontFamily: "var(--f-mono)", textTransform: "uppercase", letterSpacing: "0.06em", color: "oklch(0.30 0.10 155)" }}>Через Rizq</span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: "oklch(0.22 0.10 155)", letterSpacing: "-0.01em" }}>{it.persona.usage}</span>
                    </div>
                  </div>
                </div>

                {/* Activity feed */}
                <div style={{
                  padding: 14,
                  borderRadius: 14,
                  background: "oklch(0.22 0.04 158 / 0.55)",
                  border: "1px solid oklch(0.32 0.05 155)",
                  backdropFilter: "blur(4px)",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}>
                  <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                  }}>
                    <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--inverse-2)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>
                      Кто уже использует
                    </div>
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: 5,
                      fontFamily: "var(--f-mono)", fontSize: 10,
                      padding: "3px 8px", borderRadius: 999,
                      background: "oklch(0.78 0.24 142 / 0.18)",
                      color: "var(--brand)",
                      fontWeight: 700,
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--brand)", boxShadow: "0 0 0 3px oklch(0.78 0.24 142 / 0.18)", animation: "aud-pulse 1.4s ease-in-out infinite" }}/>
                      LIVE
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {it.examples.map((ex, ei) => (
                      <div key={ex} style={{
                        display: "flex", alignItems: "center", gap: 10,
                        padding: "8px 10px",
                        borderRadius: 10,
                        background: ei === 0 ? "oklch(0.26 0.05 158)" : "transparent",
                        border: ei === 0 ? "1px solid oklch(0.40 0.07 155)" : "1px solid transparent",
                        animation: `aud-row-in .5s cubic-bezier(.2,.7,.2,1) ${ei * 80 + 200}ms both`,
                      }}>
                        <div style={{
                          width: 22, height: 22, borderRadius: 6,
                          background: ei === 0 ? "var(--brand)" : "oklch(0.30 0.05 158)",
                          color: ei === 0 ? "var(--brand-ink)" : "var(--brand)",
                          display: "grid", placeItems: "center",
                          fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 800,
                          flex: "none",
                        }}>{ex.charAt(0)}</div>
                        <div style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 600, color: "var(--inverse)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ex}</div>
                        {ei === 0 && (
                          <span style={{
                            fontFamily: "var(--f-mono)", fontSize: 9,
                            padding: "3px 6px", borderRadius: 4,
                            background: "var(--brand)", color: "var(--brand-ink)",
                            fontWeight: 800, letterSpacing: "0.08em",
                          }}>КЕЙС</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div style={{
                    marginTop: "auto", paddingTop: 10,
                    borderTop: "1px dashed oklch(0.38 0.06 155)",
                    fontSize: 11, color: "var(--inverse-2)",
                    lineHeight: 1.4,
                  }}>
                    Названия — для иллюстрации сегмента. Полный список партнёров — в кейсах.
                  </div>
                </div>
              </div>
            </div>

            {/* Footer CTA strip inside preview */}
            <div style={{
              marginTop: 24,
              paddingTop: 20,
              borderTop: "1px solid oklch(0.30 0.05 158)",
              display: "flex",
              gap: 16,
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              position: "relative", zIndex: 1,
            }}>
              <div style={{ fontSize: 14, color: "var(--inverse-2)", maxWidth: "44ch" }}>
                Не нашли свою индустрию? Это нормально — Rizq встаёт поверх любой системы payroll.
              </div>
              <Btn kind="brand" href="#connect" withArrow>Обсудить под мою компанию</Btn>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes aud-fill {
            from { transform: scaleX(0); }
            to   { transform: scaleX(1); }
          }
          @keyframes aud-fade-up {
            from { opacity: 0; transform: translateY(12px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes aud-icon-in {
            0%   { opacity: 0; transform: scale(.6) rotate(-12deg); }
            100% { opacity: 1; transform: scale(1) rotate(0); }
          }
          @keyframes aud-chip-in {
            from { opacity: 0; transform: translateY(6px) scale(.95); }
            to   { opacity: 1; transform: translateY(0) scale(1); }
          }
          @keyframes aud-row-in {
            from { opacity: 0; transform: translateX(-8px); }
            to   { opacity: 1; transform: translateX(0); }
          }
          @keyframes aud-pulse {
            0%, 100% { box-shadow: 0 0 0 3px oklch(0.78 0.24 142 / 0.18); }
            50%      { box-shadow: 0 0 0 6px oklch(0.78 0.24 142 / 0.06); }
          }
          @media (max-width: 960px) {
            .aud-split { grid-template-columns: 1fr !important; gap: 14px !important; }
            .aud-body { grid-template-columns: 1fr !important; gap: 18px !important; }
            .aud-preview { padding: 28px 24px !important; min-height: 0 !important; }
          }
          @media (max-width: 540px) {
            .aud-preview { padding: 22px 18px !important; border-radius: 22px !important; }
            .aud-tab { padding: 12px 14px !important; }
          }
          @media (prefers-reduced-motion: reduce) {
            .aud-tab, .aud-preview * { animation: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

Object.assign(window, { Audiences });
