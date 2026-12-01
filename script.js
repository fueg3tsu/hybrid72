const SERVICES = [
    {
        num: "01",
        title: "Компьютерная диагностика гибридной системы",
        tag: "Check Hybrid System",
        desc: "Полное сканирование всех электронных блоков управления, чтение и расшифровка кодов неисправностей, проверка остаточной ёмкости и разброса напряжения по парам элементов ВВБ под нагрузкой.",
    },
    {
        num: "02",
        title: "Ремонт, балансировка и обслуживание ВВБ",
        tag: "Высоковольтная батарея",
        desc: "Поэлементное тестирование банок на стенде, замена просевших секций, выравнивание заряда, чистка медных перемычек от окислов и ревизия системы охлаждения батареи.",
    },
    {
        num: "03",
        title: "Ремонт инверторов и конверторов",
        tag: "Силовая электроника",
        desc: "Диагностика силовой части, замена пробитых IGBT-модулей, проверка работы помпы охлаждения инвертора и цепей зарядки штатного 12В аккумулятора.",
    },
    {
        num: "04",
        title: "Обслуживание ДВС гибридных автомобилей",
        tag: "EGR | Дроссель | Впуск",
        desc: "Чистка дроссельной заслонки, клапана и теплообменника EGR, впускного коллектора и топливных форсунок. Устранение жёстких пинков и стуков при запуске и глушении двигателя.",
    },
    {
        num: "05",
        title: "Гибридные трансмиссии и электромоторы",
        tag: "MG1 / MG2 | Планетарка",
        desc: "Замена трансмиссионной жидкости в планетарной передаче и редукторах, проверка изоляции обмоток мотор-генераторов (MG1 / MG2) и датчиков положения ротора.",
    },
    {
        num: "06",
        title: "Комплексный осмотр гибрида перед покупкой",
        tag: "Выезд или в боксе",
        desc: "Проверка реального остатка ресурса ВВБ, состояния инвертора, истории сброшенных ошибок и фактических параметров работы силовой установки перед покупкой автомобиля.",
    },
];

const listContainer = document.getElementById("servicesList");
SERVICES.forEach((srv, idx) => {
    const item = document.createElement("div");
    item.className = idx === 0 ? "service-item active" : "service-item";
    item.innerHTML = `
    <button type="button" class="service-header">
      <div class="service-title-wrap">
        <span class="service-num">${srv.num}</span>
        <span class="service-title">${srv.title}</span>
      </div>
      <div class="service-meta">
        <span class="service-tag">${srv.tag}</span>
        <span class="service-toggle">+</span>
      </div>
    </button>
    <div class="service-body">
      <div class="service-body-inner">
        <p class="service-desc">${srv.desc}</p>
        <button type="button" class="btn-book-service" data-service="${srv.title}">Выбрать услугу</button>
      </div>
    </div>
  `;
    listContainer.appendChild(item);
});

document.querySelectorAll(".service-header").forEach((btn) => {
    btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const isActive = item.classList.contains("active");
        document
            .querySelectorAll(".service-item")
            .forEach((el) => el.classList.remove("active"));
        if (!isActive) item.classList.add("active");
    });
});

document.querySelectorAll(".btn-book-service").forEach((btn) => {
    btn.addEventListener("click", () => {
        const serviceName = btn.getAttribute("data-service");
        const symptomsField = document.getElementById("symptoms");
        if (symptomsField && !symptomsField.value.includes(serviceName)) {
            symptomsField.value = symptomsField.value
                ? `${serviceName}. ${symptomsField.value}`
                : `${serviceName}: `;
        }
        document.getElementById("lead").scrollIntoView({ behavior: "smooth" });
        symptomsField.focus();
    });
});

const form = document.getElementById("leadForm");
const statusBox = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");
const WORKER_URL = "https://" + "hybrid72-leads.fugetsu671.workers.dev";

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const car = document.getElementById("car").value.trim();
    const symptoms = document.getElementById("symptoms").value.trim();
    const errors =
        document.getElementById("errors").value.trim() || "Не указаны";
    const phone = document.getElementById("phone").value.trim();

    submitBtn.disabled = true;
    statusBox.className = "form-status";
    statusBox.textContent = "Отправляем заявку мастеру...";

    try {
        const response = await fetch(WORKER_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                auto: car,
                symptoms: symptoms,
                errors: errors,
                contact: phone,
            }),
        });
        const result = await response.json();
        if (response.ok && result.ok) {
            statusBox.className = "form-status success";
            statusBox.textContent = `Заявка №${result.id} принята! Мастер скоро свяжется с вами.`;
            form.reset();
        } else {
            throw new Error(result.error || "Ошибка сервера");
        }
    } catch (err) {
        statusBox.className = "form-status error";
        statusBox.textContent =
            "Не удалось отправить заявку. Позвоните нам по телефону +7 (909) 180-92-22.";
    } finally {
        submitBtn.disabled = false;
    }
});
