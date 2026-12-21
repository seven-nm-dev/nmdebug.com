/* ============================================================
   WEB.JS — эмулятор браузера (10 категорий)
   Язык берётся из URL: /ru/..., /en/..., /ky/...
   ============================================================ */

/* ----- Язык ----- */
function webGetLang() {
  const m = window.location.pathname.match(/^\/(ru|en|ky)(\/|$)/);
  return m ? m[1] : "ru";
}

/* ----- Локальный словарь ----- */
const WEB_I18N = {
  ru: {
    wcat_ecommerce: "Интернет-магазин",
    wcat_crm: "CRM & Аналитика",
    wcat_delivery: "Доставка & Еда",
    wcat_taxi: "Такси & Логистика",
    wcat_fintech: "Финтех & Платёжка",
    wcat_education: "Онлайн-Обучение",
    wcat_realty: "Недвижимость",
    wcat_medicine: "Медицина & Запись",
    wcat_hotels: "Отели & Бронирование",
    wcat_saas: "SaaS & Соцсеть",

    web_platform: "WEB PLATFORM",
    web_desc_suffix: "— современное веб-решение под ключ.",

    /* E-commerce */
    stat_orders_today: "Заказы сегодня",
    stat_avg_check: "Средний чек",
    stat_conversion: "Конверсия",

    /* CRM */
    stat_active_leads: "Активные лиды",
    stat_deals_in_progress: "Сделки в работе",
    stat_conversion_crm: "Конверсия",

    /* Delivery */
    stat_orders_in_progress: "Заказы в работе",
    stat_avg_time: "Среднее время",
    stat_courier_rating: "Рейтинг курьеров",

    /* Taxi */
    stat_active_rides: "Активные поездки",
    stat_drivers_online: "Водители онлайн",
    stat_avg_check_taxi: "Средний чек",

    /* Fintech */
    stat_transactions: "Транзакций",
    stat_turnover: "Оборот",
    stat_success_payments: "Успешных платежей",

    /* Education */
    stat_active_students: "Активных студентов",
    stat_completed_lessons: "Завершённых уроков",
    stat_avg_progress: "Средний прогресс",

    /* Realty */
    stat_objects_in_db: "Объектов в базе",
    stat_requests_today: "Заявок сегодня",
    stat_avg_price: "Средняя цена",

    /* Medicine */
    stat_appointments_today: "Записей сегодня",
    stat_doctors_online: "Врачей онлайн",
    stat_avg_wait: "Среднее ожидание",

    /* Hotels */
    stat_bookings: "Бронирований",
    stat_room_occupancy: "Загрузка номеров",
    stat_avg_check_hotel: "Средний чек",

    /* SaaS */
    stat_active_users: "Активных пользователей",
    stat_messages_today: "Сообщений сегодня",
    stat_new_registrations: "Новых регистраций",
  },

  en: {
    wcat_ecommerce: "E-Commerce",
    wcat_crm: "CRM & Analytics",
    wcat_delivery: "Delivery & Food",
    wcat_taxi: "Taxi & Logistics",
    wcat_fintech: "Fintech & Payments",
    wcat_education: "Online Education",
    wcat_realty: "Real Estate",
    wcat_medicine: "Medicine & Booking",
    wcat_hotels: "Hotels & Reservation",
    wcat_saas: "SaaS & Social Network",

    web_platform: "WEB PLATFORM",
    web_desc_suffix: "— modern turnkey web solution.",

    stat_orders_today: "Orders today",
    stat_avg_check: "Average check",
    stat_conversion: "Conversion",

    stat_active_leads: "Active leads",
    stat_deals_in_progress: "Deals in progress",
    stat_conversion_crm: "Conversion",

    stat_orders_in_progress: "Orders in progress",
    stat_avg_time: "Average time",
    stat_courier_rating: "Courier rating",

    stat_active_rides: "Active rides",
    stat_drivers_online: "Drivers online",
    stat_avg_check_taxi: "Average check",

    stat_transactions: "Transactions",
    stat_turnover: "Turnover",
    stat_success_payments: "Successful payments",

    stat_active_students: "Active students",
    stat_completed_lessons: "Completed lessons",
    stat_avg_progress: "Average progress",

    stat_objects_in_db: "Objects in database",
    stat_requests_today: "Requests today",
    stat_avg_price: "Average price",

    stat_appointments_today: "Appointments today",
    stat_doctors_online: "Doctors online",
    stat_avg_wait: "Average wait",

    stat_bookings: "Bookings",
    stat_room_occupancy: "Room occupancy",
    stat_avg_check_hotel: "Average check",

    stat_active_users: "Active users",
    stat_messages_today: "Messages today",
    stat_new_registrations: "New registrations",
  },

  ky: {
    wcat_ecommerce: "Интернет-дүкөн",
    wcat_crm: "CRM & Аналитика",
    wcat_delivery: "Жеткирүү & Тамак-аш",
    wcat_taxi: "Такси & Логистика",
    wcat_fintech: "Финтех & Төлөмдөр",
    wcat_education: "Онлайн-Окутуу",
    wcat_realty: "Кыймылсыз мүлк",
    wcat_medicine: "Медицина & Жазылуу",
    wcat_hotels: "Мейманканалар & Брондоо",
    wcat_saas: "SaaS & Соцтармак",

    web_platform: "WEB PLATFORM",
    web_desc_suffix: "— заманбап веб-чечим, ачкыч менен.",

    stat_orders_today: "Бүгүнкү заказдар",
    stat_avg_check: "Орточо чек",
    stat_conversion: "Конверсия",

    stat_active_leads: "Активдүү лиддер",
    stat_deals_in_progress: "Иштеги бүтүмдөр",
    stat_conversion_crm: "Конверсия",

    stat_orders_in_progress: "Иштеги заказдар",
    stat_avg_time: "Орточо убакыт",
    stat_courier_rating: "Курьер рейтинги",

    stat_active_rides: "Активдүү сапарлар",
    stat_drivers_online: "Айдоочулар онлайн",
    stat_avg_check_taxi: "Орточо чек",

    stat_transactions: "Транзакциялар",
    stat_turnover: "Жүгүртүү",
    stat_success_payments: "Ийгиликтүү төлөмдөр",

    stat_active_students: "Активдүү студенттер",
    stat_completed_lessons: "Бүткөрүлгөн сабактар",
    stat_avg_progress: "Орточо прогресс",

    stat_objects_in_db: "Базадагы объектилер",
    stat_requests_today: "Бүгүнкү арыздар",
    stat_avg_price: "Орточо баа",

    stat_appointments_today: "Бүгүнкү жазылуулар",
    stat_doctors_online: "Дарыгерлер онлайн",
    stat_avg_wait: "Орточо күтүү",

    stat_bookings: "Брондолуулар",
    stat_room_occupancy: "Бөлмөлөрдүн жүктөлүшү",
    stat_avg_check_hotel: "Орточо чек",

    stat_active_users: "Активдүү колдонуучулар",
    stat_messages_today: "Бүгүнкү билдирүүлөр",
    stat_new_registrations: "Жаңы каттоолор",
  },
};

/* ----- t() локальная ----- */
function t(key) {
  const lang = webGetLang();
  return (WEB_I18N[lang] && WEB_I18N[lang][key]) || WEB_I18N.ru[key] || key;
}

/* ----- Данные категорий ----- */
const WEB_DATA = [
  {
    key: "wcat_ecommerce",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    color: "#A855F7",
    url: "shop.nmdebug.com",
    stats: [
      ["stat_orders_today", "384", "+22%"],
      ["stat_avg_check", "3,450 c", "+9%"],
      ["stat_conversion", "4.8%", "+1.1%"],
    ],
  },
  {
    key: "wcat_crm",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    color: "#00E5FF",
    url: "crm.nmdebug.com",
    stats: [
      ["stat_active_leads", "1,248", "+15%"],
      ["stat_deals_in_progress", "87", "+6%"],
      ["stat_conversion_crm", "31%", "+4%"],
    ],
  },
  {
    key: "wcat_delivery",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>',
    color: "#FB923C",
    url: "food.nmdebug.com",
    stats: [
      ["stat_orders_in_progress", "156", "+18%"],
      ["stat_avg_time", "28 min", "-12%"],
      ["stat_courier_rating", "4.9", "+0.2"],
    ],
  },
  {
    key: "wcat_taxi",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>',
    color: "#FBBF24",
    url: "taxi.nmdebug.com",
    stats: [
      ["stat_active_rides", "412", "+27%"],
      ["stat_drivers_online", "89", "+11%"],
      ["stat_avg_check_taxi", "280 c", "+8%"],
    ],
  },
  {
    key: "wcat_fintech",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="20" height="14" rx="2"/></svg>',
    color: "#22C55E",
    url: "bank.nmdebug.com",
    stats: [
      ["stat_transactions", "8,940", "+31%"],
      ["stat_turnover", "2.4M c", "+19%"],
      ["stat_success_payments", "99.2%", "+0.4%"],
    ],
  },
  {
    key: "wcat_education",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 10L12 5 2 10l10 5 10-5z"/></svg>',
    color: "#14B8A6",
    url: "edu.nmdebug.com",
    stats: [
      ["stat_active_students", "3,120", "+14%"],
      ["stat_completed_lessons", "18,450", "+23%"],
      ["stat_avg_progress", "67%", "+5%"],
    ],
  },
  {
    key: "wcat_realty",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    color: "#F97316",
    url: "realty.nmdebug.com",
    stats: [
      ["stat_objects_in_db", "1,870", "+9%"],
      ["stat_requests_today", "94", "+17%"],
      ["stat_avg_price", "$85k", "+3%"],
    ],
  },
  {
    key: "wcat_medicine",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2v6"/><path d="M9 5h6"/><rect x="4" y="8" width="16" height="14" rx="2"/></svg>',
    color: "#EF4444",
    url: "clinic.nmdebug.com",
    stats: [
      ["stat_appointments_today", "218", "+12%"],
      ["stat_doctors_online", "34", "+5%"],
      ["stat_avg_wait", "12 min", "-8%"],
    ],
  },
  {
    key: "wcat_hotels",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/></svg>',
    color: "#3B82F6",
    url: "hotel.nmdebug.com",
    stats: [
      ["stat_bookings", "167", "+21%"],
      ["stat_room_occupancy", "78%", "+6%"],
      ["stat_avg_check_hotel", "6,800 c", "+11%"],
    ],
  },
  {
    key: "wcat_saas",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/></svg>',
    color: "#EC4899",
    url: "app.nmdebug.com",
    stats: [
      ["stat_active_users", "24.8k", "+16%"],
      ["stat_messages_today", "58k", "+29%"],
      ["stat_new_registrations", "1,240", "+18%"],
    ],
  },
];

let currentWebIndex = 0;

/* ----- Отрисовка чипов ----- */
function renderWebChips() {
  const container = document.getElementById("webChips");
  if (!container) return;

  container.innerHTML = WEB_DATA.map(
    (item, i) => `
    <button class="chip ${i === currentWebIndex ? "is-active" : ""}"
            data-index="${i}"
            style="--chip-accent: ${item.color}; --chip-accent-rgb: ${hexToRgb(item.color)}">
      ${item.icon}
      <span>${t(item.key)}</span>
    </button>
  `,
  ).join("");

  container.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentWebIndex = +chip.dataset.index;
      renderWebChips();
      renderBrowser();
    });
  });
}

/* ----- Отрисовка браузера ----- */
function renderBrowser() {
  const urlEl = document.getElementById("browserUrl");
  const bodyEl = document.getElementById("browserBody");
  if (!urlEl || !bodyEl) return;

  const data = WEB_DATA[currentWebIndex];

  urlEl.textContent = `https://${data.url}`;
  urlEl.style.color = "#6B6B75";

  bodyEl.innerHTML = `
    <div style="background:linear-gradient(135deg,${data.color}33,transparent);padding:24px;border-radius:12px;border:1px solid ${data.color}55;margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
        <div style="flex:1;min-width:220px;">
          <div style="color:${data.color};font-weight:700;font-size:12px;letter-spacing:1px;margin-bottom:6px;">${t("web_platform")}</div>
          <div style="color:#fff;font-size:24px;font-weight:700;margin-bottom:8px;">${t(data.key)}</div>
          <div style="color:#B0B0B8;font-size:13px;">${t(data.key)} ${t("web_desc_suffix")}</div>
        </div>
        <div style="color:${data.color};opacity:0.8;width:60px;height:60px;">${data.icon}</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;">
      ${data.stats
        .map(
          ([statKey, value, change]) => `
        <div style="background:#22222E;border:1px solid rgba(255,255,255,0.05);border-radius:12px;padding:14px;">
          <div style="color:#6B6B75;font-size:11px;margin-bottom:6px;">${t(statKey)}</div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="color:#fff;font-size:18px;font-weight:700;">${value}</span>
            <span style="background:${data.color}22;color:${data.color};font-size:11px;font-weight:600;padding:2px 6px;border-radius:6px;">${change}</span>
          </div>
        </div>
      `,
        )
        .join("")}
    </div>
  `;
}

/* ----- Инициализация ----- */
function initWeb() {
  if (!document.getElementById("webChips")) return;
  renderWebChips();
  renderBrowser();
}

window.initWeb = initWeb;