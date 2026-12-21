/* ============================================================
   CONTACT.JS — форма обратной связи (i18n + lang из URL)
   ============================================================ */

/* ----- Язык ----- */
function contactGetLang() {
  const m = window.location.pathname.match(/^\/(ru|en|ky)(\/|$)/);
  return m ? m[1] : "ru";
}

/* ----- Локальный словарь ----- */
const CONTACT_I18N = {
  ru: {
    err_contact_name: "Введите имя (минимум 2 символа)",
    err_contact_phone: "Введите корректный телефон",
    err_contact_message: "Опишите проект (минимум 10 символов)",

    contact_msg_title: "📩 НОВАЯ ЗАЯВКА С САЙТА",
    contact_msg_name: "Имя",
    contact_msg_phone: "Телефон",
    contact_msg_company: "Бизнес",
    contact_msg_project: "О проекте",
  },
  en: {
    err_contact_name: "Enter your name (min 2 characters)",
    err_contact_phone: "Enter a valid phone number",
    err_contact_message: "Describe your project (min 10 characters)",

    contact_msg_title: "📩 NEW REQUEST FROM THE WEBSITE",
    contact_msg_name: "Name",
    contact_msg_phone: "Phone",
    contact_msg_company: "Business",
    contact_msg_project: "About the project",
  },
  ky: {
    err_contact_name: "Атыңызды киргизиңиз (кеминде 2 белги)",
    err_contact_phone: "Туура телефон номерин киргизиңиз",
    err_contact_message: "Долбоорду сүрөттөңүз (кеминде 10 белги)",

    contact_msg_title: "📩 САЙТТАН ЖАҢЫ АРЫЗ",
    contact_msg_name: "Аты",
    contact_msg_phone: "Телефон",
    contact_msg_company: "Бизнес",
    contact_msg_project: "Долбоор жөнүндө",
  },
};

/* ----- t() локальная ----- */
function t(key) {
  const lang = contactGetLang();
  return (CONTACT_I18N[lang] && CONTACT_I18N[lang][key]) || CONTACT_I18N.ru[key] || key;
}

/* ----- Инициализация формы ----- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const sendTg = document.getElementById("contactSendTelegram");
  const sendWa = document.getElementById("contactSendWhatsApp");

  if (sendTg) sendTg.addEventListener("click", () => submitContact("telegram"));
  if (sendWa) sendWa.addEventListener("click", () => submitContact("whatsapp"));
}

/* ----- Валидация ----- */
function validateContact(form) {
  let valid = true;

  const name = form.querySelector('[name="name"]');
  const phone = form.querySelector('[name="phone"]');
  const message = form.querySelector('[name="message"]');

  const nameErr = form.querySelector('[data-error-for="name"]');
  if (!name.value.trim() || name.value.trim().length < 2) {
    name.classList.add("is-invalid");
    if (nameErr) nameErr.textContent = t("err_contact_name");
    valid = false;
  } else {
    name.classList.remove("is-invalid");
    if (nameErr) nameErr.textContent = "";
  }

  const phoneErr = form.querySelector('[data-error-for="phone"]');
  const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;
  if (!phone.value.trim() || !phoneRegex.test(phone.value.trim())) {
    phone.classList.add("is-invalid");
    if (phoneErr) phoneErr.textContent = t("err_contact_phone");
    valid = false;
  } else {
    phone.classList.remove("is-invalid");
    if (phoneErr) phoneErr.textContent = "";
  }

  const msgErr = form.querySelector('[data-error-for="message"]');
  if (!message.value.trim() || message.value.trim().length < 10) {
    message.classList.add("is-invalid");
    if (msgErr) msgErr.textContent = t("err_contact_message");
    valid = false;
  } else {
    message.classList.remove("is-invalid");
    if (msgErr) msgErr.textContent = "";
  }

  return valid;
}

/* ----- Отправка ----- */
function submitContact(method) {
  const form = document.getElementById("contactForm");
  if (!form) return;

  if (!validateContact(form)) return;

  const name = form.querySelector('[name="name"]').value.trim();
  const phone = form.querySelector('[name="phone"]').value.trim();
  const company = form.querySelector('[name="company"]').value.trim() || "—";
  const message = form.querySelector('[name="message"]').value.trim();

  const text = `${t("contact_msg_title")}

👤 ${t("contact_msg_name")}: ${name}
📞 ${t("contact_msg_phone")}: ${phone}
🏢 ${t("contact_msg_company")}: ${company}

💬 ${t("contact_msg_project")}:
${message}`;

  const url =
    method === "telegram" ? getTelegramLink(text) : getWhatsAppLink(text);
  window.open(url, "_blank");

  const success = document.getElementById("contactSuccess");
  if (success) {
    success.hidden = false;
    setTimeout(() => {
      success.hidden = true;
    }, 5000);
  }
}