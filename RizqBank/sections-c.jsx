/* sections-c.jsx — Integrations, Cases, FAQ, Connect, Footer */
/* global React, RizqLogo, RizqMark, Icon, Placeholder, PhoneMock, Btn */
const { useState: useStateC } = React;

/* ============================================================
   INTEGRATIONS — animated active group + pulsing connector
   ============================================================ */
function Integrations() {
  const groups = [
    {
      key: "payroll",
      title: "Учёт и payroll",
      items: ["1С: ЗУП", "1С: УНФ", "BAS", "SAP HR", "Парус", "Контур"],
      icon: <Icon.building/>,
    },
    {
      key: "hr",
      title: "HR-системы",
      items: ["Bitrix24", "Huntflow", "Pyrus", "Talantix", "Хоум HRM", "Personik"],
      icon: <Icon.users/>,
    },
    {
      key: "time",
      title: "Учёт времени",
      items: ["Биометрия / СКУД", "Tabel.uz", "1С: УРМ", "Smart-Tabel", "Excel / CSV", "REST API"],
      icon: <Icon.clock/>,
    },
  ];

  const [active, setActive] = useStateC(0);
  const [paused, setPaused] = useStateC(false);

  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % groups.length), 3000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="integrations">
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"/>Интеграции</span>
          <h2>Подключаемся к тому, что у вас уже стоит.</h2>
          <p className="lead">
            Готовые коннекторы к 1С, SAP и популярным системам учёта рабочего времени. Если у вас нет системы прихода-ухода — поставим свою (Hikvision и аналоги). Если нет учётной системы — пришлите CSV или подключим через REST API.
          </p>
        </div>

        {/* hub diagram */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{
            position: "relative",
            padding: "32px 24px",
            background: "var(--card)",
            border: "1px solid var(--line)",
            borderRadius: 28,
            marginBottom: 20,
            overflow: "hidden",
            boxShadow: "var(--sh-soft)",
          }}>
          {/* subtle bg grid */}
          <div aria-hidden style={{
            position: "absolute", inset: 0,
            backgroundImage:
              "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.4,
            maskImage: "radial-gradient(70% 70% at 50% 50%, #000, transparent 90%)",
            WebkitMaskImage: "radial-gradient(70% 70% at 50% 50%, #000, transparent 90%)",
            pointerEvents: "none",
          }}/>

          <div style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: 24,
            minHeight: 360,
          }} className="int-hub">
            {/* Left — group chips */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {groups.map((g, i) => {
                const hl = i === active;
                return (
                  <button key={g.key}
                    onClick={() => { setActive(i); setPaused(true); }}
                    style={{
                      all: "unset",
                      cursor: "pointer",
                      display: "grid",
                      gridTemplateColumns: "40px 1fr auto",
                      gap: 12, alignItems: "center",
                      padding: "12px 14px",
                      borderRadius: 14,
                      background: hl ? "var(--bg-deep)" : "var(--bg-sand)",
                      color: hl ? "var(--inverse)" : "var(--ink)",
                      border: hl ? "1px solid var(--bg-deep)" : "1px solid var(--line)",
                      transition: "all .35s cubic-bezier(.4,.7,.2,1)",
                      transform: hl ? "translateX(2px)" : "translateX(0)",
                    }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 9,
                      background: hl ? "var(--brand)" : "var(--card)",
                      color: hl ? "var(--brand-ink)" : "var(--ink-2)",
                      display: "grid", placeItems: "center",
                      transition: "all .35s",
                    }}>{g.icon}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{g.title}</div>
                      <div style={{ fontSize: 12, color: hl ? "var(--inverse-2)" : "var(--ink-3)", fontFamily: "var(--f-mono)" }}>{g.items.length} систем</div>
                    </div>
                    <div style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: hl ? "var(--brand)" : "var(--line-2)",
                      boxShadow: hl ? "0 0 0 4px oklch(0.78 0.24 142 / 0.2)" : "none",
                      transition: "all .35s",
                    }}/>
                  </button>
                );
              })}
            </div>

            {/* Center — Rizq hub with pulse */}
            <div style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
              position: "relative", padding: "0 16px",
            }} className="int-hub-center">
              {/* connector rings */}
              <div aria-hidden style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none" }}>
                {[0, 1, 2].map((r) => (
                  <span key={r} style={{
                    position: "absolute",
                    width: 130 + r * 40, height: 130 + r * 40,
                    borderRadius: "50%",
                    border: "1px solid oklch(0.78 0.24 142 / 0.18)",
                    animation: `rizq-int-ripple 3.4s ease-out ${r * 1.1}s infinite`,
                  }}/>
                ))}
              </div>
              <div style={{
                width: 84, height: 84, borderRadius: "50%",
                background: "var(--bg-deep)",
                display: "grid", placeItems: "center",
                color: "var(--brand)",
                boxShadow: "0 0 0 8px oklch(0.78 0.24 142 / 0.10), 0 24px 60px -16px oklch(0.20 0.04 158 / 0.4)",
                position: "relative",
                zIndex: 1,
              }}>
                <RizqMark size={40} color="currentColor"/>
              </div>
              <div style={{
                fontFamily: "var(--f-mono)", fontSize: 11,
                padding: "3px 10px", borderRadius: 999,
                background: "var(--bg-deep)", color: "var(--brand)",
                letterSpacing: "0.06em", fontWeight: 700,
                position: "relative", zIndex: 1,
              }}>RIZQ HUB</div>
              {/* moving particles indicating data flow */}
              <div aria-hidden style={{
                position: "absolute", left: 0, right: 0, top: "50%", transform: "translateY(-50%)",
                height: 2, pointerEvents: "none",
              }}>
                <span className="int-particle left" />
                <span className="int-particle right" />
              </div>
            </div>

            {/* Right — current group items as a slot machine */}
            <div style={{
              position: "relative",
              minHeight: 280,
            }}>
              {groups.map((g, gi) => (
                <div key={g.key} style={{
                  position: gi === 0 ? "relative" : "absolute",
                  top: 0, left: 0, right: 0,
                  opacity: gi === active ? 1 : 0,
                  transform: gi === active ? "translateY(0)" : "translateY(8px)",
                  pointerEvents: gi === active ? "auto" : "none",
                  transition: "opacity .45s, transform .45s",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 8,
                }}>
                  {g.items.map((n, i) => (
                    <div key={n} style={{
                      padding: "10px 12px",
                      background: "var(--bg-sand)",
                      border: "1px solid var(--line)",
                      borderRadius: 10,
                      fontSize: 13.5,
                      fontWeight: 600,
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      animation: gi === active ? `rizq-stagger-in .45s cubic-bezier(.34,1.2,.64,1) ${i * 60}ms both` : "none",
                    }}>
                      <span>{n}</span>
                      <span style={{ color: "var(--brand-2)", display: "inline-flex" }}><Icon.check size={15}/></span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* "Bring your own" highlight strip */}
        <div style={{
          marginTop: 20,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
        }} className="int-byo">
          <div className="rizq-byo-card" style={{
            padding: 28,
            borderRadius: 20,
            background: "var(--bg-deep)",
            color: "var(--inverse)",
            display: "flex",
            gap: 18,
            alignItems: "flex-start",
            position: "relative",
            overflow: "hidden",
            transition: "transform .35s",
          }}>
            <div aria-hidden style={{
              position: "absolute", right: -80, bottom: -80,
              width: 240, height: 240, borderRadius: "50%",
              background: "radial-gradient(circle at 30% 30%, oklch(0.78 0.24 142 / 0.35), transparent 70%)",
            }}/>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: "var(--brand)", color: "var(--brand-ink)",
              display: "grid", placeItems: "center", flex: "none",
              position: "relative",
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2"/>
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 5V3M12 21v-2"/>
              </svg>
            </div>
            <div style={{ position: "relative" }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--brand)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Если нет системы учёта</div>
              <div style={{ fontWeight: 700, fontSize: 19, marginTop: 6, lineHeight: 1.3, color: "var(--inverse)" }}>Поставим свою систему прихода-ухода</div>
              <div style={{ color: "var(--inverse-2)", fontSize: 14, marginTop: 8, lineHeight: 1.5 }}>
                Hikvision и аналоги — биометрия, СКУД, мобильный чек-ин. Развернём и настроим под ваши смены и графики.
              </div>
            </div>
          </div>

          <div className="rizq-byo-card" style={{
            padding: 28,
            borderRadius: 20,
            background: "var(--bg-sand)",
            display: "flex",
            gap: 18,
            alignItems: "flex-start",
            transition: "transform .35s",
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: "var(--bg-deep)", color: "var(--brand)",
              display: "grid", placeItems: "center", flex: "none",
            }}><Icon.link/></div>
            <div>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Интегрируемся со всем</div>
              <div style={{ fontWeight: 700, fontSize: 19, marginTop: 6, lineHeight: 1.3 }}>1С / SAP / BAS / любой ERP</div>
              <div style={{ color: "var(--ink-2)", fontSize: 14, marginTop: 8, lineHeight: 1.5 }}>
                Проводки и реестры выплат подгружаются автоматически. Нет системы из списка — подключим через CSV-выгрузку за 1 день или напишем кастомный коннектор.
              </div>
            </div>
          </div>
        </div>

        <div style={{
          marginTop: 20,
          padding: "20px 28px",
          background: "var(--card)",
          border: "1px solid var(--line)",
          borderRadius: 20,
          display: "flex",
          gap: 20,
          alignItems: "center",
          justifyContent: "space-between",
        }} className="int-cta">
          <div style={{ fontSize: 15, color: "var(--ink-2)", maxWidth: "60ch" }}>
            Запуск занимает 1–2 рабочих дня. IT-команда со стороны компании не обязательна.
          </div>
          <Btn kind="primary" href="#connect" withArrow>Обсудить интеграцию</Btn>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .int-hub { grid-template-columns: 1fr !important; gap: 32px !important; }
            .int-byo { grid-template-columns: 1fr !important; }
            .int-cta { flex-direction: column !important; align-items: flex-start !important; }
          }
          @keyframes rizq-int-ripple {
            0%   { transform: scale(0.85); opacity: 0.7; }
            70%  { opacity: 0.15; }
            100% { transform: scale(1.6); opacity: 0; }
          }
          .int-particle {
            position: absolute;
            top: 50%; transform: translateY(-50%);
            width: 8px; height: 8px; border-radius: 50%;
            background: var(--brand);
            box-shadow: 0 0 12px oklch(0.78 0.24 142 / 0.9);
          }
          .int-particle.left  { animation: rizq-int-particle-l 2.4s ease-in-out infinite; }
          .int-particle.right { animation: rizq-int-particle-r 2.4s ease-in-out 1.2s infinite; }
          @keyframes rizq-int-particle-l {
            0%   { left: 0;   opacity: 0; }
            15%  { opacity: 1; }
            85%  { opacity: 1; }
            100% { left: calc(50% - 4px); opacity: 0; }
          }
          @keyframes rizq-int-particle-r {
            0%   { left: calc(50% - 4px); opacity: 0; }
            15%  { opacity: 1; }
            85%  { opacity: 1; }
            100% { left: calc(100% - 8px); opacity: 0; }
          }
          .rizq-byo-card:hover { transform: translateY(-4px); }
          @media (prefers-reduced-motion: reduce) {
            .int-particle { animation: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   CASES
   ============================================================ */
function Cases() {
  const cases = [
    {
      tag: "Производство",
      company: "ООО «Машина»",
      people: "1 200+ сотрудников",
      quote: "За первые 3 месяца текучка в цехах упала на 24%. Линейный персонал перестал уходить на стройки за \"быстрыми деньгами\".",
      author: "Феруза А., HR-директор",
      stats: [["−24%", "текучка за 3 мес"], ["41%", "сотрудников пользуются ежемесячно"]],
    },
    {
      tag: "Ритейл",
      company: "Sеть «Asia Market»",
      people: "3 400 сотрудников",
      quote: "Rizq стал ключевым аргументом на найме кассиров. На собеседовании первая фраза — \"а у вас есть та штука с зарплатой?\"",
      author: "Аброр Н., COO",
      stats: [["+38%", "конверсия в найме"], ["2 дня", "на подключение"]],
    },
    {
      tag: "Логистика",
      company: "DUSHANBE LOGISTICS",
      people: "780 водителей",
      quote: "Водители больше не берут микрозаймы под рейс. Это снизило конфликты по выплатам и количество \"исчезновений\" перед рейсом.",
      author: "Рустам К., операционный директор",
      stats: [["−61%", "случаи МФО среди водителей"], ["4.9★", "оценка в приложении"]],
    },
  ];

  return (
    <section id="cases" style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"/>Кейсы</span>
          <h2>Компании, которые уже считают, сколько сэкономили.</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="cases-grid">
          {cases.map((c, i) => (
            <article key={i} className="card" style={{
              padding: 28,
              display: "flex",
              flexDirection: "column",
              gap: 18,
              minHeight: 480,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{
                  fontFamily: "var(--f-mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em",
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "var(--bg-sand)",
                  color: "var(--ink-2)",
                }}>{c.tag}</span>
                <RizqMark size={18} color="var(--brand-2)"/>
              </div>

              <Placeholder label={`logo · ${c.company}`} h={120}/>

              <div>
                <div style={{ fontWeight: 700, fontSize: 18 }}>{c.company}</div>
                <div style={{ fontSize: 13, color: "var(--ink-3)" }}>{c.people}</div>
              </div>

              <blockquote style={{
                margin: 0,
                fontSize: 15.5,
                lineHeight: 1.5,
                color: "var(--ink)",
                fontWeight: 500,
              }}>
                «{c.quote}»
              </blockquote>

              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ fontSize: 13, color: "var(--ink-2)", fontWeight: 600 }}>{c.author}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
                  {c.stats.map(([n, l]) => (
                    <div key={l}>
                      <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--brand-2)" }}>{n}</div>
                      <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2, lineHeight: 1.3 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .cases-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   FAQ
   ============================================================ */
function FAQ() {
  const [open, setOpen] = useStateC(0);

  const items = [
    { q: "Это кредит или займ?", a: "Нет. Rizq не выдаёт деньги в долг. Сотрудник может забрать только то, что он уже заработал в текущем месяце — и не более. Нет процентов, нет долговых обязательств, нет скоринга." },
    { q: "Сколько это стоит для компании?", a: "Подключение и пользование сервисом для компании бесплатно — нулевой порог входа. Вы только возмещаете банку-партнёру те суммы, которые сотрудники забрали через Rizq. Никаких лицензионных платежей, абонентских плат или скрытых комиссий." },
    { q: "Кто платит за пользование сервисом?", a: "Сервис зарабатывает на комиссии 2,5% с каждого вывода — её платит сотрудник в момент, когда забирает часть заработанной зарплаты. Это единственная плата. Никаких других удержаний нет, и сумма комиссии видна до подтверждения операции." },
    { q: "Какие требования к компании для подключения?", a: "От 50 сотрудников, наличие любой системы учёта рабочего времени или зарплат (хотя бы Excel-таблица), готовность подписать договор о сотрудничестве. Подключение занимает 1–2 рабочих дня." },
    { q: "Это точно halal?", a: "Да. Структура продукта Rizq одобрена внешним шариатским советом. Так как сотрудник получает доступ к уже заработанному имуществу, а не берёт займ, отсутствует riba (процент) и операция не классифицируется как qard hasan с долговыми последствиями." },
    { q: "Что если сотрудник возьмёт деньги и уволится до зарплаты?", a: "В договоре с компанией предусмотрены механизмы удержания: либо из последней зарплаты при увольнении, либо через стандартные процедуры взаиморасчёта. Риски минимальны: сотрудник может взять только то, что уже отработал." },
    { q: "Сколько это стоит для бизнеса?", a: "Для бизнеса — бесплатно. Компания только возмещает банку то, что сотрудник забрал. Сервис монетизируется на стороне сотрудника через комиссию 2,5%, поэтому компании не нужно бюджетировать новую расходную статью." },
    { q: "Кто хранит деньги — Rizq или банк?", a: "Деньги хранит и переводит банк-партнёр. Rizq — это технологическая платформа, не финансовая организация. Все выплаты идут через лицензированную банковскую инфраструктуру." },
    { q: "Какие данные сотрудников вы видите?", a: "Только то, что необходимо для расчёта заработанной суммы: табель/часы и ставку. Мы не имеем доступа к личным финансам, переписке, гео-данным. Соблюдаем закон Узбекистана «О персональных данных»." },
  ];

  return (
    <section id="faq">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "0.7fr 1.3fr", gap: 56, alignItems: "start" }} className="faq-grid">
          <div className="sec-head" style={{ marginBottom: 0, position: "sticky", top: 100 }}>
            <span className="eyebrow"><span className="dot"/>FAQ</span>
            <h2>Частые вопросы.</h2>
            <p className="lead">Если коротко: Rizq это не кредит. Если подробно — выбирайте вопрос справа.</p>
            <div style={{ marginTop: 24 }}>
              <Btn kind="ghost" href="#connect" withArrow>Задать свой вопрос</Btn>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid var(--line)" }}>
            {items.map((it, i) => (
              <div key={i} style={{ borderBottom: "1px solid var(--line)" }}>
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "22px 4px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 24,
                    fontSize: 18,
                    fontWeight: 600,
                    color: "var(--ink)",
                  }}>
                  <span>{it.q}</span>
                  <span style={{
                    color: "var(--ink-3)",
                    transform: open === i ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform .2s",
                    flex: "none",
                  }}><Icon.chevron/></span>
                </button>
                {open === i && (
                  <div style={{
                    paddingBottom: 22,
                    paddingRight: 56,
                    color: "var(--ink-2)",
                    fontSize: 16,
                    lineHeight: 1.6,
                    maxWidth: "70ch",
                  }}>{it.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .faq-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   CONNECT — CTA / form
   ============================================================ */
function Connect() {
  const steps = [
    ["01", "20-минутное демо для HR и финансового директора"],
    ["02", "Расчёт ROI на ваших цифрах текучки и найма"],
    ["03", "Пилот на одно подразделение — без обязательств"],
  ];
  const [activeStep, setActiveStep] = useStateC(0);

  React.useEffect(() => {
    const id = setInterval(() => setActiveStep((a) => (a + 1) % steps.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="connect" style={{ background: "var(--bg-deep)", color: "var(--inverse)", position: "relative", overflow: "hidden" }}>
      {/* big mark — slowly rotating */}
      <div aria-hidden className="connect-mark" style={{
        position: "absolute",
        right: "-15%", top: "-20%",
        width: 900, height: 900,
        color: "oklch(0.26 0.05 155)",
        opacity: 0.5,
        pointerEvents: "none",
      }}>
        <RizqMark size={900} color="currentColor"/>
      </div>

      {/* floating orbs */}
      <div aria-hidden className="connect-orb connect-orb-1"/>
      <div aria-hidden className="connect-orb connect-orb-2"/>

      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 56, alignItems: "start" }} className="connect-grid">
          <div>
            <span className="eyebrow eyebrow--dark"><span className="dot"/>Подключение</span>
            <h2 style={{ marginTop: 18, color: "var(--inverse)" }}>
              Подключите компанию <br/>
              <span style={{ color: "var(--brand)" }}>за два рабочих дня.</span>
            </h2>
            <p className="lead" style={{ color: "var(--inverse-2)", marginTop: 18 }}>
              Заполните короткую форму — менеджер свяжется в течение 1 рабочего часа, проведёт демо и предложит план запуска.
            </p>

            <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 8, position: "relative" }}>
              {/* vertical rail */}
              <div aria-hidden style={{
                position: "absolute",
                left: 12, top: 18, bottom: 18,
                width: 2,
                background: "oklch(0.26 0.05 155)",
                borderRadius: 2,
              }}/>
              <div aria-hidden style={{
                position: "absolute",
                left: 12, top: 18,
                width: 2,
                height: `calc((100% - 36px) * ${activeStep / (steps.length - 1)})`,
                background: "linear-gradient(180deg, var(--brand), oklch(0.62 0.22 142))",
                borderRadius: 2,
                boxShadow: "0 0 10px oklch(0.78 0.24 142 / 0.6)",
                transition: "height .6s cubic-bezier(.4,.7,.2,1)",
              }}/>

              {steps.map(([n, t], i) => {
                const hl = activeStep === i;
                return (
                  <div key={n}
                    onMouseEnter={() => setActiveStep(i)}
                    className="connect-step rizq-stagger"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      gap: 20,
                      padding: "10px 12px 10px 0",
                      alignItems: "center",
                      position: "relative",
                      cursor: "default",
                      animation: `rizq-stagger-in .6s cubic-bezier(.34,1.2,.64,1) ${i * 130}ms both`,
                    }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: "50%",
                      background: hl ? "var(--brand)" : "oklch(0.22 0.04 158)",
                      color: hl ? "var(--brand-ink)" : "var(--brand)",
                      border: `1.5px solid ${hl ? "var(--brand)" : "oklch(0.30 0.04 158)"}`,
                      fontFamily: "var(--f-mono)",
                      fontSize: 11,
                      fontWeight: 700,
                      display: "grid", placeItems: "center",
                      flex: "none",
                      transition: "all .35s cubic-bezier(.4,.7,.2,1)",
                      transform: hl ? "scale(1.15)" : "scale(1)",
                      boxShadow: hl ? "0 0 0 6px oklch(0.78 0.24 142 / 0.16), 0 0 20px oklch(0.78 0.24 142 / 0.45)" : "none",
                      position: "relative",
                      zIndex: 1,
                    }}>{n}</div>
                    <div style={{
                      fontSize: 17,
                      color: hl ? "var(--inverse)" : "var(--inverse-2)",
                      fontWeight: hl ? 600 : 500,
                      transition: "color .35s, font-weight .35s, transform .35s",
                      transform: hl ? "translateX(4px)" : "translateX(0)",
                    }}>{t}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={(e) => { e.preventDefault(); alert("Спасибо! Менеджер свяжется в течение часа."); }} className="connect-form" style={{
            background: "var(--card)",
            color: "var(--ink)",
            borderRadius: 28,
            padding: 32,
            display: "flex",
            flexDirection: "column",
            gap: 16,
            position: "relative",
            boxShadow: "0 30px 80px -20px oklch(0.10 0.04 158 / 0.6)",
            animation: "rizq-stagger-in .7s cubic-bezier(.34,1.2,.64,1) 200ms both",
          }}>
            {/* corner brand chip */}
            <div aria-hidden style={{
              position: "absolute", top: -14, right: 24,
              padding: "6px 12px", borderRadius: 999,
              background: "var(--brand)",
              color: "var(--brand-ink)",
              fontFamily: "var(--f-mono)",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.1em",
              boxShadow: "0 8px 20px -6px oklch(0.55 0.20 142 / 0.6)",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: "var(--brand-ink)",
                animation: "rizq-bank-pulse-small 1.2s ease-in-out infinite",
              }}/>
              ОТВЕТИМ ЗА ЧАС
            </div>

            <div className="connect-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Имя" placeholder="Феруза" />
              <Field label="Фамилия" placeholder="Алиева" />
            </div>
            <Field label="Компания" placeholder="ООО «Машина»" />
            <div className="connect-form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <Field label="Должность" placeholder="HR-директор" />
              <Field label="Сотрудников" placeholder="500–1000" />
            </div>
            <Field label="Рабочая почта" placeholder="vy@company.uz" type="email"/>
            <Field label="Телефон" placeholder="+998 90 000 00 00" type="tel"/>

            <button type="submit" className="btn btn--primary connect-submit" style={{
              marginTop: 8,
              justifyContent: "center",
              background: "var(--brand)",
              color: "oklch(0.20 0.04 158)",
              padding: "16px 22px",
              fontSize: 16,
            }}>
              Получить демо <span className="arrow"><Icon.arrow size={18}/></span>
            </button>

            <div style={{ fontSize: 12, color: "var(--ink-3)", textAlign: "center" }}>
              Отправляя форму, вы соглашаетесь с обработкой персональных данных.
            </div>
          </form>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .connect-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          }
          .connect-mark {
            animation: connect-spin 80s linear infinite;
            transform-origin: center;
          }
          @keyframes connect-spin {
            from { transform: rotate(0deg); } to { transform: rotate(360deg); }
          }
          .connect-orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(60px);
            pointer-events: none;
            z-index: 0;
          }
          .connect-orb-1 {
            width: 360px; height: 360px;
            background: radial-gradient(circle, oklch(0.55 0.20 142 / 0.35) 0%, transparent 70%);
            left: -80px; bottom: -100px;
            animation: connect-orb-1 14s ease-in-out infinite;
          }
          .connect-orb-2 {
            width: 280px; height: 280px;
            background: radial-gradient(circle, oklch(0.50 0.18 200 / 0.30) 0%, transparent 70%);
            right: 30%; top: 20%;
            animation: connect-orb-2 18s ease-in-out infinite;
          }
          @keyframes connect-orb-1 {
            0%, 100% { transform: translate(0, 0); }
            50%      { transform: translate(40px, -30px); }
          }
          @keyframes connect-orb-2 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50%      { transform: translate(-30px, 20px) scale(1.1); }
          }
          @keyframes rizq-bank-pulse-small {
            0%, 100% { opacity: 1; }
            50%      { opacity: 0.3; }
          }
          .connect-submit { transition: transform .25s cubic-bezier(.34,1.2,.64,1), box-shadow .25s !important; }
          .connect-submit:hover { transform: translateY(-2px); box-shadow: 0 18px 32px -10px oklch(0.55 0.20 142 / 0.6); }
          @media (prefers-reduced-motion: reduce) {
            .connect-mark, .connect-orb { animation: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

function Field({ label, placeholder, type = "text" }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontSize: 12, fontFamily: "var(--f-mono)", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--ink-3)" }}>{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        style={{
          padding: "14px 16px",
          borderRadius: 12,
          border: "1px solid var(--line-2)",
          fontFamily: "var(--f-sans)",
          fontSize: 15,
          background: "var(--card)",
          color: "var(--ink)",
          outline: "none",
        }}
        onFocus={(e) => e.target.style.borderColor = "var(--bg-deep)"}
        onBlur={(e) => e.target.style.borderColor = "var(--line-2)"}
      />
    </label>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--line)" }}>
      <div className="container" style={{ padding: "56px 32px 32px" }}>

        {/* Standout audience cards */}
        <div className="footer-audience" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
          marginBottom: 56,
        }}>
          <a href="Bank Proposal.html" className="footer-aud-card footer-aud-bank" style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 22,
            padding: "28px 30px",
            borderRadius: 22,
            background: "var(--bg-deep)",
            color: "var(--inverse)",
            overflow: "hidden",
            textDecoration: "none",
            transition: "transform .35s cubic-bezier(.34,1.2,.64,1), box-shadow .35s",
            boxShadow: "0 12px 30px -14px oklch(0.20 0.04 158 / 0.4)",
          }}>
            <div aria-hidden className="footer-aud-glow" style={{
              position: "absolute",
              right: -80, top: -80,
              width: 260, height: 260,
              borderRadius: "50%",
              background: "radial-gradient(circle at 30% 30%, oklch(0.78 0.24 142 / 0.45), transparent 70%)",
              transition: "transform .5s",
            }}/>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: "var(--brand)",
              color: "var(--brand-ink)",
              display: "grid", placeItems: "center",
              flex: "none",
              position: "relative",
              boxShadow: "0 8px 20px -6px oklch(0.55 0.20 142 / 0.55)",
            }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 10l9-6 9 6"/>
                <path d="M5 10v8"/>
                <path d="M19 10v8"/>
                <path d="M9 10v8"/>
                <path d="M15 10v8"/>
                <path d="M3 20h18"/>
              </svg>
            </div>
            <div style={{ position: "relative", flex: 1 }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--brand)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700 }}>Партнёрство</div>
              <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, color: "var(--inverse)", letterSpacing: "-0.02em" }}>Банкам</div>
              <div style={{ fontSize: 14, color: "var(--inverse-2)", marginTop: 4, lineHeight: 1.4 }}>
                Презентация для банков-партнёров: модель, юнит-экономика, интеграция.
              </div>
            </div>
            <div className="footer-aud-arrow" style={{
              position: "relative",
              width: 40, height: 40, borderRadius: "50%",
              border: "1px solid oklch(0.40 0.06 155)",
              display: "grid", placeItems: "center",
              color: "var(--brand)",
              flex: "none",
              transition: "transform .35s cubic-bezier(.34,1.2,.64,1), background .35s, border-color .35s",
            }}>
              <Icon.arrow size={18}/>
            </div>
          </a>

          <a href="Investor Proposal.html" className="footer-aud-card footer-aud-inv" style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 22,
            padding: "28px 30px",
            borderRadius: 22,
            background: "linear-gradient(135deg, oklch(0.96 0.06 90) 0%, oklch(0.92 0.10 75) 100%)",
            color: "var(--ink)",
            overflow: "hidden",
            textDecoration: "none",
            border: "1px solid oklch(0.85 0.10 75)",
            transition: "transform .35s cubic-bezier(.34,1.2,.64,1), box-shadow .35s",
            boxShadow: "0 12px 30px -14px oklch(0.70 0.12 75 / 0.5)",
          }}>
            <div aria-hidden className="footer-aud-glow" style={{
              position: "absolute",
              right: -80, top: -80,
              width: 260, height: 260,
              borderRadius: "50%",
              background: "radial-gradient(circle at 30% 30%, oklch(0.95 0.14 90 / 0.7), transparent 70%)",
              transition: "transform .5s",
            }}/>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: "var(--bg-deep)",
              color: "var(--brand)",
              display: "grid", placeItems: "center",
              flex: "none",
              position: "relative",
              boxShadow: "0 8px 20px -6px oklch(0.30 0.06 158 / 0.5)",
            }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 17l6-6 4 4 8-8"/>
                <path d="M14 7h7v7"/>
              </svg>
            </div>
            <div style={{ position: "relative", flex: 1 }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--ink-2)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700 }}>Раунд A · 2026</div>
              <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, color: "var(--ink)", letterSpacing: "-0.02em" }}>Инвесторам</div>
              <div style={{ fontSize: 14, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.4 }}>
                Метрики роста, рынок и условия раунда — по запросу под NDA.
              </div>
            </div>
            <div className="footer-aud-arrow" style={{
              position: "relative",
              width: 40, height: 40, borderRadius: "50%",
              border: "1px solid oklch(0.75 0.10 75)",
              display: "grid", placeItems: "center",
              color: "var(--bg-deep)",
              flex: "none",
              transition: "transform .35s cubic-bezier(.34,1.2,.64,1), background .35s, border-color .35s",
            }}>
              <Icon.arrow size={18}/>
            </div>
          </a>

          <a href="Partner Proposal.html" className="footer-aud-card footer-aud-partner" style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 22,
            padding: "28px 30px",
            borderRadius: 22,
            background: "linear-gradient(135deg, oklch(0.96 0.05 230) 0%, oklch(0.92 0.08 240) 100%)",
            color: "var(--ink)",
            overflow: "hidden",
            textDecoration: "none",
            border: "1px solid oklch(0.82 0.09 235)",
            transition: "transform .35s cubic-bezier(.34,1.2,.64,1), box-shadow .35s",
            boxShadow: "0 12px 30px -14px oklch(0.55 0.13 240 / 0.45)",
          }}>
            <div aria-hidden className="footer-aud-glow" style={{
              position: "absolute",
              right: -80, top: -80,
              width: 260, height: 260,
              borderRadius: "50%",
              background: "radial-gradient(circle at 30% 30%, oklch(0.85 0.14 230 / 0.7), transparent 70%)",
              transition: "transform .5s",
            }}/>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: "var(--bg-deep)",
              color: "var(--brand)",
              display: "grid", placeItems: "center",
              flex: "none",
              position: "relative",
              boxShadow: "0 8px 20px -6px oklch(0.30 0.06 158 / 0.5)",
            }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="12" r="5"/>
                <circle cx="15" cy="12" r="5"/>
              </svg>
            </div>
            <div style={{ position: "relative", flex: 1 }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "oklch(0.40 0.13 240)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700 }}>Партнёрство · 2026</div>
              <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, color: "var(--ink)", letterSpacing: "-0.02em" }}>Kapitalbank × Uzum</div>
              <div style={{ fontSize: 14, color: "var(--ink-2)", marginTop: 4, lineHeight: 1.4 }}>
                Совместное предложение: модель, рынок и юнит-экономика для банка и экосистемы.
              </div>
            </div>
            <div className="footer-aud-arrow" style={{
              position: "relative",
              width: 40, height: 40, borderRadius: "50%",
              border: "1px solid oklch(0.72 0.11 235)",
              display: "grid", placeItems: "center",
              color: "var(--bg-deep)",
              flex: "none",
              transition: "transform .35s cubic-bezier(.34,1.2,.64,1), background .35s, border-color .35s",
            }}>
              <Icon.arrow size={18}/>
            </div>
          </a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 32 }} className="footer-grid">
          <div>
            <RizqLogo/>
            <p style={{ marginTop: 16, color: "var(--ink-2)", fontSize: 14, maxWidth: 320, lineHeight: 1.6 }}>
              Доступ к заработанной зарплате для компаний Узбекистана. Halal-friendly, без процентов, без долга.
            </p>
            <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
              <span style={{
                fontFamily: "var(--f-mono)", fontSize: 11,
                padding: "6px 10px", borderRadius: 6,
                background: "var(--bg-sand)", color: "var(--ink-2)",
              }}>Узбекистан · UZ</span>
            </div>
          </div>

          {[
            { t: "Продукт", l: [["#solution", "Решение"], ["#how", "Как работает"], ["#integrations", "Интеграции"], ["#halal", "Halal"]] },
            { t: "Компания", l: [["#cases", "Кейсы"], ["#bank", "Банк-партнёр"], ["#faq", "FAQ"], ["#connect", "Контакты"]] },
            { t: "Контакты", l: [["mailto:hello@rizq.uz", "hello@rizq.uz"], ["tel:+998900000000", "+998 90 000 00 00"], ["#", "Telegram: @rizq"], ["#", "Ташкент, Узбекистан"]] },
          ].map((col) => (
            <div key={col.t}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-3)", marginBottom: 14 }}>{col.t}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {col.l.map(([href, label]) => (
                  <a key={label} href={href} style={{ fontSize: 14, color: "var(--ink)" }}>{label}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 56, paddingTop: 24,
          borderTop: "1px solid var(--line)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          fontSize: 13, color: "var(--ink-3)",
          flexWrap: "wrap", gap: 12,
        }}>
          <div>© 2026 Rizq Technologies. Все права защищены.</div>
          <div style={{ display: "flex", gap: 18 }}>
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Оферта</a>
            <a href="#">Cookies</a>
          </div>
        </div>

        <style>{`
          @media (max-width: 1100px) {
            .footer-audience { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 900px) {
            .footer-grid { grid-template-columns: 1fr 1fr !important; }
            .footer-audience { grid-template-columns: 1fr !important; }
          }
          @media (max-width: 600px) {
            .footer-grid { grid-template-columns: 1fr !important; }
          }
          .footer-aud-card:hover { transform: translateY(-4px); }
          .footer-aud-bank:hover    { box-shadow: 0 22px 40px -14px oklch(0.55 0.20 142 / 0.5) !important; }
          .footer-aud-inv:hover     { box-shadow: 0 22px 40px -14px oklch(0.70 0.14 75 / 0.55) !important; }
          .footer-aud-partner:hover { box-shadow: 0 22px 40px -14px oklch(0.55 0.16 235 / 0.55) !important; }
          .footer-aud-card:hover .footer-aud-arrow { transform: translateX(4px) rotate(-45deg); }
          .footer-aud-bank:hover .footer-aud-arrow    { background: var(--brand); color: var(--brand-ink); border-color: var(--brand); }
          .footer-aud-inv:hover  .footer-aud-arrow    { background: var(--bg-deep); color: var(--brand); border-color: var(--bg-deep); }
          .footer-aud-partner:hover .footer-aud-arrow { background: var(--bg-deep); color: var(--brand); border-color: var(--bg-deep); }
          .footer-aud-card:hover .footer-aud-glow { transform: scale(1.15); }
        `}</style>
      </div>
    </footer>
  );
}

Object.assign(window, { Integrations, Cases, FAQ, Connect, Footer });
