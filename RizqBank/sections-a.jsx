/* sections-a.jsx — Header, Hero, Problem, Solution */
/* global React, RizqLogo, RizqMark, Icon, Placeholder, PhoneMock, Btn */
const { useState: useStateA, useEffect: useEffectA } = React;

/* ============================================================
   HEADER
   ============================================================ */
function Header() {
  const [scrolled, setScrolled] = useStateA(false);
  const [mobileOpen, setMobileOpen] = useStateA(false);

  useEffectA(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const items = [
    ["#problem", "Проблема"],
    ["#how", "Как работает"],
    ["#why", "Выгода"],
    ["#audiences", "Кому"],
    ["#bank", "Банк"],
    ["#halal", "Halal"],
    ["#integrations", "Интеграции"],
    ["#faq", "FAQ"],
  ];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled || mobileOpen ? "oklch(0.965 0.014 85 / 0.92)" : "transparent",
      backdropFilter: scrolled || mobileOpen ? "saturate(180%) blur(14px)" : "none",
      WebkitBackdropFilter: scrolled || mobileOpen ? "saturate(180%) blur(14px)" : "none",
      borderBottom: scrolled || mobileOpen ? "1px solid var(--line)" : "1px solid transparent",
      transition: "background .2s, border-color .2s",
    }} id="top">
      <div className="container rizq-header-row" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 72,
        gap: 24,
      }}>
        <RizqLogo />

        <nav className="no-scrollbar rizq-nav" style={{
          display: "flex", gap: 4, alignItems: "center",
          overflowX: "auto",
          flex: 1,
          justifyContent: "center",
          maxWidth: 720,
        }}>
          {items.map(([href, label]) => (
            <a key={href} href={href} style={{
              padding: "8px 12px",
              fontSize: 14,
              fontWeight: 500,
              color: "var(--ink-2)",
              borderRadius: 999,
              whiteSpace: "nowrap",
              transition: "color .15s, background .15s",
            }}
            onMouseEnter={(e)=>{e.currentTarget.style.color="var(--ink)";e.currentTarget.style.background="oklch(0.92 0.02 80)";}}
            onMouseLeave={(e)=>{e.currentTarget.style.color="var(--ink-2)";e.currentTarget.style.background="transparent";}}
            >{label}</a>
          ))}
        </nav>

        <div className="rizq-header-actions" style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <LocaleSwitch/>
          <span className="rizq-header-cta-wrap">
            <Btn kind="primary" href="#connect" withArrow>Подключить компанию</Btn>
          </span>
          <button
            className="rizq-header-burger"
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setMobileOpen(o => !o)}
            style={{
              display: "none",
              width: 40, height: 40,
              borderRadius: 999,
              border: "1px solid var(--line)",
              background: "var(--card)",
              alignItems: "center", justifyContent: "center",
              color: "var(--ink)",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {mobileOpen
                ? <><path d="M6 6l12 12"/><path d="M18 6L6 18"/></>
                : <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className="rizq-mobile-drawer" style={{
        display: mobileOpen ? "block" : "none",
        borderTop: "1px solid var(--line)",
      }}>
        <div className="container" style={{ padding: "20px 20px 28px" }}>
          <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {items.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMobileOpen(false)} style={{
                padding: "14px 12px",
                fontSize: 17, fontWeight: 600, color: "var(--ink)",
                borderRadius: 12,
                borderBottom: "1px solid var(--line)",
              }}>{label}</a>
            ))}
          </nav>
          <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
            <Btn kind="primary" href="#connect" withArrow>Подключить компанию</Btn>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1180px) {
          .rizq-nav { display: none !important; }
        }
        @media (max-width: 720px) {
          .locale-switch { display: none !important; }
          .rizq-header-banklink { display: none !important; }
          .rizq-header-cta-wrap { display: none !important; }
          .rizq-header-burger { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}

/* Language switcher */
function LocaleSwitch() {
  const [open, setOpen] = useStateA(false);
  const [lang, setLang] = useStateA(() => {
    const cur = (window.__currentLocale || "ru").toUpperCase();
    return cur === "EN" || cur === "UZ" ? cur : "RU";
  });
  const langs = [
    ["RU", "Русский"],
    ["UZ", "Oʻzbekcha"],
    ["EN", "English"],
  ];

  useEffectA(() => {
    if (!open) return;
    const close = () => setOpen(false);
    setTimeout(() => window.addEventListener("click", close, { once: true }), 0);
    return () => window.removeEventListener("click", close);
  }, [open]);

  const cur = langs.find(l => l[0] === lang);

  const pick = (k) => {
    setLang(k);
    setOpen(false);
    if (typeof window.applyLocale === "function") {
      window.applyLocale(k.toLowerCase());
    }
  };

  return (
    <div className="locale-switch" style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
      <button
        style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          padding: "8px 12px",
          borderRadius: 999,
          fontSize: 13,
          fontWeight: 600,
          color: "var(--ink-2)",
          background: "transparent",
          border: "1px solid var(--line)",
          cursor: "pointer",
          fontFamily: "var(--f-sans)",
        }}
        onClick={() => setOpen(!open)}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/>
          <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>
        </svg>
        <span>{cur[1]}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "rotate(0)" }}>
          <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", right: 0,
          background: "var(--bg)",
          border: "1px solid var(--line)",
          borderRadius: 12,
          padding: 4,
          minWidth: 160,
          boxShadow: "0 12px 32px oklch(0.20 0.04 90 / 0.12)",
          zIndex: 60,
        }}>
          {langs.map(([k, name]) => (
            <button key={k} style={{
              display: "flex", alignItems: "center", gap: 8,
              width: "100%",
              padding: "8px 10px",
              fontSize: 13,
              fontWeight: lang === k ? 600 : 500,
              color: lang === k ? "var(--ink)" : "var(--ink-2)",
              background: lang === k ? "oklch(0.92 0.02 80)" : "transparent",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              textAlign: "left",
              fontFamily: "var(--f-sans)",
            }}
              onClick={() => pick(k)}>
              <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, minWidth: 24, color: "var(--ink-3)" }}>{k}</span>
              <span>{name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================
   HERO — stacked, calm. Type leads, phone is supporting visual.
   ============================================================ */
function Hero() {
  return (
    <section style={{
      paddingTop: 32,
      paddingBottom: 0,
      position: "relative",
      overflow: "hidden",
    }}>
      <div aria-hidden className="rizq-hero-bg"/>
      <div aria-hidden className="rizq-hero-blob rizq-hero-blob-1"/>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        {/* Split: phone left, copy right */}
        <div className="rizq-hero-split" style={{
          display: "grid",
          gridTemplateColumns: "1.05fr 1fr",
          gap: 64,
          alignItems: "center",
          minHeight: 640,
          paddingTop: 24,
          paddingBottom: 24,
        }}>

          {/* LEFT — Copy */}
          <div className="rizq-hero-copy" style={{ paddingTop: 8 }}>
            <Reveal delay={120}>
              <h1 style={{
                marginTop: 0,
                textAlign: "left",
                fontSize: "clamp(40px, 4.8vw, 72px)",
                lineHeight: 0.98,
                letterSpacing: "-0.04em",
                fontWeight: 800,
                textWrap: "balance",
              }}>
                <span style={{ display: "block" }}>Не жди зарплаты —</span>
                <span style={{ display: "block", marginTop: "0.06em" }}>
                  <span style={{ color: "var(--ink-2)" }}>забирай </span>
                  <span className="hl-underline" style={{ color: "var(--ink)" }}>заработанное</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={220}>
              <div style={{
                marginTop: 22,
                display: "flex",
                alignItems: "baseline",
                gap: "0.4em",
                fontSize: "clamp(18px, 1.55vw, 24px)",
                fontWeight: 500,
                color: "var(--ink-3)",
                letterSpacing: "-0.02em",
                flexWrap: "wrap",
              }}>
                <span>в любой день —</span>
                <span style={{
                  display: "inline-block",
                  overflow: "hidden",
                  height: "1.1em",
                  color: "var(--brand-2)",
                  fontWeight: 700,
                  position: "relative",
                  minWidth: "7.5em",
                  textAlign: "left",
                }}>
                  <span className="rizq-hero-ticker" style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                    <span>сегодня</span>
                    <span>завтра</span>
                    <span>в пятницу</span>
                    <span>прямо сейчас</span>
                    <span>сегодня</span>
                  </span>
                </span>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <p style={{
                marginTop: 24,
                maxWidth: "46ch",
                fontSize: "clamp(16px, 1.15vw, 18px)",
                color: "var(--ink-2)",
                lineHeight: 1.55,
                textWrap: "pretty",
              }}>
                Один тап — и сотрудник получает уже заработанное на карту. Без кредита, без процентов, без долга. Компания платит обычным графиком.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div style={{
                display: "flex",
                gap: 12,
                marginTop: 32,
                flexWrap: "wrap",
              }}>
                <Btn kind="primary" href="#connect" withArrow>Подключить компанию</Btn>
                <Btn kind="ghost" href="#how">Как работает</Btn>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — Phone */}
          <Reveal delay={300}>
            <div className="rizq-hero-stage" style={{
              position: "relative",
              display: "grid",
              placeItems: "center",
              minHeight: 640,
            }}>
              {/* Floating tiles */}
              <FloatTile pos={{ left: "-12%", top: "10%" }} delay={0}>
                <div style={{
                  background: "var(--card)",
                  borderRadius: 18,
                  padding: "14px 18px",
                  boxShadow: "var(--sh-float)",
                  display: "flex", gap: 12, alignItems: "center",
                  minWidth: 220,
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 12,
                    background: "var(--brand)", color: "var(--brand-ink)",
                    display: "grid", placeItems: "center",
                  }}><Icon.bolt/></div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>Выплата за 1 мин</div>
                    <div style={{ fontSize: 12, color: "var(--ink-3)" }}>через банк-партнёр</div>
                  </div>
                </div>
              </FloatTile>

              <FloatTile pos={{ right: "-12%", top: "12%" }} delay={0.6}>
                <div style={{
                  background: "var(--bg-deep)",
                  color: "var(--inverse)",
                  borderRadius: 18,
                  padding: "14px 18px",
                  boxShadow: "var(--sh-float)",
                  display: "flex", gap: 12, alignItems: "center",
                  minWidth: 220,
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 12,
                    background: "oklch(0.26 0.05 158)",
                    color: "var(--brand)",
                    display: "grid", placeItems: "center",
                  }}><Icon.shield/></div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>Не кредит</div>
                    <div style={{ fontSize: 12, color: "var(--inverse-2)" }}>только заработанная сумма</div>
                  </div>
                </div>
              </FloatTile>

              <FloatTile pos={{ left: "-14%", bottom: "12%" }} delay={1.2}>
                <div style={{
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                  borderRadius: 18,
                  padding: "14px 18px",
                  boxShadow: "var(--sh-float)",
                  display: "flex", gap: 12, alignItems: "center",
                  minWidth: 230,
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 12,
                    background: "var(--bg-sand)",
                    border: "1px solid var(--line)",
                    color: "var(--ink)",
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--f-mono)", fontWeight: 800, fontSize: 13,
                  }}>%</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>Комиссия за вывод · 2,5%</div>
                    <div style={{ fontSize: 12, color: "var(--ink-3)" }}>фиксированная плата</div>
                  </div>
                </div>
              </FloatTile>

              <FloatTile pos={{ right: "-12%", bottom: "10%" }} delay={1.8}>
                <div style={{
                  background: "var(--card)",
                  border: "1px solid var(--line)",
                  borderRadius: 18,
                  padding: "14px 18px",
                  boxShadow: "var(--sh-float)",
                  display: "flex", gap: 12, alignItems: "center",
                  minWidth: 220,
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 12,
                    background: "var(--bg-sand)",
                    color: "var(--bg-deep)",
                    display: "grid", placeItems: "center",
                  }}><Icon.users/></div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: "-0.02em" }}>12 480</div>
                    <div style={{ fontSize: 12, color: "var(--ink-3)" }}>активных сотрудников</div>
                  </div>
                </div>
              </FloatTile>

              <div className="rizq-hero-phone" style={{ position: "relative", zIndex: 2 }}>
                <PhoneMock scale={0.82} hideHint/>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Partner marquee — removed per request */}

        <style>{`
          .rizq-hero-phone {
            filter: drop-shadow(0 40px 60px oklch(0.20 0.04 158 / 0.18));
          }
          @media (max-width: 980px) {
            .rizq-hero-split {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
              min-height: 0 !important;
            }
            .rizq-hero-copy { order: -1; text-align: left; }
            .rizq-hero-stage { padding-top: 16px; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* FloatTile — gently floating positioned tile */
function FloatTile({ children, pos, delay = 0 }) {
  return (
    <div className="float-tile" style={{
      position: "absolute",
      ...pos,
      animation: `float 6s ease-in-out ${delay}s infinite`,
      zIndex: 3,
    }}>
      {children}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @media (max-width: 760px) {
          .float-tile { display: none; }
        }
      `}</style>
    </div>
  );
}

/* ============================================================
   PROBLEM
   ============================================================ */
function Problem() {
  const [hovered, setHovered] = useStateA(null);
  const items = [
    {
      icon: <Icon.clock/>,
      title: "До зарплаты ещё две недели",
      body: "Сотрудник уже заработал — но деньги получит только в зарплатный день. Проблемы и траты — каждый день.",
      stat: "14–30",
      statLabel: "дней до выплаты",
    },
    {
      icon: <Icon.alert/>,
      title: "Микрозаймы под 24–36%",
      body: "Чтобы дотянуть до зарплаты, люди обращаются в МФО и кредитки. Это создаёт долговую спираль и тревогу.",
      stat: "24–36%",
      statLabel: "годовых в МФО",
    },
    {
      icon: <Icon.heart/>,
      title: "Финансовый стресс на работе",
      body: "Мысли о деньгах съедают концентрацию. Производительность падает, выгорание растёт.",
      stat: "−18%",
      statLabel: "продуктивности",
    },
    {
      icon: <Icon.users/>,
      title: "Текучка и потеря лояльности",
      body: "Если на соседнем заводе платят раз в неделю — туда уходят целыми сменами. Удержание дороже найма.",
      stat: "+28%",
      statLabel: "уходов",
    },
    {
      icon: <Icon.ban/>,
      title: "Кредит не подходит мусульманам",
      body: "Половина сотрудников не возьмёт займ под процент из религиозных соображений. У них вообще нет решения.",
      stat: "50%",
      statLabel: "не возьмут займ",
    },
    {
      icon: <Icon.building/>,
      title: "Бухгалтер теряет время на авансы",
      body: "Заявления, согласования, ручные платежи — авансы для бухгалтерии это «налог» на каждый месяц.",
      stat: "6–10ч",
      statLabel: "в месяц на авансы",
    },
  ];

  return (
    <section id="problem" style={{ background: "var(--bg-sand)" }}>
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow"><span className="dot"/>Проблема</span>
          <h2>Зарплата платится 1–2 раза в месяц — а деньги нужны каждый день.</h2>
          <p className="lead">
            Между «деньги заработаны» и «деньги пришли на карту» проходит до 30 дней. За это время сотрудник успевает залезть в долги, а компания — потерять его лояльность.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 14,
        }} className="prob-grid">
          {items.map((it, i) => {
            const hl = hovered === i;
            return (
              <div key={i}
                className="rizq-ben-card card rizq-stagger"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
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
                }}
              >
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
                  }}>{it.icon}</div>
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
                <h3 style={{ fontSize: 19, position: "relative" }}>{it.title}</h3>
                <p style={{ color: "var(--ink-2)", fontSize: 14.5, marginTop: -4, position: "relative" }}>{it.body}</p>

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

        {/* GIANT accent block — 72% moment */}
        <div className="prob-callout grain" style={{
          marginTop: 32,
          borderRadius: 32,
          padding: "64px 56px",
          position: "relative",
          overflow: "hidden",
          color: "var(--inverse)",
        }}>
          {/* Mesh background layer */}
          <div aria-hidden className="mesh" style={{
            position: "absolute", inset: 0, borderRadius: 32, zIndex: 0,
          }}/>
          {/* Decorative brand circle */}
          <div aria-hidden style={{
            position: "absolute",
            right: -160, top: -160,
            width: 520, height: 520,
            borderRadius: "50%",
            background: "radial-gradient(circle at 30% 30%, oklch(0.78 0.24 142 / 0.6), transparent 70%)",
            zIndex: 0,
            filter: "blur(8px)",
          }}/>

          <div style={{
            position: "relative",
            zIndex: 1,
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: 56,
            alignItems: "center",
          }} className="prob-callout-grid">
            <div style={{
              fontSize: "clamp(120px, 16vw, 240px)",
              fontWeight: 800,
              letterSpacing: "-0.06em",
              lineHeight: 0.85,
              color: "var(--brand)",
              fontFamily: "var(--f-sans)",
              textShadow: "0 8px 40px oklch(0.55 0.20 142 / 0.5)",
            }}>
              <AnimatedNumber value={72}/>%
            </div>
            <div>
              <div style={{
                fontSize: "clamp(22px, 2.2vw, 32px)",
                fontWeight: 700,
                lineHeight: 1.25,
                letterSpacing: "-0.015em",
                color: "var(--inverse)",
                maxWidth: "26ch",
              }}>
                работников в Узбекистане сталкиваются с нехваткой денег{" "}
                <span className="display-serif" style={{ color: "var(--brand)" }}>до зарплаты</span>{" "}
                хотя бы раз в месяц.
              </div>
              <div style={{
                marginTop: 20,
                display: "flex",
                gap: 16,
                alignItems: "center",
                fontSize: 13,
                color: "var(--inverse-2)",
                fontFamily: "var(--f-mono)",
                flexWrap: "wrap",
              }}>
                <span>Источник: Rizq Research · 2025</span>
                <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--inverse-2)" }}/>
                <span>n = 2 408 респондентов</span>
              </div>

              <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Btn kind="brand" href="#solution" withArrow>Как Rizq решает</Btn>
                <Btn kind="ghost" href="#how" style={{ color: "var(--inverse)", borderColor: "var(--inverse)" }}>8 шагов</Btn>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .prob-grid { grid-template-columns: 1fr !important; }
            .prob-callout { padding: 40px 28px !important; }
            .prob-callout-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

/* ============================================================
   SOLUTION
   ============================================================ */
function Solution() {
  const negatives = [
    "Не кредит",
    "Не займ",
    "Без процентов",
    "Без долга",
    "Без скоринга",
  ];

  const benefits = [
    { t: "Только заработанное", b: "Сотрудник может забрать максимум ту сумму, которую уже отработал. Не больше." },
    { t: "Прозрачные правила", b: "Никаких звёздочек, скрытых комиссий и непонятных условий. Всё видно в приложении." },
    { t: "Расчёт в день зарплаты", b: "Когда приходит зарплата, выданное автоматически вычитается. Без головной боли для бухгалтерии." },
    { t: "Halal-совместимо", b: "Структура продукта одобрена шариатским советом. Подходит каждому сотруднику без исключений." },
  ];

  // Auto-cycle highlighted benefit
  const [activeBenefit, setActiveBenefit] = useStateA(0);
  React.useEffect(() => {
    const id = setInterval(() => setActiveBenefit((a) => (a + 1) % benefits.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="solution">
      <div className="container">
        <div className="sec-head" style={{ maxWidth: 820 }}>
          <span className="eyebrow"><span className="dot"/>Решение</span>
          <h2>
            Rizq — это <span style={{ color: "var(--brand-2)" }}>доступ к уже заработанной части зарплаты</span>.
          </h2>
          <p className="lead">
            Мы убираем разрыв между «человек отработал смену» и «деньги пришли на карту». Это не кредит и не заём — это вывод в любой день того, что уже заработано.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          alignItems: "stretch",
        }} className="sol-grid">

          {/* Left — negatives */}
          <div style={{
            background: "var(--bg-deep)",
            color: "var(--inverse)",
            borderRadius: 28,
            padding: 40,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: 420,
            position: "relative",
            overflow: "hidden",
          }}>
            <div aria-hidden className="rizq-solution-mark" style={{ position: "absolute", right: -120, bottom: -120, color: "oklch(0.26 0.06 155)", opacity: 0.7 }}>
              <RizqMark size={420} color="currentColor"/>
            </div>
            <div style={{ position: "relative" }}>
              <div className="eyebrow eyebrow--dark"><span className="dot"/>Что Rizq не делает</div>
              <h3 style={{ marginTop: 18, fontSize: 30, color: "var(--inverse)" }}>
                Мы строго отделены от кредитования.
              </h3>
              <p style={{ marginTop: 14, color: "var(--inverse-2)", maxWidth: "40ch" }}>
                Никаких займов под процент, никаких долговых обязательств. Только то, что человек уже заработал.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 32, position: "relative" }}>
              {negatives.map((n, i) => (
                <div key={n} className="rizq-neg-pill" style={{
                  padding: "10px 16px",
                  borderRadius: 999,
                  border: "1px solid oklch(0.38 0.05 155)",
                  color: "var(--inverse)",
                  fontSize: 14,
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "oklch(0.25 0.04 158)",
                  animation: `rizq-neg-bob 4.5s ease-in-out ${i * 0.5}s infinite`,
                  cursor: "default",
                  transition: "transform .2s, background .2s",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "oklch(0.30 0.06 158)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "oklch(0.25 0.04 158)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <span style={{ color: "var(--brand)", fontSize: 16, fontWeight: 800 }}>×</span> {n}
                </div>
              ))}
            </div>
          </div>

          {/* Right — benefits list with auto-highlight */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {benefits.map((b, i) => {
              const hl = activeBenefit === i;
              return (
                <div key={i}
                  onMouseEnter={() => setActiveBenefit(i)}
                  className="card"
                  style={{
                    padding: 24,
                    display: "grid",
                    gridTemplateColumns: "auto 1fr auto",
                    gap: 18,
                    alignItems: "center",
                    cursor: "pointer",
                    transition: "transform .35s cubic-bezier(.4,.7,.2,1), box-shadow .35s, border-color .35s",
                    transform: hl ? "translateX(6px)" : "translateX(0)",
                    boxShadow: hl ? "var(--sh-glow)" : "var(--sh-soft)",
                    borderColor: hl ? "var(--brand)" : "var(--line)",
                    borderStyle: "solid", borderWidth: 1,
                    position: "relative",
                    overflow: "hidden",
                  }}>
                  {/* progress bar shows auto-cycle */}
                  {hl && (
                    <div aria-hidden style={{
                      position: "absolute", left: 0, bottom: 0,
                      height: 2, width: "100%",
                      background: "var(--brand)",
                      transformOrigin: "left",
                      animation: "rizq-bench-fill 2.6s linear",
                    }}/>
                  )}
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: "var(--brand)", color: "oklch(0.20 0.04 158)",
                    display: "grid", placeItems: "center",
                    transition: "transform .35s",
                    transform: hl ? "scale(1.1) rotate(-6deg)" : "scale(1)",
                  }}><Icon.check size={18}/></div>
                  <div>
                    <h3 style={{ fontSize: 18 }}>{b.t}</h3>
                    <p style={{ marginTop: 6, color: "var(--ink-2)", fontSize: 15 }}>{b.b}</p>
                  </div>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: hl ? "var(--brand)" : "var(--line)",
                    transition: "background .35s",
                    boxShadow: hl ? "0 0 0 4px oklch(0.78 0.24 142 / 0.2)" : "none",
                  }}/>
                </div>
              );
            })}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .sol-grid { grid-template-columns: 1fr !important; }
          }
          @keyframes rizq-neg-bob {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(-3px); }
          }
            .rizq-neg-pill {
              /* keyframe handled inline per pill so delays compose; this is fallback */
            }
          .rizq-solution-mark {
            animation: rizq-solution-spin 40s linear infinite;
            transform-origin: center;
          }
          @keyframes rizq-solution-spin {
            from { transform: rotate(0deg); } to { transform: rotate(360deg); }
          }
          @keyframes rizq-bench-fill {
            from { transform: scaleX(0); }
            to   { transform: scaleX(1); }
          }
          @media (prefers-reduced-motion: reduce) {
            .rizq-neg-pill, .rizq-solution-mark { animation: none !important; }
          }
        `}</style>
      </div>
    </section>
  );
}

Object.assign(window, { Header, Hero, Problem, Solution });
