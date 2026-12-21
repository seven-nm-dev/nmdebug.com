/* ============================================================
   MOBILE.JS — эмулятор телефона (10 категорий)
   Язык берётся из URL: /ru/..., /en/..., /ky/...
   ============================================================ */

/* ----- Язык ----- */
function mobileGetLang() {
  const m = window.location.pathname.match(/^\/(ru|en|ky)(\/|$)/);
  return m ? m[1] : "ru";
}

/* ----- Локальный словарь ----- */
const MOBILE_I18N = {
  ru: {
    mcat_food: "Доставка еды",
    mcat_taxi: "Такси & Карго",
    mcat_fintech: "Финтех & Банк",
    mcat_marketplace: "Маркетплейс / ТЦ",
    mcat_fitness: "Фитнес & Спорт",
    mcat_medical: "Медицина & Клиника",
    mcat_tourism: "Отели & Туризм",
    mcat_education: "Онлайн-Обучение",
    mcat_realty: "Недвижимость",
    mcat_chat: "Соцсеть / Чат",

    /* Экраны */
    food_title: "Доставка еды",
    food_promo: "🔥 Скидка 20% на сет пицц!",
    food_item1: "Пицца Маргарита",
    food_item2: "Чизбургер XXL",
    food_item3: "Филадельфия Сет",

    taxi_title: "Такси & Карго",
    taxi_item1: "🚕 Eco",
    taxi_item2: "🚗 Business",

    fintech_title: "Мой Банк",
    fintech_balance: "Баланс карты",
    fintech_item1: "Transfer",
    fintech_item2: "Deposit",

    marketplace_title: "Маркетплейс",

    fitness_title: "Фитнес Трекер",
    fitness_goal: "⚡ Цель: 10,000 шагов (75%)",
    fitness_item1: "Running",
    fitness_item2: "Workout",

    medical_title: "Запись к врачу",
    medical_clinic: "🏥 Клиника \"Здоровье\"",
    medical_doctor1: "Dr. Smith",
    medical_doctor2: "Dr. Adams",
    medical_time1: "15:30 Сегодня",
    medical_time2: "10:00 Завтра",

    tourism_title: "Отели & Туры",
    tourism_place: "🏝 Озеро Иссык-Куль",
    tourism_hotel1: "Отель \"Caprice\"",
    tourism_hotel2: "Курорт \"Радуга\"",
    tourism_price1: "4,500 c / ночь",
    tourism_price2: "8,000 c / ночь",

    education_title: "Онлайн Академия",
    education_course: "🎓 Курс: Flutter",
    education_lesson1: "Урок 1: Dart",
    education_lesson2: "Урок 2: Flutter",
    education_done: "Пройден",
    education_duration: "15 мин",

    realty_title: "Недвижимость",
    realty_item1: "2-комн. Квартира",
    realty_item2: "Пентхаус Центр",
    realty_price1: "$650 / мес",
    realty_price2: "$1,200 / мес",

    chat_title: "Мессенджер",
    chat_msg1: "NM DEV Support",
    chat_msg2: "Client",
    chat_text1: "Проект запущен! 🔥",
    chat_text2: "Спасибо за приложение!",
  },

  en: {
    mcat_food: "Food Delivery",
    mcat_taxi: "Taxi & Cargo",
    mcat_fintech: "Fintech & Bank",
    mcat_marketplace: "Marketplace / Mall",
    mcat_fitness: "Fitness & Sport",
    mcat_medical: "Medical & Clinic",
    mcat_tourism: "Hotels & Tourism",
    mcat_education: "Online Learning",
    mcat_realty: "Real Estate",
    mcat_chat: "Social Network / Chat",

    food_title: "Food Delivery",
    food_promo: "🔥 20% off pizza set!",
    food_item1: "Pizza Margherita",
    food_item2: "Cheeseburger XXL",
    food_item3: "Philadelphia Set",

    taxi_title: "Taxi & Cargo",
    taxi_item1: "🚕 Eco",
    taxi_item2: "🚗 Business",

    fintech_title: "My Bank",
    fintech_balance: "Card balance",
    fintech_item1: "Transfer",
    fintech_item2: "Deposit",

    marketplace_title: "Marketplace",

    fitness_title: "Fitness Tracker",
    fitness_goal: "⚡ Goal: 10,000 steps (75%)",
    fitness_item1: "Running",
    fitness_item2: "Workout",

    medical_title: "Book a Doctor",
    medical_clinic: "🏥 \"Zdorovye\" Clinic",
    medical_doctor1: "Dr. Smith",
    medical_doctor2: "Dr. Adams",
    medical_time1: "15:30 Today",
    medical_time2: "10:00 Tomorrow",

    tourism_title: "Hotels & Tours",
    tourism_place: "🏝 Lake Issyk-Kul",
    tourism_hotel1: "Hotel \"Caprice\"",
    tourism_hotel2: "Resort \"Raduga\"",
    tourism_price1: "4,500 c / night",
    tourism_price2: "8,000 c / night",

    education_title: "Online Academy",
    education_course: "🎓 Course: Flutter",
    education_lesson1: "Lesson 1: Dart",
    education_lesson2: "Lesson 2: Flutter",
    education_done: "Completed",
    education_duration: "15 min",

    realty_title: "Real Estate",
    realty_item1: "2-room Apartment",
    realty_item2: "Penthouse Center",
    realty_price1: "$650 / month",
    realty_price2: "$1,200 / month",

    chat_title: "Messenger",
    chat_msg1: "NM DEV Support",
    chat_msg2: "Client",
    chat_text1: "Project launched! 🔥",
    chat_text2: "Thanks for the app!",
  },

  ky: {
    mcat_food: "Тамак-аш жеткирүү",
    mcat_taxi: "Такси & Карго",
    mcat_fintech: "Финтех & Банк",
    mcat_marketplace: "Маркетплейс / Соода борбору",
    mcat_fitness: "Фитнес & Спорт",
    mcat_medical: "Медицина & Клиника",
    mcat_tourism: "Мейманканалар & Туризм",
    mcat_education: "Онлайн-Окутуу",
    mcat_realty: "Кыймылсыз мүлк",
    mcat_chat: "Соцтармак / Чат",

    food_title: "Тамак-аш жеткирүү",
    food_promo: "🔥 Пицца сетке 20% арзандатуу!",
    food_item1: "Пицца Маргарита",
    food_item2: "Чизбургер XXL",
    food_item3: "Филадельфия Сет",

    taxi_title: "Такси & Карго",
    taxi_item1: "🚕 Eco",
    taxi_item2: "🚗 Business",

    fintech_title: "Менин Банкым",
    fintech_balance: "Карта балансы",
    fintech_item1: "Transfer",
    fintech_item2: "Deposit",

    marketplace_title: "Маркетплейс",

    fitness_title: "Фитнес Трекер",
    fitness_goal: "⚡ Максат: 10,000 кадам (75%)",
    fitness_item1: "Running",
    fitness_item2: "Workout",

    medical_title: "Дарыгерге жазылуу",
    medical_clinic: "🏥 \"Ден соолук\" клиникасы",
    medical_doctor1: "Dr. Smith",
    medical_doctor2: "Dr. Adams",
    medical_time1: "15:30 Бүгүн",
    medical_time2: "10:00 Эртең",

    tourism_title: "Мейманканалар & Турлар",
    tourism_place: "🏝 Ысык-Көл",
    tourism_hotel1: "\"Caprice\" мейманканасы",
    tourism_hotel2: "\"Радуга\" курорту",
    tourism_price1: "4,500 c / түн",
    tourism_price2: "8,000 c / түн",

    education_title: "Онлайн Академия",
    education_course: "🎓 Курс: Flutter",
    education_lesson1: "Сабак 1: Dart",
    education_lesson2: "Сабак 2: Flutter",
    education_done: "Өтүлдү",
    education_duration: "15 мүн",

    realty_title: "Кыймылсыз мүлк",
    realty_item1: "2 бөлмөлүү батир",
    realty_item2: "Пентхаус Борбор",
    realty_price1: "$650 / ай",
    realty_price2: "$1,200 / ай",

    chat_title: "Мессенджер",
    chat_msg1: "NM DEV Support",
    chat_msg2: "Кардар",
    chat_text1: "Долбоор ишке кирди! 🔥",
    chat_text2: "Колдонмо үчүн рахмат!",
  },
};

/* ----- t() локальная ----- */
function t(key) {
  const lang = mobileGetLang();
  return (MOBILE_I18N[lang] && MOBILE_I18N[lang][key]) || MOBILE_I18N.ru[key] || key;
}

/* ----- Данные категорий ----- */
const MOBILE_DATA = [
  {
    key: "mcat_food",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>',
    accent: "orange",
    color: "#FB923C",
    content: "food",
  },
  {
    key: "mcat_taxi",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>',
    accent: "amber",
    color: "#FBBF24",
    content: "taxi",
  },
  {
    key: "mcat_fintech",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    accent: "cyan",
    color: "#00E5FF",
    content: "fintech",
  },
  {
    key: "mcat_marketplace",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>',
    accent: "purple",
    color: "#A855F7",
    content: "marketplace",
  },
  {
    key: "mcat_fitness",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6.5 6.5h11v11h-11z"/><line x1="3" y1="9" x2="3" y2="15"/><line x1="21" y1="9" x2="21" y2="15"/></svg>',
    accent: "green",
    color: "#22C55E",
    content: "fitness",
  },
  {
    key: "mcat_medical",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2v6"/><path d="M9 5h6"/><rect x="4" y="8" width="16" height="14" rx="2"/></svg>',
    accent: "red",
    color: "#EF4444",
    content: "medical",
  },
  {
    key: "mcat_tourism",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21l1-1v-9l-1-1V9l4-2 4 2v1l-1 1v9l1 1"/><path d="M15 21l1-1v-6l-1-1V9l4-2 4 2v1l-1 1v6l1 1"/></svg>',
    accent: "blue",
    color: "#3B82F6",
    content: "tourism",
  },
  {
    key: "mcat_education",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>',
    accent: "teal",
    color: "#14B8A6",
    content: "education",
  },
  {
    key: "mcat_realty",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    accent: "deepOrange",
    color: "#F97316",
    content: "realty",
  },
  {
    key: "mcat_chat",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    accent: "pink",
    color: "#EC4899",
    content: "chat",
  },
];

let currentMobileIndex = 0;

/* ----- Отрисовка чипов ----- */
function renderMobileChips() {
  const container = document.getElementById("mobileChips");
  if (!container) return;

  container.innerHTML = MOBILE_DATA.map(
    (item, i) => `
    <button class="chip ${i === currentMobileIndex ? "is-active" : ""}"
            data-index="${i}"
            style="--chip-accent: ${item.color}; --chip-accent-rgb: ${hexToRgb(item.color)}">
      ${item.icon}
      <span>${t(item.key)}</span>
    </button>
  `,
  ).join("");

  container.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentMobileIndex = +chip.dataset.index;
      renderMobileChips();
      renderPhoneContent();
    });
  });
}

/* ----- Отрисовка контента телефона ----- */
function renderPhoneContent() {
  const container = document.getElementById("phoneContent");
  if (!container) return;

  const data = MOBILE_DATA[currentMobileIndex];
  const content = renderPhoneScreen(data.content, data.color);
  container.innerHTML = content;
}

/* ----- Экраны телефона ----- */
function renderPhoneScreen(type, color) {
  const header = (title, icon) => `
    <div style="padding:14px 12px;background:#22222E;display:flex;justify-content:space-between;align-items:center;">
      <span style="color:${color};font-weight:700;font-size:13px;">${title}</span>
      <span style="color:${color};">${icon}</span>
    </div>
  `;

  const row = (title, sub, icon) => `
    <div style="display:flex;align-items:center;gap:10px;padding:10px;background:#22222E;border-radius:10px;margin-bottom:6px;">
      <span style="color:${color};font-size:18px;">${icon}</span>
      <div style="flex:1;min-width:0;">
        <div style="color:#fff;font-size:12px;font-weight:600;">${title}</div>
        <div style="color:${color};font-size:10px;">${sub}</div>
      </div>
    </div>
  `;

  const wrap = (content) => `<div style="display:flex;flex-direction:column;height:100%;">${content}</div>`;
  const body = (inner) => `<div style="padding:10px;overflow-y:auto;flex:1;">${inner}</div>`;

  switch (type) {
    case "food":
      return wrap(
        header(t("food_title"), "🔍") +
          body(`
          <div style="background:rgba(251,146,60,0.15);padding:10px;border-radius:10px;color:${color};font-size:11px;font-weight:700;margin-bottom:8px;">${t("food_promo")}</div>
          ${row(t("food_item1"), "380 c", "🍕")}
          ${row(t("food_item2"), "280 c", "🍔")}
          ${row(t("food_item3"), "750 c", "🍣")}
        `)
      );
    case "taxi":
      return wrap(
        header(t("taxi_title"), "📍") +
          body(`
          <div style="background:#121218;height:180px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#333;font-size:60px;margin-bottom:10px;">🗺️</div>
          ${row(t("taxi_item1"), "140 c", "🚗")}
          ${row(t("taxi_item2"), "300 c", "🚙")}
        `)
      );
    case "fintech":
      return wrap(
        header(t("fintech_title"), "🔔") +
          body(`
          <div style="background:linear-gradient(135deg,#00E5FF,#3B82F6);padding:14px;border-radius:14px;margin-bottom:10px;">
            <div style="color:rgba(0,0,0,0.6);font-size:11px;">${t("fintech_balance")}</div>
            <div style="color:#000;font-size:22px;font-weight:900;">148,250 KGS</div>
          </div>
          ${row(t("fintech_item1"), "- 1,200 c", "⬆️")}
          ${row(t("fintech_item2"), "+ 15,000 c", "⬇️")}
        `)
      );
    case "marketplace":
      return wrap(
        header(t("marketplace_title"), "🛒") +
          body(`
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            ${gridItem("Nike Air Max", "6,500c", color, "👟")}
            ${gridItem("Smart Watch", "3,200c", color, "⌚")}
            ${gridItem("AirPods Pro", "12,000c", color, "🎧")}
            ${gridItem("Urban Pack", "2,400c", color, "🎒")}
          </div>
        `)
      );
    case "fitness":
      return wrap(
        header(t("fitness_title"), "⚡") +
          body(`
          <div style="background:rgba(34,197,94,0.15);padding:10px;border-radius:10px;color:${color};font-size:11px;font-weight:700;margin-bottom:8px;">${t("fitness_goal")}</div>
          ${row(t("fitness_item1"), "4.2 km • 280 kcal", "🏃")}
          ${row(t("fitness_item2"), "45 min • 340 kcal", "💪")}
        `)
      );
    case "medical":
      return wrap(
        header(t("medical_title"), "📅") +
          body(`
          <div style="background:rgba(239,68,68,0.15);padding:10px;border-radius:10px;color:${color};font-size:11px;font-weight:700;margin-bottom:8px;">${t("medical_clinic")}</div>
          ${row(t("medical_doctor1"), t("medical_time1"), "👨‍⚕️")}
          ${row(t("medical_doctor2"), t("medical_time2"), "❤️")}
        `)
      );
    case "tourism":
      return wrap(
        header(t("tourism_title"), "✈️") +
          body(`
          <div style="background:rgba(59,130,246,0.15);padding:10px;border-radius:10px;color:${color};font-size:11px;font-weight:700;margin-bottom:8px;">${t("tourism_place")}</div>
          ${row(t("tourism_hotel1"), t("tourism_price1"), "🏨")}
          ${row(t("tourism_hotel2"), t("tourism_price2"), "🏝️")}
        `)
      );
    case "education":
      return wrap(
        header(t("education_title"), "▶️") +
          body(`
          <div style="background:rgba(20,184,166,0.15);padding:10px;border-radius:10px;color:${color};font-size:11px;font-weight:700;margin-bottom:8px;">${t("education_course")}</div>
          ${row(t("education_lesson1"), t("education_done"), "✅")}
          ${row(t("education_lesson2"), t("education_duration"), "▶️")}
        `)
      );
    case "realty":
      return wrap(
        header(t("realty_title"), "🔍") +
          body(`
          ${row(t("realty_item1"), t("realty_price1"), "🏢")}
          ${row(t("realty_item2"), t("realty_price2"), "🏙️")}
        `)
      );
    case "chat":
    default:
      return wrap(
        header(t("chat_title"), "✏️") +
          body(`
          ${row(t("chat_msg1"), t("chat_text1"), "💬")}
          ${row(t("chat_msg2"), t("chat_text2"), "👤")}
        `)
      );
  }
}

function gridItem(title, price, color, icon) {
  return `
    <div style="background:#22222E;padding:10px;border-radius:10px;border:1px solid ${color}40;text-align:center;">
      <div style="font-size:22px;margin-bottom:4px;">${icon}</div>
      <div style="color:#fff;font-size:11px;font-weight:700;">${title}</div>
      <div style="color:${color};font-size:10px;">${price}</div>
    </div>
  `;
}

/* ----- Инициализация ----- */
function initMobile() {
  if (!document.getElementById("mobileChips")) return;
  renderMobileChips();
  renderPhoneContent();
}

window.initMobile = initMobile;