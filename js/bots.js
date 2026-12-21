/* ============================================================
   BOTS.JS — эмулятор Telegram-чата (5 категорий)
   Язык берётся из URL: /ru/..., /en/..., /ky/...
   ============================================================ */

/* ----- Язык ----- */
function botsGetLang() {
  const m = window.location.pathname.match(/^\/(ru|en|ky)(\/|$)/);
  return m ? m[1] : "ru";
}

/* ----- Локальный словарь ----- */
const BOTS_I18N = {
  ru: {
    bcat_ecommerce: "E-Commerce & Еда",
    bcat_booking: "Запись & Клиника",
    bcat_crm: "CRM & Техподдержка",
    bcat_ai: "ChatGPT & ИИ Ассистент",
    bcat_courses: "Курсы & Обучение",

    bots_online: "online",

    /* E-commerce */
    bot_ecommerce_welcome:
      "👋 Привет! Я бот для заказа еды.\nВыберите категорию меню:",
    bot_ecommerce_btn1: "🍕 Пицца",
    bot_ecommerce_btn2: "🍔 Бургеры",
    bot_ecommerce_btn3: "🥤 Напитки",
    bot_ecommerce_btn4: "🛒 Корзина (0)",

    /* Booking */
    bot_booking_welcome: "🏥 Запись к врачу за 1 минуту.\nВыберите направление:",
    bot_booking_btn1: "👨‍⚕️ Терапевт",
    bot_booking_btn2: "🦷 Стоматолог",
    bot_booking_btn3: "📅 Мои записи",

    /* CRM */
    bot_crm_welcome: "🤖 Автоматическая поддержка 24/7.\nЧем могу помочь?",
    bot_crm_btn1: "❓ FAQ",
    bot_crm_btn2: "👨‍💻 Оператор",
    bot_crm_btn3: "📊 Статус заявки",

    /* AI */
    bot_ai_welcome:
      "⚡ Я нейросетевой ассистент.\nГотов обработать ваш запрос или сгенерировать текст.",
    bot_ai_btn1: "✍️ Написать пост",
    bot_ai_btn2: "🔍 Анализ данных",
    bot_ai_btn3: "⚙️ Настройки ИИ",

    /* Courses */
    bot_courses_welcome:
      "🎓 Добро пожаловать в онлайн-школу!\nВыберите курс для старта:",
    bot_courses_btn1: "🚀 Урок 1: Введение",
    bot_courses_btn2: "📚 Материалы",
    bot_courses_btn3: "🏆 Сертификат",
  },

  en: {
    bcat_ecommerce: "E-Commerce & Food",
    bcat_booking: "Booking & Healthcare",
    bcat_crm: "CRM & Support",
    bcat_ai: "ChatGPT & AI Assistant",
    bcat_courses: "Courses & Education",

    bots_online: "online",

    bot_ecommerce_welcome:
      "👋 Hi! I'm a food ordering bot.\nChoose a menu category:",
    bot_ecommerce_btn1: "🍕 Pizza",
    bot_ecommerce_btn2: "🍔 Burgers",
    bot_ecommerce_btn3: "🥤 Drinks",
    bot_ecommerce_btn4: "🛒 Cart (0)",

    bot_booking_welcome: "🏥 Book a doctor in 1 minute.\nChoose a department:",
    bot_booking_btn1: "👨‍⚕️ Therapist",
    bot_booking_btn2: "🦷 Dentist",
    bot_booking_btn3: "📅 My appointments",

    bot_crm_welcome: "🤖 Automated support 24/7.\nHow can I help you?",
    bot_crm_btn1: "❓ FAQ",
    bot_crm_btn2: "👨‍💻 Operator",
    bot_crm_btn3: "📊 Ticket status",

    bot_ai_welcome:
      "⚡ I'm an AI assistant.\nReady to process your request or generate text.",
    bot_ai_btn1: "✍️ Write a post",
    bot_ai_btn2: "🔍 Data analysis",
    bot_ai_btn3: "⚙️ AI settings",

    bot_courses_welcome:
      "🎓 Welcome to the online school!\nChoose a course to start:",
    bot_courses_btn1: "🚀 Lesson 1: Introduction",
    bot_courses_btn2: "📚 Materials",
    bot_courses_btn3: "🏆 Certificate",
  },

  ky: {
    bcat_ecommerce: "E-Commerce & Тамак-аш",
    bcat_booking: "Жазылуу & Клиника",
    bcat_crm: "CRM & Колдоо кызматы",
    bcat_ai: "ChatGPT & AI Жардамчы",
    bcat_courses: "Курстар & Окутуу",

    bots_online: "онлайн",

    bot_ecommerce_welcome:
      "👋 Салам! Мен тамак-аш заказ кылуучу ботмун.\nМеню категориясын тандаңыз:",
    bot_ecommerce_btn1: "🍕 Пицца",
    bot_ecommerce_btn2: "🍔 Бургерлер",
    bot_ecommerce_btn3: "🥤 Суусундуктар",
    bot_ecommerce_btn4: "🛒 Себет (0)",

    bot_booking_welcome:
      "🏥 Дарыгерге 1 мүнөттө жазылуу.\nБагытты тандаңыз:",
    bot_booking_btn1: "👨‍⚕️ Терапевт",
    bot_booking_btn2: "🦷 Стоматолог",
    bot_booking_btn3: "📅 Менин жазылууларым",

    bot_crm_welcome: "🤖 Автоматтык колдоо 24/7.\nКантип жардам бере алам?",
    bot_crm_btn1: "❓ FAQ",
    bot_crm_btn2: "👨‍💻 Оператор",
    bot_crm_btn3: "📊 Арыздын статусу",

    bot_ai_welcome:
      "⚡ Мен нейро-assistantмин.\nСурамыңызды иштетүүгө же текст жаратууга даярмын.",
    bot_ai_btn1: "✍️ Пост жазуу",
    bot_ai_btn2: "🔍 Маалыматты талдоо",
    bot_ai_btn3: "⚙️ AI жөндөөлөрү",

    bot_courses_welcome:
      "🎓 Онлайн-мектепке кош келиңиз!\nБаштоо үчүн курсту тандаңыз:",
    bot_courses_btn1: "🚀 Сабак 1: Киришүү",
    bot_courses_btn2: "📚 Материалдар",
    bot_courses_btn3: "🏆 Сертификат",
  },
};

/* ----- t() локальная ----- */
function t(key) {
  const lang = botsGetLang();
  return (BOTS_I18N[lang] && BOTS_I18N[lang][key]) || BOTS_I18N.ru[key] || key;
}

/* ----- Данные категорий ----- */
const BOTS_DATA = [
  {
    key: "bcat_ecommerce",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/></svg>',
    color: "#FB923C",
    botName: "FoodOrder_Bot",
    welcomeKey: "bot_ecommerce_welcome",
    buttonKeys: [
      "bot_ecommerce_btn1",
      "bot_ecommerce_btn2",
      "bot_ecommerce_btn3",
      "bot_ecommerce_btn4",
    ],
  },
  {
    key: "bcat_booking",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    color: "#EF4444",
    botName: "ClinicBooking_Bot",
    welcomeKey: "bot_booking_welcome",
    buttonKeys: ["bot_booking_btn1", "bot_booking_btn2", "bot_booking_btn3"],
  },
  {
    key: "bcat_crm",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0z"/><path d="M12 7v5l3 3"/></svg>',
    color: "#00E5FF",
    botName: "Support24_Bot",
    welcomeKey: "bot_crm_welcome",
    buttonKeys: ["bot_crm_btn1", "bot_crm_btn2", "bot_crm_btn3"],
  },
  {
    key: "bcat_ai",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    color: "#A855F7",
    botName: "AiAssistant_Bot",
    welcomeKey: "bot_ai_welcome",
    buttonKeys: ["bot_ai_btn1", "bot_ai_btn2", "bot_ai_btn3"],
  },
  {
    key: "bcat_courses",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 10L12 5 2 10l10 5 10-5z"/></svg>',
    color: "#14B8A6",
    botName: "Academy_Bot",
    welcomeKey: "bot_courses_welcome",
    buttonKeys: ["bot_courses_btn1", "bot_courses_btn2", "bot_courses_btn3"],
  },
];

let currentBotIndex = 0;

/* ----- Отрисовка чипов ----- */
function renderBotsChips() {
  const container = document.getElementById("botsChips");
  if (!container) return;

  container.innerHTML = BOTS_DATA.map(
    (item, i) => `
    <button class="chip ${i === currentBotIndex ? "is-active" : ""}"
            data-index="${i}"
            style="--chip-accent: ${item.color}; --chip-accent-rgb: ${hexToRgb(item.color)}">
      ${item.icon}
      <span>${t(item.key)}</span>
    </button>
  `,
  ).join("");

  container.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentBotIndex = +chip.dataset.index;
      renderBotsChips();
      renderTelegramChat();
    });
  });
}

/* ----- Отрисовка чата ----- */
function renderTelegramChat() {
  const header = document.getElementById("tgHeader");
  const body = document.getElementById("tgBody");
  if (!header || !body) return;

  const bot = BOTS_DATA[currentBotIndex];

  header.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;">
      <div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,${bot.color}aa,${bot.color}55);display:flex;align-items:center;justify-content:center;color:#fff;">
        ${bot.icon}
      </div>
      <div style="flex:1;">
        <div style="color:#fff;font-weight:600;font-size:15px;">${bot.botName}</div>
        <div style="display:flex;align-items:center;gap:5px;font-size:12px;color:#64B5F6;">
          <span style="width:7px;height:7px;background:#4CAF50;border-radius:50%;display:inline-block;"></span>
          ${t("bots_online")}
        </div>
      </div>
      <span style="color:rgba(255,255,255,0.5);font-size:20px;">⋮</span>
    </div>
  `;

  body.innerHTML = `
    <div style="max-width:78%;padding:11px 14px;background:#182533;border-radius:4px 16px 16px 16px;color:#fff;font-size:14px;line-height:1.4;white-space:pre-line;margin-bottom:18px;">
      ${t(bot.welcomeKey)}
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      ${bot.buttonKeys
        .map(
          (key) => `
        <button class="tg-btn"
                style="padding:10px 14px;background:rgba(43,82,120,0.85);border:1px solid rgba(255,255,255,0.08);border-radius:10px;color:#fff;font-size:13px;font-weight:500;cursor:pointer;transition:transform 0.15s ease;"
                onmouseover="this.style.transform='translateY(-2px)'"
                onmouseout="this.style.transform='translateY(0)'">
          ${t(key)}
        </button>
      `,
        )
        .join("")}
    </div>
  `;

  body.querySelectorAll(".tg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      console.log("Clicked:", btn.textContent.trim());
    });
  });
}

/* ----- Инициализация ----- */
function initBots() {
  if (!document.getElementById("botsChips")) return;
  renderBotsChips();
  renderTelegramChat();
}

window.initBots = initBots;