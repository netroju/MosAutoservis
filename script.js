// Измените эти данные и список услуг — сайт автоматически обновит контакты и прайс.
const SITE = {
  name: "MosAutoservis",
  mark: "MA",
  logoUrl: "malogo.svg",
  city: "Автосервис в Москве",
  phone: "+7 (939) 517-01-67",
  phoneLink: "+7 (939) 517-01-67",
  address: "Москва, Клинская улица, 8с3",
  hours: "Ежедневно, 09:00 — 21:00",
  mapUrl: "https://yandex.ru/maps/-/CXH9FClD",
};

const CATEGORIES = ["Все услуги", "Обслуживание", "Диагностика", "Ремонт", "Детейлинг"];

const SERVICES = [
  { category: "Обслуживание", name: "Замена масла в двигателе", note: "Масло и фильтр можно привезти с собой", price: 1800, unit: "работа", time: "от 40 мин", popular: true },
  { category: "Обслуживание", name: "Замена воздушного фильтра", note: "Проверим корпус и впускную систему", price: 700, unit: "работа", time: "от 20 мин" },
  { category: "Обслуживание", name: "Замена тормозных колодок", note: "Передняя или задняя ось", price: 2500, unit: "за ось", time: "от 1 ч", popular: true },
  { category: "Диагностика", name: "Компьютерная диагностика", note: "Считывание и расшифровка ошибок", price: 1500, unit: "услуга", time: "от 30 мин", popular: true },
  { category: "Диагностика", name: "Диагностика ходовой части", note: "Осмотр на подъёмнике и заключение", price: 1200, unit: "услуга", time: "от 30 мин" },
  { category: "Диагностика", name: "Проверка аккумулятора", note: "Тест состояния и зарядной системы", price: 500, unit: "услуга", time: "от 15 мин" },
  { category: "Ремонт", name: "Замена тормозной жидкости", note: "С прокачкой тормозной системы", price: 2200, unit: "работа", time: "от 1 ч" },
  { category: "Ремонт", name: "Замена свечей зажигания", note: "Для стандартного доступа к двигателю", price: 1600, unit: "работа", time: "от 40 мин" },
  { category: "Ремонт", name: "Замена салонного фильтра", note: "Включая фильтр за бардачком", price: 900, unit: "работа", time: "от 20 мин" },
  { category: "Детейлинг", name: "Комплексная мойка", note: "Кузов, коврики и уборка салона", price: 2500, unit: "услуга", time: "от 1 ч", popular: true },
  { category: "Детейлинг", name: "Полировка кузова", note: "Стоимость зависит от размера автомобиля", price: 12000, unit: "от", time: "от 1 дня" },
  { category: "Детейлинг", name: "Химчистка салона", note: "Глубокая очистка всех элементов салона", price: 9000, unit: "от", time: "от 5 ч" },
];

const categoryTabs = document.querySelector("#category-tabs");
const serviceList = document.querySelector("#service-list");
const searchInput = document.querySelector("#service-search");
let activeCategory = "Все услуги";

function formatPrice(price) {
  return new Intl.NumberFormat("ru-RU").format(price) + " ₽";
}

function applySiteSettings() {
  document.title = `${SITE.name} — автосервис`;
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.innerHTML = `${SITE.name}<span>.</span>`;
  });
  document.querySelectorAll("[data-brand-mark]").forEach((el) => {
    if (SITE.logoUrl) {
      const logo = document.createElement("img");
      logo.src = SITE.logoUrl;
      logo.alt = SITE.name;
      el.classList.add("has-logo");
      el.replaceChildren(logo);
    } else {
      el.classList.remove("has-logo");
      el.textContent = SITE.mark;
    }
  });
  document.querySelectorAll("[data-phone-display]").forEach((el) => {
    el.textContent = SITE.phone;
  });
  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.href = `tel:${SITE.phoneLink}`;
  });
  document.querySelectorAll("[data-city]").forEach((el) => {
    el.textContent = SITE.city.toUpperCase();
  });
  document.querySelectorAll("[data-address]").forEach((el) => {
    el.textContent = SITE.address;
  });
  document.querySelectorAll("[data-hours]").forEach((el) => {
    el.textContent = SITE.hours;
  });
  document.querySelectorAll("[data-map-link]").forEach((el) => {
    el.href = SITE.mapUrl;
  });
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

function renderTabs() {
  categoryTabs.innerHTML = CATEGORIES.map((category) => {
    const count = category === "Все услуги"
      ? SERVICES.length
      : SERVICES.filter((service) => service.category === category).length;
    return `<button class="category-tab${category === activeCategory ? " is-active" : ""}" type="button" role="tab" aria-selected="${category === activeCategory}" data-category="${category}">${category}<span>${count}</span></button>`;
  }).join("");
}

function renderServices() {
  const query = searchInput.value.trim().toLocaleLowerCase("ru");
  const visibleServices = SERVICES.filter((service) => {
    const matchesCategory = activeCategory === "Все услуги" || service.category === activeCategory;
    const matchesSearch = `${service.name} ${service.note} ${service.category}`.toLocaleLowerCase("ru").includes(query);
    return matchesCategory && matchesSearch;
  });

  if (visibleServices.length === 0) {
    serviceList.innerHTML = '<div class="empty-state">Ничего не найдено. Попробуйте изменить запрос.</div>';
    return;
  }

  serviceList.innerHTML = visibleServices.map((service, index) => `
    <article class="service-row" style="--row-index:${index}">
      <div class="service-number">${String(index + 1).padStart(2, "0")}</div>
      <div class="service-main">
        <div class="service-title-line">
          <h3>${service.name}</h3>
          ${service.popular ? '<span class="popular-badge">ПОПУЛЯРНОЕ</span>' : ""}
        </div>
        <p>${service.note}</p>
      </div>
      <div class="service-time"><span class="clock-icon">◷</span>${service.time}</div>
      <div class="service-price">
        <strong>${formatPrice(service.price)}</strong>
        <span>${service.unit}</span>
      </div>
      <a class="service-book" href="tel:${SITE.phoneLink}" aria-label="Записаться: ${service.name}">↗</a>
    </article>
  `).join("");
}

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderTabs();
  renderServices();
});

searchInput.addEventListener("input", renderServices);

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") searchInput.blur();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
  mainNav.classList.toggle("is-open", !isOpen);
});
mainNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
});

applySiteSettings();
renderTabs();
renderServices();
