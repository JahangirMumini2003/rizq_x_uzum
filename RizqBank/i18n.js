/* i18n.js — Locale engine + translation dictionary for Rizq (RU base → EN, UZ-Latin) */
/* Strategy: DOM TreeWalker re-translates text & attributes when locale changes.
   Text node originals are cached in a WeakMap; MutationObserver re-runs when React replaces DOM. */
(function () {
  const NORM = (s) => String(s).replace(/\s+/g, " ").trim();
  const ATTRS = ["placeholder", "title", "aria-label", "alt"];

  /* ============================================================
     DICTIONARY  —  RU (source) → EN / UZ
     ============================================================ */
  const EN = {
    /* nav / header / footer */
    "Подключить компанию": "Connect company",
    "Как работает": "How it works",
    "Проблема": "Problem",
    "Решение": "Solution",
    "Выгода": "Benefits",
    "Банк": "Bank",
    "Halal": "Halal",
    "Интеграции": "Integrations",
    "FAQ": "FAQ",
    "На главную": "Home",
    "Bank Deck": "Bank Deck",
    "Confidential": "Confidential",
    "Контакты": "Contacts",
    "Компания": "Company",
    "Продукт": "Product",
    "Кейсы": "Cases",
    "Банк-партнёр": "Banking partner",
    "Запрос к банку": "Ask the bank",

    /* hero — landing */
    "Не жди зарплаты —": "Don't wait for payday —",
    "забирай": "take",
    "заработанное": "what you've earned",
    "в любой день —": "any day —",
    "сегодня": "today",
    "завтра": "tomorrow",
    "в пятницу": "this Friday",
    "прямо сейчас": "right now",
    "Выплата за 1 мин": "Paid in 1 min",
    "через банк-партнёр": "via banking partner",
    "Не кредит": "Not a loan",
    "только заработанная сумма": "only what you've earned",
    "Комиссия за вывод · 2,5%": "Withdrawal fee · 2.5%",
    "фиксированная плата": "fixed service fee",
    "активных сотрудников": "active employees",

    /* problem */
    "Зарплата платится 1–2 раза в месяц — а деньги нужны каждый день.": "Salary lands 1–2× a month — but money is needed every day.",
    "Между «деньги заработаны» и «деньги пришли на карту» проходит до 30 дней. За это время сотрудник успевает влезть в долги, занять у коллег, взять микрозайм под 60%+ годовых.": "Up to 30 days pass between 'money earned' and 'money on the card'. In that window employees fall into debt, borrow from colleagues, take microloans at 60%+ APR.",
    "работников в Узбекистане сталкиваются с нехваткой денег": "of workers in Uzbekistan run short on cash",
    "до зарплаты": "before payday",
    "хотя бы раз в месяц.": "at least once a month.",
    "Источник: Rizq Research · 2025": "Source: Rizq Research · 2025",
    "n = 2 408 респондентов": "n = 2,408 respondents",
    "Как Rizq решает": "How Rizq solves it",
    "8 шагов": "8 steps",

    /* solution */
    "Rizq — это": "Rizq is",
    "доступ к уже заработанной части зарплаты": "access to the already-earned portion of your salary",
    "Что Rizq не делает": "What Rizq does NOT do",
    "Мы строго отделены от кредитования.": "We are strictly separate from lending.",

    /* how it works (7 steps) */
    "Семь шагов — каждый показан реальным интерфейсом.": "Seven steps — each shown as a real interface.",
    "Rizq встраивается в существующие процессы payroll. Не нужно менять HR-систему, банковский процессинг или способ выплаты зарплаты — мы работаем поверх.": "Rizq plugs into your existing payroll processes. No need to change the HR system, bank processing, or how salaries are paid — we work on top.",
    "Компания подключается к Rizq": "Company connects to Rizq",
    "Подписываете соглашение и получаете доступ к админ-кабинету. Запуск занимает 1–2 рабочих дня.": "Sign the agreement and get access to the admin console. Launch takes 1–2 business days.",
    "Интеграция с payroll / 1С / HRM": "Integration with payroll / 1C / HRM",
    "Готовые коннекторы к 1С, SAP, BAS, Bitrix24 и табелям. Можно через выгрузку CSV — если IT-команды нет.": "Ready connectors for 1C, SAP, BAS, Bitrix24 and timesheets. CSV upload also works — if you don't have an IT team.",
    "Считаем заработанную сумму": "We calculate the earned amount",
    "Сверяем табель — приходы, уходы, отпуска, больничные — и в реальном времени считаем заработанное по ставке и графику.": "We reconcile timesheets — clock-ins, clock-outs, vacations, sick days — and compute the earned amount by rate and schedule, in real time.",
    "Сотрудник видит баланс": "Employee sees their balance",
    "В приложении видно, сколько дней отработано (например 17 из 30) и сколько это в деньгах — в реальном времени.": "The app shows days worked (e.g. 17 of 30) and the cash equivalent — in real time.",
    "Сотрудник запрашивает выплату, мы берём комиссию": "Employee requests a payout, we charge a fee",
    "Один тап в приложении: сумма в пределах доступного. Сервисная плата ujra — фиксированные 2,5% от суммы, не процент и не зависит от срока.": "One tap in the app: amount within the available limit. Service fee (ujra) is a fixed 2.5% — not interest, not time-dependent.",
    "Выплата через банк-партнёр": "Payout via banking partner",
    "Деньги переводятся на карту сотрудника через лицензированный банк. Обычно за 1–5 минут.": "Funds are transferred to the employee's card via a licensed bank. Usually within 1–5 minutes.",
    "Компания возмещает банку — автоматически через ERP": "Company reimburses the bank — automatically via ERP",
    "В день зарплаты компания перечисляет банку ту сумму, которую сотрудники забрали через Rizq. Проводки появляются в 1С/SAP автоматически.": "On payday, the company transfers to the bank what employees withdrew through Rizq. Postings appear in 1C/SAP automatically.",

    /* benefits */
    "Почему это выгодно": "Why it pays off",
    "Польза для всех — и для бизнеса, и для людей.": "Wins for everyone — business and people alike.",
    "Для работодателя": "For employers",
    "Для сотрудника": "For employees",
    "Ниже текучка": "Lower turnover",
    "Сильнее HR-бренд": "Stronger HR brand",
    "Меньше зависимость от МФО": "Less reliance on microloans",
    "Подключение бесплатно": "Free to connect",
    "Нулевая нагрузка на HR": "Zero load on HR",
    "Подходит любой компании": "Fits any company",
    "Деньги в любой момент": "Cash whenever you need it",
    "Только 2,5% за вывод": "Only 2.5% per withdrawal",
    "Меньше стресса": "Less stress",
    "Прозрачно и понятно": "Transparent and simple",
    "Чувство контроля": "Sense of control",

    /* bank section */
    "Деньги идут через": "Money flows through",
    "лицензированный банк": "a licensed bank",
    ", не через работодателя.": ", not through the employer.",
    "Rizq — технологическая платформа. Все переводы — обычные банковские, через партнёра с лицензией ЦБ Узбекистана.": "Rizq is a tech platform. All transfers are ordinary banking transfers via a Central Bank of Uzbekistan-licensed partner.",
    "Компании не нужно держать деньги на счёте Rizq": "Companies don't need to keep money on a Rizq account",
    "Сотрудник получает обычный перевод на карту": "Employee receives an ordinary card transfer",
    "Работает поверх любого зарплатного проекта": "Works on top of any payroll project",
    "В день зарплаты": "On payday",
    "Компания возвращает банку ровно ту сумму, что забрали сотрудники.": "The company returns to the bank exactly what employees withdrew.",
    "передаёт табель": "sends timesheet",
    "считает доступное": "computes available",
    "переводит на карту": "transfers to card",
    "получает деньги": "receives funds",
    "Сотрудник": "Employee",

    /* halal */
    "Halal · Sharia compliant": "Halal · Sharia compliant",
    "Без процентов. Без долга.": "No interest. No debt.",
    "Без сомнений.": "No doubt.",
    "Sharia": "Sharia",
    "Compliant": "Compliant",
    "Шариатский совет": "Sharia board",

    /* connect */
    "Подключение": "Get started",
    "за два рабочих дня.": "in two business days.",
    "Заполните короткую форму — менеджер свяжется в течение 1 рабочего часа, проведёт демо и предложит план запуска.": "Fill in the short form — a manager will reach out within 1 business hour, run a demo and propose a rollout plan.",
    "20-минутное демо для HR и финансового директора": "20-min demo for HR and CFO",
    "Расчёт ROI на ваших цифрах текучки и найма": "ROI on your turnover & hiring numbers",
    "Пилот на одно подразделение — без обязательств": "Pilot on a single team — no obligations",
    "Имя": "First name",
    "Фамилия": "Last name",
    "Должность": "Job title",
    "Сотрудников": "Headcount",
    "Рабочая почта": "Work email",
    "Телефон": "Phone",
    "Получить демо": "Book a demo",
    "Отправляя форму, вы соглашаетесь с обработкой персональных данных.": "By submitting, you agree to the processing of personal data.",
    "ОТВЕТИМ ЗА ЧАС": "REPLY WITHIN AN HOUR",
    "Феруза": "Feruza",
    "Алиева": "Alieva",
    "ООО «Машина»": "Mashina LLC",
    "HR-директор": "HR Director",
    "500–1000": "500–1000",

    /* bank deck — section kickers */
    "BANK PROPOSAL": "BANK PROPOSAL",
    "Узбекистан · 2026": "Uzbekistan · 2026",
    "Презентация для банков-партнёров: модель, юнит-экономика, интеграция.": "Deck for banking partners: model, unit economics, integration.",
    "Партнёрство": "Partnership",
    "Банкам": "For banks",
    "Что получает банк": "What the bank gets",
    "Юнит-экономика": "Unit economics",
    "Шариатский комплаенс": "Sharia compliance",
    "Выручка 12 месяцев": "Revenue, 12 months",
    "Рынок": "Market",
    "Кейс": "Case study",
    "Что Rizq берёт на себя": "What Rizq takes on",
    "Участники": "Participants",
    "Команда": "Team",
    "Дорожная карта": "Roadmap",
    "GTM": "GTM",
    "Финал": "Final",

    /* hero — bank deck */
    "Rizq — сервис": "Rizq — a service",
    "мгновенных": "of instant",
    "выплат зарплат": "salary payouts",
    "Первый": "The first",
    "halal EWA-сервис": "halal EWA service",
    "в Узбекистане.": "in Uzbekistan.",
    "Сотрудники получают доступ к уже заработанным деньгам. Без кредита, без процента. Банк финансирует и зарабатывает.": "Employees access already-earned money. No loan, no interest. The bank funds and earns.",
    "MVP": "MVP",
    "приложение + ЛК готовы": "app + admin ready",
    "пилот · NDA компания": "pilot · NDA company",
    "партнёр · в процессе": "partner · in progress",
    "ujra · нет риба": "ujra · no riba",

    /* problem — bank deck */
    "Зарплата раз в месяц. Расходы — каждый день.": "Salary once a month. Expenses — every day.",
    "Кредиты под 20–30% годовых": "Loans at 20–30% APR",
    "Кредит — это барьеры": "A loan means barriers",
    "Ручные авансы": "Manual advances",
    "Риба запрещена": "Riba is forbidden",
    "Рабочая сила Узбекистана": "Uzbekistan workforce",
    "Ставки банков по потреб. кредитам": "Bank consumer-loan rates",
    "EWA-сервисов в стране": "EWA services in the country",
    "Доля мусульманского населения": "Muslim share of population",

    /* solution — bank deck */
    "От подключения до возврата.": "From onboarding to reimbursement.",
    "Каждый этап прозрачен. Банк финансирует. Работодатель возвращает. Сотрудник платит только фиксированную комиссию (ujra).": "Every stage is transparent. Bank funds. Employer reimburses. Employee pays only a fixed fee (ujra).",
    "Подключаем компанию": "We onboard the company",
    "Загружаем сотрудников · Синхронизация 1С": "Upload employees · 1C sync",
    "Данные сотрудников → банку. Каждый = новый клиент.": "Employee data → bank. Each = new client.",
    "Считаем заработанное": "We calculate earned amount",
    "Сотрудник выводит — только на карту банка": "Employee withdraws — bank card only",
    "Банк финансирует перевод": "Bank funds the transfer",
    "Работодатель возвращает": "Employer reimburses",
    "Банк · открытие счетов": "Bank · opening accounts",
    "Новые клиенты": "New clients",
    "Всего за 30 дней": "Last 30 days",

    /* players */
    "Четыре роли. Все в выигрыше.": "Four roles. Everyone wins.",
    "В классической схеме EWA кто-то проигрывает. У нас — никто. Все четыре стороны получают конкретную выгоду.": "In classic EWA setups someone loses. Not here — every one of the four parties wins concretely.",
    "Платформа": "Platform",
    "Финансирует": "Funds",
    "Подтверждает": "Verifies",
    "Получает": "Receives",
    "Работодатель": "Employer",
    "Каждый из четырёх участников получает прямую выгоду.": "Each of the four participants gets direct benefit.",
    "Rizq зарабатывает на комиссии": "Rizq earns on fees",
    "Банк зарабатывает + получает 100K клиентов": "Bank earns + gains 100K clients",
    "Работодатель снижает текучку бесплатно": "Employer cuts turnover for free",
    "Сотрудник получает свои деньги без кредита": "Employee gets their own money — no loan",

    /* what rizq takes on */
    "Банк просто получает клиентов и доход.": "The bank simply gets clients and revenue.",
    "Всю работу делаем мы.": "We do all the work.",
    "От поиска компаний до шариатского ревью — операционный цикл, продукт, риск, комплаенс и маркетинг на стороне Rizq. Банк финансирует выплаты и получает 7 источников дохода.": "From finding companies to Sharia review — operations, product, risk, compliance and marketing all sit on Rizq. The bank funds payouts and gets 7 revenue streams.",
    "Банк делает": "Bank does",
    "Финансирует выплаты сотрудникам": "Funds employee payouts",
    "Rizq делает": "Rizq does",
    "Всё остальное — продукт, ops, риск, комплаенс": "Everything else — product, ops, risk, compliance",
    "Находим компании": "We find companies",
    "Onboarding & KYB": "Onboarding & KYB",
    "Интеграция с ERP": "ERP integration",
    "Технологическая платформа": "Tech platform",
    "Расчёт заработанного": "Earned-amount calculation",
    "Приводим клиентов банку": "We bring clients to the bank",
    "Гарантия возврата · NPL = 0": "Repayment guarantee · NPL = 0",
    "Реестр и удержания": "Register & deductions",
    "Усиливаем Halal-окно банка": "We power the bank's Halal window",
    "Бренд и маркетинг": "Brand & marketing",
    "Поддержка и операции": "Support & ops",

    /* bank — what bank gets */
    "Все выгоды банка.": "All upside for the bank.",
    "0 риска.": "Zero risk.",
    "Шесть прямых источников дохода + три стратегических преимущества. Все вместе — без CAC, без NPL, без операционной нагрузки.": "Six direct revenue streams + three strategic advantages. All together — no CAC, no NPL, no operational load.",
    "Доходы": "Revenue",
    "Шесть источников. Все независимые.": "Six streams. All independent.",
    "Стратегия · бренд · позиционирование": "Strategy · brand · positioning",
    "Три преимущества за пределами выручки.": "Three advantages beyond revenue.",
    "Новые клиенты — бесплатно": "New clients — free",
    "Зарплатные проекты": "Payroll projects",
    "Прямая комиссия": "Direct commission",
    "Страховые депозиты": "Insurance deposits",
    "Interchange с карт": "Card interchange",
    "Cross-sell продуктов": "Product cross-sell",
    "Усиление исламского окна": "Boost to the Islamic window",
    "Бренд и инновации": "Brand & innovation",
    "Конкурентное преимущество": "Competitive advantage",
    "клиентов / год": "clients / year",
    "с транзакции": "per transaction",
    "ФОТ на депозите": "of payroll on deposit",
    "клиентов с картой": "of clients hold a card",
    "категорий продуктов": "product categories",
    "Halal-флагман": "Halal flagship",
    "Fintech-DNA": "Fintech DNA",
    "First-mover moat": "First-mover moat",
    "Невозвратов нет.": "No defaults.",
    "Возврат гарантирован работодателем через удержание из зарплаты. Не кредит населению — payroll-backed операция.": "Repayment is guaranteed by the employer via salary deduction. Not consumer credit — a payroll-backed operation.",
    "Клиенты бесплатные.": "Clients are free.",
    "Не реклама, не таргет. Клиенты приходят через работодателя — сразу с активной картой и счётом.": "No ads, no targeting. Clients arrive through their employer — already with an active card and account.",

    /* unit economics */
    "Делится": "Split",
    "50/50.": "50/50.",
    "Комиссия делится пополам: банк и Rizq. Ujra — фиксированная плата за сервис, не процент.": "The fee is split evenly: bank and Rizq. Ujra is a fixed service fee — not interest.",
    "На одну транзакцию": "Per transaction",
    "Средний чек": "Average ticket",
    "Комиссия 2.5%": "Fee 2.5%",
    "Доля банка (50%)": "Bank share (50%)",
    "Доля Rizq (50%)": "Rizq share (50%)",
    "Затраты на транзакцию": "Cost per transaction",
    "Чистая маржа банка": "Bank net margin",
    "Доход банка по масштабу (только прямая комиссия)": "Bank income at scale (direct fee only)",
    "Пользователей": "Users",
    "Выводов/мес": "Withdrawals/mo",
    "Доход банка/мес": "Bank income/mo",
    "Без учёта зарплатных проектов, депозитов и cross-sell. На полной экосистеме доходы кратно выше.": "Excludes payroll projects, deposits and cross-sell. On the full ecosystem, returns are several times higher.",

    /* revenue 12 mo */
    "Ожидаемая выручка.": "Expected revenue.",
    "Комиссия делится 50/50. И Rizq, и банк получают по $1.55 с каждого вывода. 40% зарегистрированных выводят ежемесячно. Ниже — помесячная разбивка за 12 месяцев.": "Fee splits 50/50. Both Rizq and bank earn $1.55 per withdrawal. 40% of registered users withdraw monthly. Below — month-by-month breakdown for 12 months.",
    "Доход банка по месяцам": "Bank income by month",
    "$ на M12": "$ at M12",
    "Помесячная разбивка": "Month-by-month breakdown",
    "Мес": "Mo",
    "Зарег.": "Reg.",
    "Плат. (40%)": "Pay (40%)",
    "Rizq": "Rizq",
    "Суммарно за 12 мес каждому: ~$381K": "Total over 12 mo, each: ~$381K",
    "Как считается": "How it adds up",
    "Платящих от зарег.": "Paying / registered",
    "Эфф. доход / зарег. / мес": "Eff. income / reg. / mo",
    "Пайплайн компаний": "Company pipeline",
    "Ритейл · HoReCa · FMCG · Логистика · Строительство · IT. Для 120K сотрудников при среднем штате 100 → ~1 200 компаний за год. Канал: банк-партнёр + прямые B2B-продажи.": "Retail · HoReCa · FMCG · Logistics · Construction · IT. For 120K employees with average headcount 100 → ~1,200 companies in a year. Channel: bank partner + direct B2B sales.",

    /* market */
    "Узбекистан. 14M+ рабочая сила.": "Uzbekistan. 14M+ workforce.",
    "Большой рынок, ноль конкурентов, нулевое проникновение EWA. Окно для первого игрока с готовой инфраструктурой.": "Large market, zero competitors, zero EWA penetration. A window for the first mover with ready infrastructure.",

    /* case */
    "NDA компания — реальный пилот.": "NDA company — real pilot.",
    "Сеть товаров для дома. 200+ сотрудников. Пилот 2 месяца. Подтверждённые результаты. Название не раскрывается по условиям NDA.": "Home-goods retail chain. 200+ employees. 2-month pilot. Confirmed results. Name not disclosed under NDA.",
    "Интеграция": "Integration",
    "Что произошло за 2 месяца": "What happened in 2 months",
    "NDA компания": "NDA company",

    /* ask */
    "Что нам нужно от вас.": "What we need from you.",
    "Всё остальное — мы.": "Everything else is on us.",

    /* generic chips / tags */
    "Договор": "Contract",
    "Авто-синхронизация": "Auto-sync",
    "1С": "1C",
    "CSV/XLSX": "CSV/XLSX",
    "Real-time": "Real-time",
    "Лимит 70%": "70% limit",
    "Авто": "Auto",
    "Через ERP": "Via ERP",
    "Payroll-backed": "Payroll-backed",
    "NPL = 0": "NPL = 0",
    "Депозит 17.5% ФОТ": "Deposit 17.5% payroll",
    "KYB": "KYB",
    "1–3 дня": "1–3 days",
    "~5 мин": "~5 min",
    "ujra 2.5%": "ujra 2.5%",
  };

  const UZ = {
    /* nav / header */
    "Подключить компанию": "Kompaniyani ulang",
    "Как работает": "Qanday ishlaydi",
    "Проблема": "Muammo",
    "Решение": "Yechim",
    "Выгода": "Foyda",
    "Банк": "Bank",
    "Halal": "Halol",
    "Интеграции": "Integratsiyalar",
    "FAQ": "Savollar",
    "На главную": "Bosh sahifa",
    "Bank Deck": "Bank uchun",
    "Confidential": "Maxfiy",
    "Контакты": "Kontaktlar",
    "Компания": "Kompaniya",
    "Продукт": "Mahsulot",
    "Кейсы": "Keyslar",
    "Банк-партнёр": "Hamkor bank",
    "Запрос к банку": "Bankga soʻrov",

    /* hero */
    "Не жди зарплаты —": "Maoshni kutmang —",
    "забирай": "oling",
    "заработанное": "ishlab topganingizni",
    "в любой день —": "istalgan kuni —",
    "сегодня": "bugun",
    "завтра": "ertaga",
    "в пятницу": "juma kuni",
    "прямо сейчас": "hozir",
    "Выплата за 1 мин": "1 daqiqada toʻlov",
    "через банк-партнёр": "hamkor bank orqali",
    "Не кредит": "Bu kredit emas",
    "только заработанная сумма": "faqat ishlab topilgan summa",
    "Комиссия за вывод · 2,5%": "Yechib olish komissiyasi · 2,5%",
    "фиксированная плата": "qatʼiy xizmat haqi",
    "активных сотрудников": "faol xodimlar",

    /* problem */
    "Зарплата платится 1–2 раза в месяц — а деньги нужны каждый день.": "Maosh oyiga 1–2 marta beriladi — pul esa har kuni kerak.",
    "Между «деньги заработаны» и «деньги пришли на карту» проходит до 30 дней. За это время сотрудник успевает влезть в долги, занять у коллег, взять микрозайм под 60%+ годовых.": "«Ishlab topildi» va «kartaga keldi» orasida 30 kungacha vaqt oʻtadi. Bu davrda xodim qarzga kiradi, hamkasblardan oladi, 60%+ stavka bilan mikrozayom oladi.",
    "работников в Узбекистане сталкиваются с нехваткой денег": "Oʻzbekistondagi xodimlar pul yetishmasligiga duch keladi",
    "до зарплаты": "maosh kungacha",
    "хотя бы раз в месяц.": "oyda kamida bir marta.",
    "Источник: Rizq Research · 2025": "Manba: Rizq Research · 2025",
    "n = 2 408 респондентов": "n = 2 408 respondent",
    "Как Rizq решает": "Rizq qanday hal qiladi",
    "8 шагов": "8 qadam",

    /* solution */
    "Rizq — это": "Rizq —",
    "доступ к уже заработанной части зарплаты": "allaqachon ishlab topilgan maoshga kirish",
    "Что Rizq не делает": "Rizq nima qilmaydi",
    "Мы строго отделены от кредитования.": "Biz kreditdan qatʼiy ajratilganmiz.",

    /* how it works */
    "Семь шагов — каждый показан реальным интерфейсом.": "Yetti qadam — har biri haqiqiy interfeys bilan.",
    "Rizq встраивается в существующие процессы payroll. Не нужно менять HR-систему, банковский процессинг или способ выплаты зарплаты — мы работаем поверх.": "Rizq mavjud payroll jarayonlariga oʻrnatiladi. HR-tizimni, bank protsessingini yoki maosh berish usulini oʻzgartirish shart emas — biz tepasidan ishlaymiz.",
    "Компания подключается к Rizq": "Kompaniya Rizq'ga ulanadi",
    "Подписываете соглашение и получаете доступ к админ-кабинету. Запуск занимает 1–2 рабочих дня.": "Shartnomani imzolaysiz va admin kabinetga kirasiz. Ishga tushirish 1–2 ish kunini oladi.",
    "Интеграция с payroll / 1С / HRM": "Payroll / 1C / HRM bilan integratsiya",
    "Готовые коннекторы к 1С, SAP, BAS, Bitrix24 и табелям. Можно через выгрузку CSV — если IT-команды нет.": "1C, SAP, BAS, Bitrix24 va tabel uchun tayyor konnektorlar. IT jamoasi boʻlmasa — CSV orqali ham mumkin.",
    "Считаем заработанную сумму": "Ishlab topilgan summani hisoblaymiz",
    "Сверяем табель — приходы, уходы, отпуска, больничные — и в реальном времени считаем заработанное по ставке и графику.": "Tabelni solishtiramiz — kelish, ketish, taʼtil, kasallik — va stavka hamda jadval boʻyicha real vaqtda ishlab topilganni hisoblaymiz.",
    "Сотрудник видит баланс": "Xodim balansni koʻradi",
    "В приложении видно, сколько дней отработано (например 17 из 30) и сколько это в деньгах — в реальном времени.": "Ilovada ishlangan kunlar (masalan, 30 dan 17) va bu pul ekvivalenti real vaqtda koʻrinadi.",
    "Сотрудник запрашивает выплату, мы берём комиссию": "Xodim toʻlovni soʻraydi, biz komissiya olamiz",
    "Один тап в приложении: сумма в пределах доступного. Сервисная плата ujra — фиксированные 2,5% от суммы, не процент и не зависит от срока.": "Ilovada bir tap: summa mavjud limit ichida. Ujra xizmat haqi — qatʼiy 2,5%, foiz emas, muddatga bogʻliq emas.",
    "Выплата через банк-партнёр": "Toʻlov hamkor bank orqali",
    "Деньги переводятся на карту сотрудника через лицензированный банк. Обычно за 1–5 минут.": "Pul litsenziyalangan bank orqali xodim kartasiga oʻtkaziladi. Odatda 1–5 daqiqada.",
    "Компания возмещает банку — автоматически через ERP": "Kompaniya bankka qaytaradi — ERP orqali avtomatik",
    "В день зарплаты компания перечисляет банку ту сумму, которую сотрудники забрали через Rizq. Проводки появляются в 1С/SAP автоматически.": "Maosh kunida kompaniya bankka xodimlar Rizq orqali olgan summani oʻtkazadi. Provodkalar 1C/SAP'da avtomatik paydo boʻladi.",

    /* benefits */
    "Почему это выгодно": "Nima uchun foydali",
    "Польза для всех — и для бизнеса, и для людей.": "Hammasiga foyda — biznes uchun ham, odamlar uchun ham.",
    "Для работодателя": "Ish beruvchi uchun",
    "Для сотрудника": "Xodim uchun",
    "Ниже текучка": "Past kadrlar oqimi",
    "Сильнее HR-бренд": "Kuchli HR-brend",
    "Меньше зависимость от МФО": "MFO'ga kamroq bogʻliqlik",
    "Подключение бесплатно": "Ulanish bepul",
    "Нулевая нагрузка на HR": "HR'ga yuk yoʻq",
    "Подходит любой компании": "Har qanday kompaniyaga mos",
    "Деньги в любой момент": "Pul har qanday vaqtda",
    "Только 2,5% за вывод": "Yechib olish uchun atigi 2,5%",
    "Меньше стресса": "Kamroq stress",
    "Прозрачно и понятно": "Shaffof va tushunarli",
    "Чувство контроля": "Nazorat hissi",

    /* bank */
    "Деньги идут через": "Pul orqali",
    "лицензированный банк": "litsenziyalangan bank",
    ", не через работодателя.": " yuboriladi, ish beruvchi orqali emas.",
    "Rizq — технологическая платформа. Все переводы — обычные банковские, через партнёра с лицензией ЦБ Узбекистана.": "Rizq — texnologik platforma. Barcha oʻtkazmalar — oddiy bank operatsiyalari, Oʻzbekiston Markaziy bank litsenziyali hamkor orqali.",
    "Компании не нужно держать деньги на счёте Rizq": "Kompaniya Rizq hisobida pul saqlashi shart emas",
    "Сотрудник получает обычный перевод на карту": "Xodim odatdagi kartaga oʻtkazma oladi",
    "Работает поверх любого зарплатного проекта": "Har qanday maosh loyihasi tepasida ishlaydi",
    "В день зарплаты": "Maosh kunida",
    "Компания возвращает банку ровно ту сумму, что забрали сотрудники.": "Kompaniya bankka xodimlar olgan summani aniq qaytaradi.",
    "передаёт табель": "tabelni yuboradi",
    "считает доступное": "mavjudni hisoblaydi",
    "переводит на карту": "kartaga oʻtkazadi",
    "получает деньги": "pulni oladi",
    "Сотрудник": "Xodim",

    /* halal */
    "Halal · Sharia compliant": "Halol · Shariatga mos",
    "Без процентов. Без долга.": "Foizsiz. Qarzsiz.",
    "Без сомнений.": "Shubhasiz.",
    "Sharia": "Shariat",
    "Compliant": "Mos",
    "Шариатский совет": "Shariat kengashi",

    /* connect */
    "Подключение": "Ulanish",
    "за два рабочих дня.": "ikki ish kunida.",
    "Заполните короткую форму — менеджер свяжется в течение 1 рабочего часа, проведёт демо и предложит план запуска.": "Qisqa anketani toʻldiring — menejer 1 ish soati ichida bogʻlanadi, demo oʻtkazadi va ishga tushirish rejasini taklif qiladi.",
    "20-минутное демо для HR и финансового директора": "HR va moliya direktori uchun 20-daqiqalik demo",
    "Расчёт ROI на ваших цифрах текучки и найма": "Sizning kadrlar oqimi va yollash raqamlaringizda ROI",
    "Пилот на одно подразделение — без обязательств": "Bir boʻlim uchun pilot — majburiyatsiz",
    "Имя": "Ism",
    "Фамилия": "Familiya",
    "Должность": "Lavozim",
    "Сотрудников": "Xodimlar soni",
    "Рабочая почта": "Ish elektron pochtasi",
    "Телефон": "Telefon",
    "Получить демо": "Demo olish",
    "Отправляя форму, вы соглашаетесь с обработкой персональных данных.": "Anketani yuborib, shaxsiy maʼlumotlarni qayta ishlashga rozilik berasiz.",
    "ОТВЕТИМ ЗА ЧАС": "BIR SOATDA JAVOB",
    "Феруза": "Feruza",
    "Алиева": "Aliyeva",
    "ООО «Машина»": "Mashina MChJ",
    "HR-директор": "HR-direktor",
    "500–1000": "500–1000",

    /* bank deck */
    "BANK PROPOSAL": "BANK TAKLIFI",
    "Узбекистан · 2026": "Oʻzbekiston · 2026",
    "Презентация для банков-партнёров: модель, юнит-экономика, интеграция.": "Hamkor banklar uchun taqdimot: model, yunit-iqtisodiyot, integratsiya.",
    "Партнёрство": "Hamkorlik",
    "Банкам": "Banklarga",
    "Что получает банк": "Bank nimani oladi",
    "Юнит-экономика": "Yunit-iqtisodiyot",
    "Шариатский комплаенс": "Shariat komplayensi",
    "Выручка 12 месяцев": "12 oylik daromad",
    "Рынок": "Bozor",
    "Кейс": "Keys",
    "Что Rizq берёт на себя": "Rizq nimani oʻz zimmasiga oladi",
    "Участники": "Ishtirokchilar",
    "Команда": "Jamoa",
    "Дорожная карта": "Yoʻl xaritasi",
    "GTM": "GTM",
    "Финал": "Yakuniy",

    /* hero — bank deck */
    "Rizq — сервис": "Rizq —",
    "мгновенных": "tezkor",
    "выплат зарплат": "maosh toʻlovlari xizmati",
    "Первый": "Birinchi",
    "halal EWA-сервис": "halol EWA-xizmati",
    "в Узбекистане.": "Oʻzbekistonda.",
    "Сотрудники получают доступ к уже заработанным деньгам. Без кредита, без процента. Банк финансирует и зарабатывает.": "Xodimlar allaqachon ishlab topilgan pulga kirish oladi. Kreditsiz, foizsiz. Bank moliyalashtiradi va daromad oladi.",
    "MVP": "MVP",
    "приложение + ЛК готовы": "ilova + kabinet tayyor",
    "пилот · NDA компания": "pilot · NDA kompaniya",
    "партнёр · в процессе": "hamkor · jarayonda",
    "ujra · нет риба": "ujra · ribosiz",

    /* problem — bank deck */
    "Зарплата раз в месяц. Расходы — каждый день.": "Maosh oyda bir. Xarajatlar — har kuni.",
    "Кредиты под 20–30% годовых": "20–30% stavkali kreditlar",
    "Кредит — это барьеры": "Kredit — bu toʻsiqlar",
    "Ручные авансы": "Qoʻlda avanslar",
    "Риба запрещена": "Ribo taqiqlangan",
    "Рабочая сила Узбекистана": "Oʻzbekiston ishchi kuchi",
    "Ставки банков по потреб. кредитам": "Iste'mol kreditlari stavkasi",
    "EWA-сервисов в стране": "Mamlakatdagi EWA xizmatlari",
    "Доля мусульманского населения": "Musulmon aholi ulushi",

    /* solution */
    "От подключения до возврата.": "Ulanishdan qaytarishgacha.",
    "Каждый этап прозрачен. Банк финансирует. Работодатель возвращает. Сотрудник платит только фиксированную комиссию (ujra).": "Har bir bosqich shaffof. Bank moliyalashtiradi. Ish beruvchi qaytaradi. Xodim faqat qatʼiy komissiya (ujra) toʻlaydi.",
    "Подключаем компанию": "Kompaniyani ulaymiz",
    "Загружаем сотрудников · Синхронизация 1С": "Xodimlarni yuklash · 1C sinxronizatsiyasi",
    "Данные сотрудников → банку. Каждый = новый клиент.": "Xodimlar maʼlumotlari → bankka. Har biri = yangi mijoz.",
    "Считаем заработанное": "Ishlab topilganni hisoblaymiz",
    "Сотрудник выводит — только на карту банка": "Xodim faqat bank kartasiga yechib oladi",
    "Банк финансирует перевод": "Bank oʻtkazmani moliyalashtiradi",
    "Работодатель возвращает": "Ish beruvchi qaytaradi",
    "Банк · открытие счетов": "Bank · hisob ochish",
    "Новые клиенты": "Yangi mijozlar",
    "Всего за 30 дней": "30 kun davomida",

    /* players */
    "Четыре роли. Все в выигрыше.": "Toʻrt rol. Hammasi yutadi.",
    "В классической схеме EWA кто-то проигрывает. У нас — никто. Все четыре стороны получают конкретную выгоду.": "Klassik EWA modelida kimdir yutqazadi. Bizda — hech kim. Toʻrt tomon ham aniq foyda oladi.",
    "Платформа": "Platforma",
    "Финансирует": "Moliyalashtiradi",
    "Подтверждает": "Tasdiqlaydi",
    "Получает": "Oladi",
    "Работодатель": "Ish beruvchi",
    "Каждый из четырёх участников получает прямую выгоду.": "Toʻrt ishtirokchidan har biri toʻgʻridan foyda oladi.",
    "Rizq зарабатывает на комиссии": "Rizq komissiyada daromad oladi",
    "Банк зарабатывает + получает 100K клиентов": "Bank daromad + 100K mijoz oladi",
    "Работодатель снижает текучку бесплатно": "Ish beruvchi kadrlar oqimini bepul kamaytiradi",
    "Сотрудник получает свои деньги без кредита": "Xodim oʻz pulini kreditsiz oladi",

    /* what rizq takes on */
    "Банк просто получает клиентов и доход.": "Bank shunchaki mijoz va daromad oladi.",
    "Всю работу делаем мы.": "Barcha ishni biz qilamiz.",
    "От поиска компаний до шариатского ревью — операционный цикл, продукт, риск, комплаенс и маркетинг на стороне Rizq. Банк финансирует выплаты и получает 7 источников дохода.": "Kompaniyalarni qidirishdan tortib shariat reviewgacha — operatsion sikl, mahsulot, risk, komplayens va marketing Rizq tomonida. Bank toʻlovlarni moliyalashtiradi va 7 ta daromad manbasini oladi.",
    "Банк делает": "Bank qiladi",
    "Финансирует выплаты сотрудникам": "Xodimlarga toʻlovlarni moliyalashtiradi",
    "Rizq делает": "Rizq qiladi",
    "Всё остальное — продукт, ops, риск, комплаенс": "Qolganlari — mahsulot, ops, risk, komplayens",
    "Находим компании": "Kompaniyalarni topamiz",
    "Onboarding & KYB": "Onboarding va KYB",
    "Интеграция с ERP": "ERP bilan integratsiya",
    "Технологическая платформа": "Texnologik platforma",
    "Расчёт заработанного": "Ishlab topilganni hisoblash",
    "Приводим клиентов банку": "Mijozlarni bankka olib kelamiz",
    "Гарантия возврата · NPL = 0": "Qaytarish kafolati · NPL = 0",
    "Реестр и удержания": "Reyestr va ushlash",
    "Усиливаем Halal-окно банка": "Bank halol oynasini kuchaytiramiz",
    "Бренд и маркетинг": "Brend va marketing",
    "Поддержка и операции": "Qoʻllab-quvvatlash va operatsiyalar",

    /* what bank gets */
    "Все выгоды банка.": "Barcha bank foydalari.",
    "0 риска.": "0 risk.",
    "Шесть прямых источников дохода + три стратегических преимущества. Все вместе — без CAC, без NPL, без операционной нагрузки.": "Olti toʻgʻridan daromad manbai + uchta strategik afzallik. Hammasi birga — CAC'siz, NPL'siz, operatsion yuksiz.",
    "Доходы": "Daromadlar",
    "Шесть источников. Все независимые.": "Olti manba. Barchasi mustaqil.",
    "Стратегия · бренд · позиционирование": "Strategiya · brend · pozitsiyalash",
    "Три преимущества за пределами выручки.": "Daromaddan tashqari uchta afzallik.",
    "Новые клиенты — бесплатно": "Yangi mijozlar — bepul",
    "Зарплатные проекты": "Maosh loyihalari",
    "Прямая комиссия": "Toʻgʻridan komissiya",
    "Страховые депозиты": "Sugʻurta depozitlari",
    "Interchange с карт": "Karta interchange",
    "Cross-sell продуктов": "Mahsulotlar cross-sell",
    "Усиление исламского окна": "Islom oynasini kuchaytirish",
    "Бренд и инновации": "Brend va innovatsiyalar",
    "Конкурентное преимущество": "Raqobat afzalligi",
    "клиентов / год": "mijoz / yil",
    "с транзакции": "tranzaksiyadan",
    "ФОТ на депозите": "maosh fondi depozitda",
    "клиентов с картой": "mijozda karta bor",
    "категорий продуктов": "mahsulot kategoriyasi",
    "Halal-флагман": "Halol flagman",
    "Fintech-DNA": "Fintech-DNK",
    "First-mover moat": "First-mover moat",
    "Невозвратов нет.": "Qaytarmasliklar yoʻq.",
    "Возврат гарантирован работодателем через удержание из зарплаты. Не кредит населению — payroll-backed операция.": "Qaytarish ish beruvchi tomonidan maoshdan ushlash orqali kafolatlangan. Aholiga kredit emas — payroll-backed operatsiya.",
    "Клиенты бесплатные.": "Mijozlar bepul.",
    "Не реклама, не таргет. Клиенты приходят через работодателя — сразу с активной картой и счётом.": "Reklama emas, target emas. Mijozlar ish beruvchi orqali keladi — darhol faol karta va hisob bilan.",

    /* unit economics */
    "Делится": "Boʻlinadi",
    "50/50.": "50/50.",
    "Комиссия делится пополам: банк и Rizq. Ujra — фиксированная плата за сервис, не процент.": "Komissiya teng boʻlinadi: bank va Rizq. Ujra — xizmat uchun qatʼiy haq, foiz emas.",
    "На одну транзакцию": "Bir tranzaksiyaga",
    "Средний чек": "Oʻrtacha chek",
    "Комиссия 2.5%": "Komissiya 2.5%",
    "Доля банка (50%)": "Bank ulushi (50%)",
    "Доля Rizq (50%)": "Rizq ulushi (50%)",
    "Затраты на транзакцию": "Tranzaksiya xarajati",
    "Чистая маржа банка": "Bank sof marjasi",
    "Доход банка по масштабу (только прямая комиссия)": "Bank daromadi koʻlamiga koʻra (faqat toʻgʻridan komissiya)",
    "Пользователей": "Foydalanuvchilar",
    "Выводов/мес": "Yechib olishlar/oy",
    "Доход банка/мес": "Bank daromadi/oy",
    "Без учёта зарплатных проектов, депозитов и cross-sell. На полной экосистеме доходы кратно выше.": "Maosh loyihalari, depozitlar va cross-sell hisobga olinmagan. Toʻliq ekotizimda daromad bir necha barobar yuqori.",

    /* revenue */
    "Ожидаемая выручка.": "Kutilgan daromad.",
    "Комиссия делится 50/50. И Rizq, и банк получают по $1.55 с каждого вывода. 40% зарегистрированных выводят ежемесячно. Ниже — помесячная разбивка за 12 месяцев.": "Komissiya 50/50 boʻlinadi. Rizq ham, bank ham har bir yechishdan $1.55 oladi. Roʻyxatdan oʻtganlarning 40% har oy yechib oladi. Quyida — 12 oy uchun oylar boʻyicha taqsimot.",
    "Доход банка по месяцам": "Bank daromadi oylar boʻyicha",
    "$ на M12": "$ M12'da",
    "Помесячная разбивка": "Oylar boʻyicha taqsimot",
    "Мес": "Oy",
    "Зарег.": "Roʻy.",
    "Плат. (40%)": "Toʻl. (40%)",
    "Rizq": "Rizq",
    "Суммарно за 12 мес каждому: ~$381K": "12 oy uchun jami har biriga: ~$381K",
    "Как считается": "Qanday hisoblanadi",
    "Платящих от зарег.": "Toʻlovchilar / roʻyxat",
    "Эфф. доход / зарег. / мес": "Samarali daromad / roʻy. / oy",
    "Пайплайн компаний": "Kompaniyalar pipelaynsi",
    "Ритейл · HoReCa · FMCG · Логистика · Строительство · IT. Для 120K сотрудников при среднем штате 100 → ~1 200 компаний за год. Канал: банк-партнёр + прямые B2B-продажи.": "Riteyl · HoReCa · FMCG · Logistika · Qurilish · IT. Oʻrtacha 100 xodimli 120K xodim uchun → bir yilda ~1 200 kompaniya. Kanal: hamkor bank + toʻgʻridan B2B-savdo.",

    /* market */
    "Узбекистан. 14M+ рабочая сила.": "Oʻzbekiston. 14M+ ishchi kuch.",
    "Большой рынок, ноль конкурентов, нулевое проникновение EWA. Окно для первого игрока с готовой инфраструктурой.": "Katta bozor, raqobatchi yoʻq, nol EWA tarqalish. Tayyor infratuzilmaga ega birinchi oʻyinchi uchun darcha.",

    /* case */
    "NDA компания — реальный пилот.": "NDA kompaniya — haqiqiy pilot.",
    "Сеть товаров для дома. 200+ сотрудников. Пилот 2 месяца. Подтверждённые результаты. Название не раскрывается по условиям NDA.": "Uy uchun tovarlar tarmogʻi. 200+ xodim. 2 oylik pilot. Tasdiqlangan natijalar. Nomi NDA shartlariga koʻra ochilmaydi.",
    "Интеграция": "Integratsiya",
    "Что произошло за 2 месяца": "2 oyda nima boʻldi",
    "NDA компания": "NDA kompaniya",

    /* ask */
    "Что нам нужно от вас.": "Sizdan nima kerak.",
    "Всё остальное — мы.": "Qolganlari — biz.",

    /* generic chips */
    "Договор": "Shartnoma",
    "Авто-синхронизация": "Avto-sinxronizatsiya",
    "1С": "1C",
    "CSV/XLSX": "CSV/XLSX",
    "Real-time": "Real vaqt",
    "Лимит 70%": "70% limit",
    "Авто": "Avto",
    "Через ERP": "ERP orqali",
    "Payroll-backed": "Payroll-backed",
    "NPL = 0": "NPL = 0",
    "Депозит 17.5% ФОТ": "Depozit 17.5% maosh fondi",
    "KYB": "KYB",
    "1–3 дня": "1–3 kun",
    "~5 мин": "~5 daq",
    "ujra 2.5%": "ujra 2.5%",
  };

  const DICT = { ru: {}, en: EN, uz: UZ };

  /* ============================================================
     ENGINE
     ============================================================ */
  const origText = new WeakMap();   // text node → original RU
  const origAttr = new WeakMap();   // element → { attr: originalRU }
  let applying = false;
  let observer = null;
  let pendingTimer = null;

  function isSkipped(node) {
    let p = node.parentNode;
    while (p) {
      const n = p.nodeName;
      if (n === "SCRIPT" || n === "STYLE" || n === "NOSCRIPT") return true;
      p = p.parentNode;
    }
    return false;
  }

  function translateText(node, lang) {
    if (isSkipped(node)) return;
    let orig = origText.get(node);
    if (orig === undefined) {
      orig = node.nodeValue;
      origText.set(node, orig);
    }
    const trimmed = orig.trim();
    if (!trimmed) return;
    if (lang === "ru") {
      if (node.nodeValue !== orig) node.nodeValue = orig;
      return;
    }
    const dict = DICT[lang] || {};
    const key = NORM(orig);
    if (dict[key]) {
      const newVal = orig.replace(trimmed, dict[key]);
      if (node.nodeValue !== newVal) node.nodeValue = newVal;
    } else if (node.nodeValue !== orig) {
      node.nodeValue = orig;
    }
  }

  function translateAttrs(el, lang) {
    if (!el || !el.getAttribute) return;
    let saved = origAttr.get(el);
    if (!saved) { saved = {}; origAttr.set(el, saved); }
    for (const attr of ATTRS) {
      const cur = el.getAttribute(attr);
      if (cur === null) continue;
      if (saved[attr] === undefined) saved[attr] = cur;
      const orig = saved[attr];
      if (lang === "ru") {
        if (cur !== orig) el.setAttribute(attr, orig);
        continue;
      }
      const dict = DICT[lang] || {};
      const key = NORM(orig);
      if (dict[key]) {
        if (cur !== dict[key]) el.setAttribute(attr, dict[key]);
      } else if (cur !== orig) {
        el.setAttribute(attr, orig);
      }
    }
  }

  function applyLocale(lang) {
    if (applying) return;
    applying = true;
    if (observer) observer.disconnect();
    window.__currentLocale = lang;
    try { localStorage.setItem("rizq_locale", lang); } catch (e) {}
    document.documentElement.setAttribute("data-locale", lang);
    document.documentElement.setAttribute("lang", lang === "uz" ? "uz" : lang);

    // text nodes
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) translateText(n, lang);

    // attributes
    const els = document.body.querySelectorAll("[placeholder],[title],[aria-label],[alt]");
    els.forEach((el) => translateAttrs(el, lang));

    if (observer) observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    applying = false;
  }

  function scheduleReapply() {
    if (applying) return;
    const lang = window.__currentLocale || "ru";
    if (lang === "ru") return;
    clearTimeout(pendingTimer);
    pendingTimer = setTimeout(() => applyLocale(lang), 60);
  }

  function setupObserver() {
    observer = new MutationObserver(scheduleReapply);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /* Public API */
  window.applyLocale = applyLocale;
  window.__rizqDict = DICT;
  window.__currentLocale = (function () {
    try { return localStorage.getItem("rizq_locale") || "ru"; } catch (e) { return "ru"; }
  })();

  function init() {
    setupObserver();
    if (window.__currentLocale !== "ru") applyLocale(window.__currentLocale);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(init, 200));
  } else {
    setTimeout(init, 200);
  }
})();
