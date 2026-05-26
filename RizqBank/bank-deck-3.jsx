/* bank-deck-3.jsx — sections 11–15 + footer + mount */
/* global React, ReactDOM, RizqLogo, Icon, Btn, Reveal, SecHead, BankHeader, S01Hero, S02Problem, S03Solution, S04Players, S04bRizq, S05Bank, S06UnitEcon, S07Halal, S08Revenue, S09Market, S10Uyda */

/* ============================================================
   11 — КОМАНДА
   ============================================================ */
function S11Team() {
  const team = [
    { name: "Муминов Джахонгир", role: "CEO", b: "Основатель Screenix AI. 6+ лет в продукте. Руководил запуском продуктов с миллионами пользователей.", logos: ["Yandex", "Lamoda", "VK"], initials: "ДМ" },
    { name: "Shokhrukh Yulchiev", role: "CCO", b: "Коммерция, продажи, партнёрства. Managing Partner в Silkbridge Ventures. Отвечает за B2B-канал и стратегические партнёрства.", logos: ["Silkbridge", "Коммерция", "B2B"], initials: "SY" },
    { name: "Muhammad Makhmudov", role: "CTO", b: "Архитектура, бэкенд, инфраструктура. Руководил инженерными командами в крупнейших tech-компаниях.", logos: ["SberBank", "Wildberries"], initials: "MM" },
    { name: "Amirjon Qodirov", role: "Infra", b: "DevOps, облачная инфраструктура, отказоустойчивость. Строил инфру для сервисов с миллионами запросов.", logos: ["Tinkoff", "Ozon", "Yandex"], initials: "AQ" },
    { name: "Muhammad Habibulloev", role: "Product", b: "Продуктовая стратегия, UX, работа с банками.", logos: ["OTP Bank", "Humo Bank"], initials: "MH" },
  ];
  return (
    <section>
      <div className="container">
        <SecHead num="11" kicker="Команда" title={<>Ex-Yandex, Tinkoff, Sber, <span className="display-serif" style={{color:"var(--ink-2)"}}>OTP Bank</span>.</>} lead="5 co-founders с опытом в крупнейших tech и fintech компаниях. Полный покрытие: продукт, коммерция, инженерия, инфра, банковский опыт."/>

        <div style={{
          marginTop: 48,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 14,
        }} className="s11-grid">
          {team.map((p, i) => (
            <div key={i} className="card" style={{
              padding: 26, borderRadius: 22,
              display: "flex", flexDirection: "column", gap: 14,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: "50%",
                  background: "var(--bg-deep)", color: "var(--brand)",
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--f-sans)", fontWeight: 800, fontSize: 16,
                  letterSpacing: "-0.01em",
                }}>{p.initials}</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: "-0.01em" }}>{p.name}</div>
                  <div style={{
                    fontSize: 11, fontFamily: "var(--f-mono)",
                    color: "var(--brand-2)", letterSpacing: "0.08em",
                    textTransform: "uppercase", fontWeight: 700, marginTop: 2,
                  }}>{p.role}</div>
                </div>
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
          ))}
        </div>

        {/* Screenix AI block */}
        <div className="card" style={{
          marginTop: 24, padding: 36, borderRadius: 24,
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, alignItems: "center",
        }}>
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "6px 12px", borderRadius: 999,
              background: "var(--bg-sand)", color: "var(--ink-2)",
              fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
              letterSpacing: "0.1em", textTransform: "uppercase",
              border: "1px solid var(--line)",
            }}>Материнская компания</div>
            <h3 style={{ marginTop: 16, fontSize: 32, letterSpacing: "-0.03em" }}>Screenix AI</h3>
            <p style={{ marginTop: 12, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.6 }}>
              Действующая IT-компания с 70+ B2B-клиентами по СНГ. Сервис рекрутинга, HR-технологии,
              автоматизация бизнес-процессов. Rizq — новый продукт на существующей базе клиентов и экспертизы.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              ["70+", "B2B-клиентов"],
              ["СНГ", "география"],
              ["1+ год", "на рынке"],
              ["✓", "репутация"],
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
          @media (max-width: 900px) { .s11-grid { grid-template-columns: 1fr 1fr !important; } }
          @media (max-width: 600px) {
            .s11-grid { grid-template-columns: 1fr !important; }
            .card[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   12 — ДОРОЖНАЯ КАРТА (6 stages)
   ============================================================ */
function S12Roadmap() {
  const stages = [
    { n: "01", t: "Earned Wage Access", sh: "Старт", b: "Ядро продукта. Доступ к заработанным деньгам через карту банка. Банк финансирует, получает комиссию и новых клиентов. Цель: 120K пользователей за 12 месяцев.", tags: ["Комиссия 50/50", "120K клиентов банка", "Депозиты компаний"], active: true },
    { n: "02", t: "Масштаб зарплатных проектов", sh: "Q2 после запуска", b: "Компании видят ценность Rizq → переводят зарплатный проект в банк-партнёр. Весь ФОТ на счетах банка. Переводы зарплат, страховые отчисления, налоги — всё через одного партнёра.", tags: ["ФОТ на счетах", "Зарплатные карты", "Корп. обслуживание"] },
    { n: "03", t: "Кобрендинговые карты", sh: "Q3", b: "Совместная карта Rizq × Банк. Кешбэк 2–5% на покупки. Interchange-доход с каждой транзакции. Как Tez Card у HamkorBank.", tags: ["Interchange", "Кешбэк", "Лояльность"] },
    { n: "04", t: "Платёжный сервис", sh: "Q4", b: "Собственное мобильное приложение. P2P-переводы, QR-платежи, оплата услуг. Как Monix для Ipak Yuli — но с payroll-базой из сотен тысяч пользователей.", tags: ["P2P", "QR-платежи", "Оплата услуг"] },
    { n: "05", t: "Исламские финансовые продукты", sh: "Year 2", b: "Халяль-депозиты (мудараба), рассрочка без процентов (мурабаха), BNPL через payroll. Рынок исламских финансов в УЗ только открывается — мы первые с готовой базой клиентов.", tags: ["Мудараба", "Мурабаха", "BNPL"] },
    { n: "06", t: "Инвестиционные продукты", sh: "Year 2+", b: "Микро-инвестиции для сотрудников. «Копилка» — автоматическое откладывание из зарплаты на депозит банка. Накопительное страхование. Полная экосистема.", tags: ["Копилка", "Вклады", "Микро-инвестиции"] },
  ];
  return (
    <section style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <SecHead num="12" kicker="Дорожная карта" title={<>От EWA <span className="display-serif" style={{color:"var(--ink-2)"}}>к полноценному</span> цифровому банку.</>} lead="Путь Monix с Ipak Yuli и Tez с HamkorBank — но через payroll. Каждый этап = новый источник дохода для банка."/>

        <div style={{
          marginTop: 48,
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14,
        }} className="s12-grid">
          {stages.map((s, i) => (
            <div key={i} style={{
              padding: 26, borderRadius: 22,
              background: s.active ? "var(--bg-deep)" : "var(--card)",
              color: s.active ? "var(--inverse)" : "var(--ink)",
              border: s.active ? "none" : "1px solid var(--line)",
              boxShadow: s.active ? "var(--sh-glow)" : "var(--sh-card)",
              display: "flex", flexDirection: "column", gap: 12,
              position: "relative", overflow: "hidden",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{
                  fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 800,
                  color: s.active ? "var(--brand)" : "var(--ink-3)",
                  letterSpacing: "0.1em",
                }}>{s.n}</span>
                <span style={{
                  fontSize: 10, fontFamily: "var(--f-mono)", fontWeight: 700,
                  padding: "4px 8px", borderRadius: 999,
                  background: s.active ? "var(--brand)" : "var(--bg-sand)",
                  color: s.active ? "var(--brand-ink)" : "var(--ink-3)",
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  border: s.active ? "none" : "1px solid var(--line)",
                }}>{s.sh}</span>
              </div>
              <h3 style={{ fontSize: 19, lineHeight: 1.25, color: "inherit", letterSpacing: "-0.02em" }}>{s.t}</h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: s.active ? "var(--inverse-2)" : "var(--ink-2)" }}>{s.b}</p>
              <div style={{ marginTop: "auto", paddingTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
                {s.tags.map((t, j) => (
                  <span key={j} style={{
                    fontSize: 10.5, fontFamily: "var(--f-mono)", fontWeight: 600,
                    padding: "4px 8px", borderRadius: 6,
                    background: s.active ? "oklch(0.25 0.04 158)" : "var(--bg-sand)",
                    color: s.active ? "var(--brand)" : "var(--ink-3)",
                    border: s.active ? "1px solid oklch(0.30 0.05 158)" : "1px solid var(--line)",
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) { .s12-grid { grid-template-columns: 1fr 1fr !important; } }
          @media (max-width: 600px) { .s12-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   13 — GO-TO-MARKET
   ============================================================ */
function S13GTM() {
  const channels = [
    { icon: <Icon.users/>, t: "Прямые B2B-продажи", b: "Мы сами подключаем компании. Выход на HR-директоров и CEO. Нулевой порог входа — компания не платит ничего. Наша база Screenix (70+ клиентов) — трамплин." },
    { icon: <Icon.bolt/>, t: "Bottom-up", b: "Сотрудник скачивает приложение → видит, что компания не подключена → отправляет ссылку ЛПР → мы связываемся и подключаем. Рост снизу вверх." },
    { icon: <Icon.heart/>, t: "Медиа + рефералы", b: "HR-кейсы, конференции, контент. «Компания без Rizq — не в тренде». Компания рекомендует партнёрам. Сетевой эффект." },
    { icon: <Icon.bank/>, t: "B2B через банк", b: "Банк предлагает Rizq своим зарплатным клиентам. Доверие уже есть. Дополнительный канал масштабирования. CAC = 0." },
  ];
  return (
    <section>
      <div className="container">
        <SecHead num="13" kicker="Go-to-market" title={<>Компания не платит ничего.<br/><span className="display-serif" style={{color:"var(--ink-2)"}}>Сотрудники приходят сами.</span></>} lead="$0 для работодателя. B2B-продажи + bottom-up growth + банк-канал. Четыре независимых пути привлечения."/>

        <div style={{
          marginTop: 48,
          display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14,
        }} className="s13-grid">
          {channels.map((c, i) => (
            <div key={i} className="card" style={{
              padding: 28, borderRadius: 22,
              display: "grid", gridTemplateColumns: "auto 1fr", gap: 20,
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: "var(--brand)", color: "var(--brand-ink)",
                display: "grid", placeItems: "center",
              }}>{c.icon}</div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.1em" }}>0{i+1}</span>
                  <h3 style={{ fontSize: 20, letterSpacing: "-0.02em" }}>{c.t}</h3>
                </div>
                <p style={{ marginTop: 8, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 1.6 }}>{c.b}</p>
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 800px) { .s13-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   14 — ЗАПРОС К БАНКУ
   ============================================================ */
function S14Ask() {
  const flow = [
    { n: "1", t: "Rizq отправляет запрос", b: "Через API: сумма, карта, ID сотрудника, ID компании" },
    { n: "2", t: "Банк переводит из своих средств", b: "Деньги банка → карта сотрудника. Мгновенно." },
    { n: "3", t: "Payday — возврат банку", b: "Работодатель удерживает из зарплаты → переводит банку" },
    { n: "4", t: "Банк в плюсе", b: "Получил назад + комиссию. Цикл: 2–4 недели." },
  ];

  const need = [
    { n: "1", t: "Собственные средства", b: "Банк финансирует выводы из своего баланса" },
    { n: "2", t: "API для переводов", b: "Исполнение запросов на карты" },
    { n: "3", t: "Соглашение", b: "Комиссия 50/50, условия, SLA" },
  ];

  const path = [
    ["Соглашение", "Неделя 1–2", "NDA + рамочный договор"],
    ["Интеграция", "Неделя 3–4", "API + тестовая среда"],
    ["Пилот", "Неделя 5–6", "5–10 компаний"],
    ["Масштаб", "Неделя 7–8", "Открытый запуск"],
    ["Рост", "Месяц 3+", "120K за 12 мес"],
  ];

  return (
    <section style={{ background: "var(--bg-deep)", color: "var(--inverse)", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{
        position: "absolute", right: -200, top: -100, width: 600, height: 600,
        borderRadius: "50%",
        background: "radial-gradient(circle, oklch(0.78 0.24 142 / 0.25), transparent 70%)",
        filter: "blur(40px)",
      }}/>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <SecHead dark num="14" kicker="Запрос к банку" title={<>Что нам нужно от вас.<br/><span style={{color:"var(--brand)"}}>Всё остальное — мы.</span></>} lead="Мы берём на себя привлечение компаний, подключение сотрудников, продвижение, платформу и поддержку. От банка нужно одно — финансировать выводы из собственных средств. Возврат гарантирован."/>

        {/* Flow */}
        <h3 style={{ marginTop: 64, fontSize: 24, color: "var(--inverse)" }}>Как это работает для банка</h3>
        <div style={{
          marginTop: 20,
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12,
        }} className="s14-flow">
          {flow.map((f, i) => (
            <div key={i} style={{
              padding: 22, borderRadius: 18,
              background: "oklch(0.16 0.03 158)",
              border: "1px solid oklch(0.30 0.04 158)",
              position: "relative",
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "var(--brand)", color: "var(--brand-ink)",
                display: "grid", placeItems: "center",
                fontFamily: "var(--f-mono)", fontWeight: 800, fontSize: 16,
              }}>{f.n}</div>
              <h4 style={{ marginTop: 14, fontSize: 15, color: "var(--inverse)", letterSpacing: "-0.01em", lineHeight: 1.25 }}>{f.t}</h4>
              <p style={{ marginTop: 8, fontSize: 13, color: "var(--inverse-2)", lineHeight: 1.55 }}>{f.b}</p>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }} className="s14-guarantee">
          {[
            ["NPL", "0%", "возврат гарантирован работодателем"],
            ["Страховой депозит", "17.5% ФОТ", "на счёте банка"],
            ["Цикл оборота", "2–4 нед", "максимум"],
          ].map(([k, v, b], i) => (
            <div key={i} style={{
              padding: 22, borderRadius: 18,
              background: "oklch(0.20 0.04 158)",
              border: "1px solid oklch(0.32 0.05 158)",
            }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, color: "var(--brand)", letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700 }}>{k}</div>
              <div style={{ marginTop: 8, fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em", color: "var(--inverse)" }}>{v}</div>
              <div style={{ marginTop: 6, fontSize: 13, color: "var(--inverse-2)" }}>{b}</div>
            </div>
          ))}
        </div>

        <p style={{
          marginTop: 24, padding: "20px 24px",
          borderLeft: "3px solid var(--brand)",
          background: "oklch(0.20 0.04 158)",
          fontSize: 15, color: "var(--inverse-2)", lineHeight: 1.6,
          borderRadius: "0 12px 12px 0",
          maxWidth: "76ch",
        }}>
          <b style={{ color: "var(--inverse)" }}>Почему это выгодно банку:</b> деньги не уходят — они оборачиваются за 2–4 недели
          с гарантированным возвратом и комиссией сверху. Это не кредит населению с NPL-рисками —
          это payroll-backed операция с нулевым дефолтом.
        </p>

        {/* Technical integration */}
        <h3 style={{ marginTop: 64, fontSize: 24, color: "var(--inverse)" }}>Техническая интеграция</h3>
        <div style={{
          marginTop: 20,
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12,
        }} className="s14-tech">
          {[
            { icon: <Icon.link/>, t: "API интеграция", b: "REST API для автоматических запросов на перевод. Webhook-подтверждение." },
            { icon: <Icon.lock/>, t: "Безопасность", b: "mTLS, подпись каждого запроса, idempotency keys. Полный аудит-лог." },
            { icon: <Icon.wallet/>, t: "Токенизация карт", b: "Карты сотрудников токенизируются через банк. PCI DSS на стороне банка." },
            { icon: <Icon.chart/>, t: "Отчётность", b: "Ежедневный реконсайл. Ежемесячный реестр возвратов. Полная прозрачность." },
          ].map((c, i) => (
            <div key={i} style={{
              padding: 22, borderRadius: 18,
              background: "oklch(0.16 0.03 158)",
              border: "1px solid oklch(0.30 0.04 158)",
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: "oklch(0.25 0.04 158)", color: "var(--brand)",
                display: "grid", placeItems: "center",
              }}>{c.icon}</div>
              <h4 style={{ marginTop: 14, fontSize: 15, color: "var(--inverse)", letterSpacing: "-0.01em" }}>{c.t}</h4>
              <p style={{ marginTop: 6, fontSize: 13, color: "var(--inverse-2)", lineHeight: 1.55 }}>{c.b}</p>
            </div>
          ))}
        </div>

        {/* Split: We do vs Bank needs */}
        <div style={{
          marginTop: 64,
          display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 24,
        }} className="s14-split">
          <div style={{
            padding: 32, borderRadius: 22,
            background: "oklch(0.16 0.03 158)",
            border: "1px solid oklch(0.30 0.04 158)",
          }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--inverse-2)", letterSpacing: "0.12em", textTransform: "uppercase" }}>Что берём на себя мы</div>
            <h3 style={{ marginTop: 14, fontSize: 22, color: "var(--inverse)" }}>Полный операционный цикл</h3>
            <ul style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 24px", listStyle: "none", padding: 0 }}>
              {[
                "Привлечение компаний — B2B продажи, маркетинг",
                "Подключение сотрудников — верификация, KYC",
                "Платформа — мобильное приложение, ЛК, 1С",
                "Управление рисками — лимиты, депозиты",
                "Продвижение — контент, медиа, конференции",
                "Поддержка — 24/7 чат, обучение HR",
              ].map((s, i) => (
                <li key={i} style={{ display: "flex", gap: 10, fontSize: 13.5, color: "var(--inverse-2)", lineHeight: 1.5 }}>
                  <span style={{ color: "var(--brand)", marginTop: 3 }}><Icon.check size={14}/></span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{
            padding: 32, borderRadius: 22,
            background: "var(--brand)", color: "var(--brand-ink)",
            boxShadow: "var(--sh-glow)",
          }}>
            <div style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "oklch(0.18 0.05 155 / 0.7)", letterSpacing: "0.12em", textTransform: "uppercase" }}>От банка нужно</div>
            <h3 style={{ marginTop: 14, fontSize: 22, color: "var(--brand-ink)" }}>Три пункта</h3>
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 14 }}>
              {need.map((n, i) => (
                <div key={i} style={{ display: "flex", gap: 14 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: "var(--brand-ink)", color: "var(--brand)",
                    display: "grid", placeItems: "center", flexShrink: 0,
                    fontFamily: "var(--f-mono)", fontWeight: 800, fontSize: 13,
                  }}>{n.n}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{n.t}</div>
                    <div style={{ fontSize: 13, color: "oklch(0.18 0.05 155 / 0.75)", marginTop: 2 }}>{n.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Path to launch */}
        <h3 style={{ marginTop: 64, fontSize: 24, color: "var(--inverse)" }}>Путь к запуску</h3>
        <div style={{
          marginTop: 20,
          display: "grid", gridTemplateColumns: `repeat(${path.length}, 1fr)`,
          gap: 8,
        }} className="s14-path">
          {path.map(([stage, when, what], i) => (
            <div key={stage} style={{
              padding: "20px 18px", borderRadius: 16,
              background: i === path.length - 1 ? "var(--brand)" : "oklch(0.16 0.03 158)",
              border: i === path.length - 1 ? "none" : "1px solid oklch(0.30 0.04 158)",
              color: i === path.length - 1 ? "var(--brand-ink)" : "var(--inverse)",
              position: "relative",
            }}>
              <div style={{
                fontFamily: "var(--f-mono)", fontSize: 10, fontWeight: 700,
                letterSpacing: "0.1em", textTransform: "uppercase",
                color: i === path.length - 1 ? "oklch(0.18 0.05 155 / 0.7)" : "var(--brand)",
              }}>{when}</div>
              <div style={{ marginTop: 10, fontSize: 17, fontWeight: 800, letterSpacing: "-0.01em" }}>{stage}</div>
              <div style={{
                marginTop: 6, fontSize: 12,
                color: i === path.length - 1 ? "oklch(0.18 0.05 155 / 0.8)" : "var(--inverse-2)",
                lineHeight: 1.45,
              }}>{what}</div>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 1000px) {
            .s14-flow, .s14-tech { grid-template-columns: 1fr 1fr !important; }
            .s14-guarantee { grid-template-columns: 1fr !important; }
            .s14-split { grid-template-columns: 1fr !important; }
            .s14-path { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 560px) {
            .s14-flow, .s14-tech, .s14-path { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   15 — ФИНАЛ
   ============================================================ */
function S15Final() {
  return (
    <section style={{ paddingTop: 96, paddingBottom: 120, position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 60% 80% at 50% 0%, oklch(0.92 0.16 145 / 0.18), transparent 60%)",
        zIndex: 0,
      }}/>
      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <Reveal>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 14px", borderRadius: 999,
            background: "var(--bg-deep)", color: "var(--brand)",
            fontFamily: "var(--f-mono)", fontSize: 11, fontWeight: 700,
            letterSpacing: "0.14em", textTransform: "uppercase",
          }}>15 · Финал</div>
        </Reveal>
        <Reveal delay={100}>
          <h2 style={{
            marginTop: 28,
            fontSize: "clamp(48px, 6.5vw, 96px)",
            lineHeight: 0.96, letterSpacing: "-0.045em",
            fontWeight: 800,
            maxWidth: "18ch", margin: "28px auto 0",
            textWrap: "balance",
          }}>
            Мы строим финтех, <span className="display-serif" style={{color:"var(--ink-2)"}}>который</span> <span className="hl-underline">люди полюбят</span>.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p style={{
            marginTop: 32, fontSize: 20, color: "var(--ink-2)",
            maxWidth: "60ch", margin: "32px auto 0", lineHeight: 1.5,
          }}>
            Rizq + Банк = доступ к заработанным деньгам для миллионов.
            Без кредита. Halal. Прозрачно. Выгодно для всех.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div style={{ marginTop: 40, display: "inline-flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <Btn kind="primary" href="mailto:hello@rizq.uz" withArrow>Связаться с командой</Btn>
            <Btn kind="ghost" href="index.html">На главную</Btn>
          </div>
        </Reveal>

        <div style={{
          marginTop: 96, paddingTop: 40,
          borderTop: "1px solid var(--line)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 14,
          fontSize: 12, color: "var(--ink-3)", fontFamily: "var(--f-mono)",
        }}>
          <span>Rizq · ООО «Screenix AI» · Ташкент · 2026</span>
          <span>@jahangirmumini</span>
          <span style={{ color: "var(--brand-2)", fontWeight: 700, letterSpacing: "0.1em" }}>● CONFIDENTIAL</span>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   BANK FOOTER (minimal, signposted back)
   ============================================================ */
function BankFooter() {
  return (
    <footer style={{ background: "var(--bg-deep)", color: "var(--inverse)", padding: "48px 0 32px" }}>
      <div className="container" style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        gap: 24, flexWrap: "wrap",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <RizqLogo tone="light"/>
          <span style={{ fontSize: 13, color: "var(--inverse-2)" }}>Bank Proposal · 2026</span>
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
   APP MOUNT
   ============================================================ */
function BankApp() {
  return (
    <React.Fragment>
      <BankHeader/>
      <main>
        <S01Hero/>
        <S02Problem/>
        <S03Solution/>
        <S09Market/>
        <S04Players/>
        <S05Bank/>
        <S06UnitEcon/>
        <S07Halal/>
        <S08Revenue/>
        <S10Uyda/>
        <S11Team/>
        <S12Roadmap/>
        <S13GTM/>
        <S14Ask/>
        <S04bRizq/>
        <S15Final/>
      </main>
      <BankFooter/>
    </React.Fragment>
  );
}

window.BankApp = BankApp;
window.BankFooter = BankFooter;
window.S11Team = S11Team;
window.S12Roadmap = S12Roadmap;
window.S13GTM = S13GTM;
window.S14Ask = S14Ask;
window.S15Final = S15Final;

if (window.__bankAutoMount !== false) {
  ReactDOM.createRoot(document.getElementById("root")).render(<BankApp/>);
}
