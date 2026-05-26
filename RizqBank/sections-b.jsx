/* sections-b.jsx — How it works, Benefits, Bank, Halal */
/* global React, RizqLogo, RizqMark, Icon, Placeholder, PhoneMock, Btn, StepScreens */
const { useState: useStateB } = React;

/* ============================================================
   HOW IT WORKS
   ============================================================ */
function HowItWorks() {
  // 7 consolidated steps, each with a single interface mockup
  const steps = [
    { n: "01", screen: 0, t: "Компания подключается к Rizq", b: "Подписываете соглашение и получаете доступ к админ-кабинету. Запуск занимает 1–2 рабочих дня." },
    { n: "02", screen: 1, t: "Интеграция с payroll / 1С / HRM", b: "Готовые коннекторы к 1С, SAP, BAS, Bitrix24 и табелям. Можно через выгрузку CSV — если IT-команды нет." },
    { n: "03", screen: 3, t: "Считаем заработанную сумму", b: "Сверяем табель — приходы, уходы, отпуска, больничные — и в реальном времени считаем заработанное по ставке и графику." },
    { n: "04", screen: 4, t: "Сотрудник видит баланс", b: "В приложении видно, сколько дней отработано (например 17 из 30) и сколько это в деньгах — в реальном времени." },
    { n: "05", screen: 5, t: "Сотрудник запрашивает выплату, мы берём комиссию", b: "Один тап в приложении: сумма в пределах доступного. Сервисная плата ujra — фиксированные 2,5% от суммы, не процент и не зависит от срока.", payout: true },
    { n: "06", screen: 7, t: "Выплата через банк-партнёр", b: "Деньги переводятся на карту сотрудника через лицензированный банк. Обычно за 1–5 минут." },
    { n: "07", screen: 8, t: "Компания возмещает банку — автоматически через ERP", b: "В день зарплаты компания перечисляет банку ту сумму, которую сотрудники забрали через Rizq. Проводки появляются в 1С/SAP автоматически." },
  ];

  return (
    <section id="how" style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"/>Как работает</span>
          <h2>Семь шагов — каждый показан реальным интерфейсом.</h2>
          <p className="lead">
            Rizq встраивается в существующие процессы payroll. Не нужно менять HR-систему, банковский процессинг или способ выплаты зарплаты — мы работаем поверх.
          </p>
        </div>

        {/* Steps with interface mockups — all cards same size */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="how-grid">
          {steps.map((s) => {
            const Screen = StepScreens[s.screen];
            return (
              <div key={s.n} className="card" style={{
                padding: 22,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}>
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{
                    fontFamily: "var(--f-mono)",
                    fontSize: 12,
                    letterSpacing: "0.05em",
                    color: "var(--ink-3)",
                    paddingTop: 4,
                  }}>{s.n}</div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: 17, lineHeight: 1.3 }}>{s.t}</h3>
                    <p style={{ marginTop: 6, color: "var(--ink-2)", fontSize: 13.5, lineHeight: 1.5 }}>{s.b}</p>
                  </div>
                </div>
                <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
                  <Screen/>
                  {s.payout && (
                    <div style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 8,
                    }}>
                      <div style={{
                        padding: "10px 12px",
                        background: "var(--bg-sand)",
                        borderRadius: 10,
                        border: "1px dashed var(--line-2)",
                      }}>
                        <div style={{ fontSize: 10, color: "var(--ink-3)", fontFamily: "var(--f-mono)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700 }}>Комиссия 2,5%</div>
                        <div style={{ fontSize: 15, fontWeight: 800, marginTop: 3, color: "oklch(0.30 0.06 158)", letterSpacing: "-0.01em" }}>− 12 500 сум</div>
                      </div>
                      <div style={{
                        padding: "10px 12px",
                        background: "var(--bg-deep)",
                        color: "var(--inverse)",
                        borderRadius: 10,
                      }}>
                        <div style={{ fontSize: 10, color: "var(--inverse-2)", fontFamily: "var(--f-mono)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700 }}>К зачислению</div>
                        <div style={{ fontSize: 15, fontWeight: 800, marginTop: 3, color: "var(--brand)", letterSpacing: "-0.01em" }}>487 500 сум</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <style>{`
          @media (max-width: 1100px) {
            .how-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 700px) {
            .how-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function HRDashboard() {
  return (
    <div style={{
      borderRadius: 18,
      background: "oklch(0.15 0.025 158)",
      border: "1px solid oklch(0.28 0.04 158)",
      padding: 18,
      color: "var(--inverse)",
      fontFamily: "var(--f-sans)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ fontSize: 13, color: "var(--inverse-2)" }}>Март 2026 · ООО «Машина»</div>
        <div style={{ fontSize: 11, color: "var(--brand)", fontFamily: "var(--f-mono)" }}>● ОНЛАЙН</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
        {[
          ["Активных сотрудников", "1 248"],
          ["Выплачено в марте", "184 М"],
          ["К возмещению банку", "184 М"],
        ].map(([l, v]) => (
          <div key={l} style={{
            padding: 12,
            borderRadius: 12,
            background: "oklch(0.18 0.03 158)",
            border: "1px solid oklch(0.28 0.04 158)",
          }}>
            <div style={{ fontSize: 11, color: "var(--inverse-2)", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--f-mono)" }}>{l}</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4, letterSpacing: "-0.02em" }}>{v}</div>
          </div>
        ))}
      </div>
      {/* mini chart */}
      <div style={{ height: 80, display: "flex", alignItems: "flex-end", gap: 4 }}>
        {[34, 48, 42, 56, 62, 71, 65, 78, 84, 76, 90, 88].map((h, i) => (
          <div key={i} style={{
            flex: 1,
            height: `${h}%`,
            background: i === 11 ? "var(--brand)" : "oklch(0.28 0.04 158)",
            borderRadius: "4px 4px 0 0",
          }}/>
        ))}
      </div>
      <div style={{ marginTop: 10, fontSize: 11, color: "var(--inverse-2)", fontFamily: "var(--f-mono)" }}>
        Запросов на выплату по дням
      </div>
    </div>
  );
}

/* ============================================================
   BENEFITS — toggle employer / employee
   ============================================================ */
function Benefits() {
  const [mode, setMode] = useStateB("employer");
  const [hovered, setHovered] = useStateB(null);

  const employer = [
    { i: <Icon.users/>,    t: "Ниже текучка",                b: "На -28% меньше уходов в первые 3 месяца у компаний-партнёров.", stat: "−28%", statLabel: "уходов" },
    { i: <Icon.smile/>,    t: "Сильнее HR-бренд",            b: "Конкретный benefit, который заметен на собеседовании и в офере.", stat: "+42%", statLabel: "конверсия офера" },
    { i: <Icon.chart/>,    t: "Меньше зависимость от МФО",   b: "Сотрудники перестают залезать в долговую спираль за свой же доход.", stat: "−60%", statLabel: "МФО" },
    { i: <Icon.wallet/>,   t: "Подключение бесплатно",       b: "Нулевой порог входа. Компания не платит за лицензию — только возмещает банку выданные сотрудникам суммы.", stat: "0 сум", statLabel: "за лицензию" },
    { i: <Icon.shield/>,   t: "Нулевая нагрузка на HR",      b: "Никаких заявлений на аванс — всё автоматически.", stat: "−8 ч", statLabel: "в месяц" },
    { i: <Icon.building/>, t: "Подходит любой компании",     b: "От 50 человек. Заводы, ритейл, логистика, сервис.", stat: "от 50", statLabel: "сотрудников" },
  ];

  const employee = [
    { i: <Icon.wallet/>,   t: "Деньги в любой момент",       b: "В пределах уже заработанной суммы — 24/7, без согласований.", stat: "24/7", statLabel: "без выходных" },
    { i: <Icon.ban/>,      t: "Только 2,5% за вывод",        b: "Единственная плата — комиссия сервиса с вывода. Без процентов, без долга, без скрытых условий.", stat: "2,5%", statLabel: "ujra" },
    { i: <Icon.heart/>,    t: "Меньше стресса",              b: "Не нужно занимать у родственников или брать микрозайм.", stat: "−1×", statLabel: "уровень тревоги" },
    { i: <Icon.lock/>,     t: "Прозрачно и понятно",         b: "Видно сколько заработано, сколько доступно, сколько уже взято.", stat: "100%", statLabel: "видимости" },
    { i: <Icon.check/>,    t: "Halal",                       b: "Никаких процентов — продукт одобрен шариатским советом.", stat: "✓", statLabel: "Sharia board" },
    { i: <Icon.smile/>,    t: "Чувство контроля",            b: "Финансы под управлением — без зависимости от \"дня X\".", stat: "+90%", statLabel: "удовлетворённость" },
  ];

  const list = mode === "employer" ? employer : employee;

  return (
    <section id="why">
      <div className="container">
        <div className="sec-head" style={{ marginBottom: 32 }}>
          <span className="eyebrow"><span className="dot"/>Почему это выгодно</span>
          <h2>Польза для всех — и для бизнеса, и для людей.</h2>
        </div>

        {/* Toggle */}
        <div style={{
          display: "inline-flex",
          background: "var(--bg-sand)",
          padding: 6,
          borderRadius: 999,
          gap: 4,
          marginBottom: 36,
          border: "1px solid var(--line)",
          position: "relative",
        }}>
          {/* sliding pill */}
          <div aria-hidden style={{
            position: "absolute",
            top: 6, bottom: 6,
            left: mode === "employer" ? 6 : "50%",
            width: "calc(50% - 6px)",
            background: "var(--bg-deep)",
            borderRadius: 999,
            transition: "left .35s cubic-bezier(.4,.7,.2,1)",
            boxShadow: "0 4px 14px -4px oklch(0.20 0.04 158 / 0.4)",
          }}/>
          {[
            ["employer", "Для работодателя"],
            ["employee", "Для сотрудника"],
          ].map(([id, label]) => (
            <button key={id} onClick={() => setMode(id)} style={{
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 600,
              color: mode === id ? "var(--inverse)" : "var(--ink-2)",
              transition: "color .35s",
              position: "relative",
              zIndex: 1,
              background: "transparent",
            }}>{label}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }} className="ben-grid">
          {list.map((it, i) => {
            const hl = hovered === i;
            return (
              <div key={mode + i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="rizq-ben-card card rizq-stagger"
                style={{
                  padding: 26,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  minHeight: 220,
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                  transform: hl ? "translateY(-6px)" : "translateY(0)",
                  borderColor: hl ? "var(--brand)" : "var(--line)",
                  boxShadow: hl ? "var(--sh-glow)" : "var(--sh-soft)",
                  transition: "transform .35s cubic-bezier(.34,1.2,.64,1), border-color .35s, box-shadow .35s",
                  animation: `rizq-stagger-in .55s cubic-bezier(.34,1.2,.64,1) ${i * 60}ms both`,
                }}>
                {/* gradient overlay */}
                <div aria-hidden style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(135deg, oklch(0.78 0.24 142 / 0.10) 0%, transparent 60%)",
                  opacity: hl ? 1 : 0,
                  transition: "opacity .35s",
                  pointerEvents: "none",
                }}/>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 12,
                    background: "var(--brand)", color: "oklch(0.20 0.04 158)",
                    display: "grid", placeItems: "center",
                    transition: "transform .35s",
                    transform: hl ? "rotate(-8deg) scale(1.1)" : "rotate(0)",
                  }}>{it.i}</div>
                  {/* stat chip */}
                  <div style={{
                    textAlign: "right",
                    transform: hl ? "translateX(0)" : "translateX(2px)",
                    opacity: hl ? 1 : 0.85,
                    transition: "all .35s",
                  }}>
                    <div style={{
                      fontSize: 22,
                      fontWeight: 800,
                      letterSpacing: "-0.03em",
                      color: hl ? "var(--brand-2)" : "var(--ink-3)",
                      fontFamily: "var(--f-sans)",
                      lineHeight: 1,
                      transition: "color .35s",
                    }}>{it.stat}</div>
                    <div style={{
                      fontSize: 10, color: "var(--ink-3)",
                      fontFamily: "var(--f-mono)", textTransform: "uppercase",
                      letterSpacing: "0.04em", marginTop: 4,
                    }}>{it.statLabel}</div>
                  </div>
                </div>
                <h3 style={{ fontSize: 19, position: "relative" }}>{it.t}</h3>
                <p style={{ color: "var(--ink-2)", fontSize: 14.5, marginTop: -4, position: "relative" }}>{it.b}</p>

                {/* bottom accent line */}
                <div aria-hidden style={{
                  position: "absolute", left: 0, bottom: 0,
                  height: 3, width: hl ? "100%" : "0%",
                  background: "var(--brand)",
                  transition: "width .45s cubic-bezier(.4,.7,.2,1)",
                }}/>
              </div>
            );
          })}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .ben-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 600px) {
            .ben-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   BANK PARTNER — animated flow diagram
   ============================================================ */
function BankPartner() {
  const NODES = [
    { key: "company",  l: "Компания",      r: "передаёт табель",   icon: <Icon.building/> },
    { key: "rizq",     l: "Rizq",          r: "считает доступное", icon: <RizqMark size={22} color="currentColor"/>, isRizq: true },
    { key: "bank",     l: "Банк-партнёр",  r: "переводит на карту", icon: <Icon.bank/> },
    { key: "employee", l: "Сотрудник",     r: "получает деньги",   icon: <Icon.wallet/> },
  ];

  const [active, setActive] = useStateB(0);

  React.useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % NODES.length), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="bank" style={{ background: "var(--bg-deep)", color: "var(--inverse)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 56, alignItems: "center" }} className="bank-grid">
          <div>
            <div className="eyebrow eyebrow--dark"><span className="dot"/>Банк-партнёр</div>
            <h2 style={{ marginTop: 18, color: "var(--inverse)" }}>
              Деньги идут через <span style={{ color: "var(--brand)" }}>лицензированный банк</span>, не через работодателя.
            </h2>
            <p className="lead" style={{ color: "var(--inverse-2)", marginTop: 18 }}>
              Rizq — технологическая платформа. Все переводы — обычные банковские, через партнёра с лицензией ЦБ Узбекистана.
            </p>

            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                "Компании не нужно держать деньги на счёте Rizq",
                "Сотрудник получает обычный перевод на карту",
                "Работает поверх любого зарплатного проекта",
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ color: "var(--brand)", marginTop: 2 }}><Icon.check size={20}/></div>
                  <div style={{ color: "var(--inverse)", fontSize: 16 }}>{t}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — simple horizontal flow diagram */}
          <div className="bank-flow" style={{
            background: "oklch(0.16 0.025 158)",
            border: "1px solid oklch(0.30 0.04 158)",
            borderRadius: 28,
            padding: "40px 32px",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* faint glow bg */}
            <div aria-hidden style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              background: "radial-gradient(60% 80% at 50% 50%, oklch(0.78 0.24 142 / 0.08), transparent 70%)",
            }}/>

            {/* Nodes row */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 12,
              position: "relative",
              alignItems: "start",
            }}>
              {/* Animated connecting line behind nodes */}
              <div aria-hidden className="bank-flow-line" style={{
                position: "absolute",
                left: "12.5%",
                right: "12.5%",
                top: 28,
                height: 2,
                background: "oklch(0.28 0.04 158)",
                borderRadius: 2,
                zIndex: 0,
              }}/>
              <div aria-hidden style={{
                position: "absolute",
                left: "12.5%",
                top: 28,
                height: 2,
                width: `${(active / (NODES.length - 1)) * 75}%`,
                background: "linear-gradient(90deg, var(--brand), oklch(0.62 0.22 142))",
                borderRadius: 2,
                boxShadow: "0 0 12px oklch(0.78 0.24 142 / 0.6)",
                transition: "width .7s cubic-bezier(.4,.7,.2,1)",
                zIndex: 1,
              }}/>
              {/* moving coin */}
              <div aria-hidden style={{
                position: "absolute",
                left: `calc(12.5% + ${(active / (NODES.length - 1)) * 75}% - 7px)`,
                top: 22,
                width: 14, height: 14, borderRadius: "50%",
                background: "var(--brand)",
                boxShadow: "0 0 0 5px oklch(0.78 0.24 142 / 0.20), 0 0 22px oklch(0.78 0.24 142 / 0.9)",
                transition: "left .7s cubic-bezier(.4,.7,.2,1)",
                zIndex: 2,
              }}/>

              {NODES.map((n, i) => {
                const hl = i === active;
                return (
                  <div key={n.key} style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    position: "relative",
                    zIndex: 3,
                  }}>
                    <div style={{
                      width: 56, height: 56, borderRadius: "50%",
                      background: hl ? "var(--brand)" : "oklch(0.22 0.04 158)",
                      color: hl ? "oklch(0.18 0.03 158)" : "var(--inverse)",
                      display: "grid", placeItems: "center",
                      border: `2px solid ${hl ? "var(--brand)" : "oklch(0.30 0.04 158)"}`,
                      boxShadow: hl ? "0 0 0 6px oklch(0.78 0.24 142 / 0.18), 0 0 20px oklch(0.78 0.24 142 / 0.4)" : "none",
                      transition: "all .35s cubic-bezier(.4,.7,.2,1)",
                      transform: hl ? "scale(1.05)" : "scale(1)",
                    }}>{n.icon}</div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{
                        fontWeight: 700,
                        fontSize: 14,
                        color: hl ? "var(--brand)" : "var(--inverse)",
                        transition: "color .35s",
                      }}>{n.l}</div>
                      <div style={{
                        fontSize: 12,
                        color: "var(--inverse-2)",
                        marginTop: 3,
                        lineHeight: 1.3,
                      }}>{n.r}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Return note */}
            <div style={{
              marginTop: 36,
              padding: "16px 18px",
              borderRadius: 14,
              background: "oklch(0.22 0.04 158)",
              border: "1px dashed oklch(0.40 0.06 155)",
              display: "flex",
              gap: 14,
              alignItems: "center",
              position: "relative",
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "oklch(0.78 0.24 142 / 0.15)",
                color: "var(--brand)",
                display: "grid", placeItems: "center",
                flex: "none",
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7"/>
                  <path d="M3 4v5h5"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--brand)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>В день зарплаты</div>
                <div style={{ fontSize: 14, color: "var(--inverse)", marginTop: 3, lineHeight: 1.4 }}>
                  Компания возвращает банку ровно ту сумму, что забрали сотрудники.
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .bank-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          }
          @media (max-width: 540px) {
            .bank-flow { padding: 28px 18px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   HALAL
   ============================================================ */
function Halal() {
  return (
    <section id="halal" style={{ background: "var(--bg)", position: "relative", overflow: "hidden" }}>
      {/* big background mark */}
      <div aria-hidden style={{
        position: "absolute", left: "-10%", top: "10%",
        width: 800, height: 800,
        color: "oklch(0.94 0.04 145 / 0.5)",
        pointerEvents: "none",
      }}>
        <RizqMark size={800} color="currentColor"/>
      </div>

      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }} className="halal-grid">
          <div>
            <div className="eyebrow"><span className="dot"/>Halal · Sharia compliant</div>
            <h2 style={{ marginTop: 18 }}>
              Без процентов. Без долга. <br/>
              Без сомнений.
            </h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Rizq устроен так, чтобы соответствовать принципам исламских финансов. Это не «обёртка для кредита» — это принципиально другая модель: доступ к уже заработанному, а не заём. Единственная плата — <strong>ujra</strong>, прозрачная комиссия за услугу платформы, посчитанная заранее и понятная сотруднику до подтверждения.
            </p>

            <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { k: "Riba", v: "Нет процентов и наценки за срок — только фиксированная ujra за сервис" },
                { k: "Gharar", v: "Нет неопределённости — сумма ограничена заработанным, комиссия видна заранее" },
                { k: "Qard", v: "Не классифицируется как долг (qard) с обязательством сверх" },
                { k: "Shariah Board", v: "Структура и расчёт ujra одобрены внешним советом учёных" },
              ].map((r, i) => (
                <div key={i} style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr",
                  gap: 16,
                  padding: "14px 18px",
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                  borderRadius: 14,
                  alignItems: "center",
                }}>
                  <div style={{
                    fontFamily: "var(--f-mono)",
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--brand-2)",
                    fontWeight: 600,
                  }}>{r.k}</div>
                  <div style={{ fontSize: 15, color: "var(--ink)" }}>{r.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — halal certificate card — premium */}
          <div className="grain" style={{
            background: "linear-gradient(160deg, oklch(0.22 0.05 158) 0%, oklch(0.16 0.04 158) 60%, oklch(0.20 0.06 155) 100%)",
            color: "var(--inverse)",
            borderRadius: 32,
            padding: 44,
            position: "relative",
            overflow: "hidden",
            minHeight: 560,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 40px 80px -20px oklch(0.20 0.04 158 / 0.5), inset 0 1px 0 oklch(0.40 0.08 145 / 0.4)",
          }}>
            {/* glowing radial */}
            <div aria-hidden style={{
              position: "absolute", inset: 0,
              backgroundImage: `radial-gradient(circle at 30% 20%, oklch(0.50 0.20 142 / 0.30) 0%, transparent 50%), radial-gradient(circle at 80% 80%, oklch(0.42 0.18 200 / 0.22) 0%, transparent 50%)`,
            }}/>
            {/* corner ornaments */}
            {[
              { top: 18, left: 18 }, { top: 18, right: 18 },
              { bottom: 18, left: 18 }, { bottom: 18, right: 18 },
            ].map((p, i) => (
              <div key={i} aria-hidden style={{
                position: "absolute", ...p,
                width: 22, height: 22,
                borderTop: p.top !== undefined ? "1.5px solid oklch(0.78 0.24 142 / 0.5)" : "none",
                borderBottom: p.bottom !== undefined ? "1.5px solid oklch(0.78 0.24 142 / 0.5)" : "none",
                borderLeft: p.left !== undefined ? "1.5px solid oklch(0.78 0.24 142 / 0.5)" : "none",
                borderRight: p.right !== undefined ? "1.5px solid oklch(0.78 0.24 142 / 0.5)" : "none",
                borderRadius: 4,
              }}/>
            ))}

            <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--brand)", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600 }}>Certificate of Compliance</div>
                <div style={{ marginTop: 8, fontFamily: "var(--f-display)", fontStyle: "italic", fontWeight: 400, fontSize: 44, letterSpacing: "-0.02em", lineHeight: 1, background: "linear-gradient(180deg, oklch(0.95 0.05 90), oklch(0.80 0.15 80))", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Sharia<br/>Compliant</div>
              </div>
              <div style={{
                width: 72, height: 72, borderRadius: 20,
                background: "var(--brand)",
                color: "var(--brand-ink)",
                display: "grid", placeItems: "center",
                boxShadow: "0 12px 32px -8px oklch(0.55 0.20 142 / 0.6), inset 0 1px 0 oklch(0.92 0.10 145)",
              }}>
                <RizqMark size={38} color="currentColor"/>
              </div>
            </div>

            {/* Seal */}
            <div style={{ position: "relative", display: "flex", justifyContent: "center", margin: "20px 0" }}>
              <SealCircle/>
            </div>

            <div style={{ position: "relative" }}>
              <div style={{
                fontFamily: "var(--f-display)",
                fontStyle: "italic",
                fontSize: 20,
                lineHeight: 1.45,
                color: "var(--inverse)",
                maxWidth: "38ch",
              }}>
                «Earned Wage Access в формате Rizq не содержит riba и допустим как форма доступа к собственному, уже заработанному имуществу.»
              </div>
              <div style={{
                marginTop: 24,
                paddingTop: 20,
                borderTop: "1px dashed oklch(0.38 0.06 155)",
                display: "flex", gap: 24, alignItems: "center",
                flexWrap: "wrap",
              }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>Шариатский совет</div>
                  <div style={{ fontSize: 12, color: "var(--inverse-2)" }}>Ташкент · Душанбе · 2025</div>
                </div>
                <div style={{
                  marginLeft: "auto",
                  padding: "10px 16px",
                  borderRadius: 999,
                  background: "var(--brand)",
                  color: "var(--brand-ink)",
                  fontSize: 12,
                  fontWeight: 800,
                  fontFamily: "var(--f-mono)",
                  letterSpacing: "0.08em",
                  boxShadow: "var(--sh-glow)",
                }}>✓ APPROVED</div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .halal-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

Object.assign(window, { HowItWorks, Benefits, BankPartner, Halal });

/* ============================================================
   SealCircle — premium foiled stamp with rotating microcopy
   ============================================================ */
function SealCircle() {
  return (
    <div style={{
      position: "relative",
      width: 180, height: 180,
    }}>
      <svg viewBox="0 0 200 200" width="180" height="180" style={{
        animation: "sealspin 24s linear infinite",
      }}>
        <defs>
          <path id="seal-curve" d="M 100 100 m -78 0 a 78 78 0 1 1 156 0 a 78 78 0 1 1 -156 0"/>
        </defs>
        <text fill="oklch(0.78 0.24 142)" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" letterSpacing="4">
          <textPath xlinkHref="#seal-curve" startOffset="0">
            ★ RIZQ · SHARIA COMPLIANT · CERTIFIED 2025 · UZ + TJ ·
          </textPath>
        </text>
      </svg>
      {/* Inner stamp */}
      <div style={{
        position: "absolute", inset: 0,
        display: "grid", placeItems: "center",
      }}>
        <div style={{
          width: 110, height: 110,
          borderRadius: "50%",
          border: "1.5px solid oklch(0.78 0.24 142 / 0.5)",
          display: "grid", placeItems: "center",
          background: "radial-gradient(circle, oklch(0.20 0.06 155 / 0.6) 0%, transparent 70%)",
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "var(--f-display)", fontStyle: "italic", fontSize: 26, color: "var(--brand)", lineHeight: 1 }}>halāl</div>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 9, color: "var(--inverse-2)", marginTop: 4, letterSpacing: "0.18em" }}>NO RIBA</div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes sealspin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          svg[viewBox="0 0 200 200"] { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
