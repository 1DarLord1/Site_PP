document.addEventListener("DOMContentLoaded", () => {
  const COMPARE_STORAGE_KEY = "armatech_compare_ids";
  const SAVED_CALCS_KEY = "armatech_saved_calculations";

  const form = document.getElementById("calculatorForm");
  const typeSelect = document.getElementById("calcTypeSelect");
  const pressureInput = document.getElementById("calcPressureInput");
  const diameterInput = document.getElementById("calcDiameterInput");
  const materialSelect = document.getElementById("calcMaterialSelect");
  const temperatureInput = document.getElementById("calcTemperatureInput");
  const mediumSelect = document.getElementById("calcMediumSelect");

  const foundCountEl = document.getElementById("calcFoundCount");
  const resultsListEl = document.getElementById("calcResultsList");
  const saveBtn = document.getElementById("saveCalcBtn");
  const saveStatusEl = document.getElementById("calcSaveStatus");

  const valveItems = [
    {
      id: "30s41nzh",
      title: "Задвижка клиновая фланцевая 30с41нж",
      calcType: "Задвижка клиновая",
      materialCategory: "Сталь углеродистая",
      specsLine: "DN 100 • PN 16 (1,6 МПа) • Сталь 25Л",
      subLine: "Присоединение: фланцевое по ГОСТ 33259",
      dnMin: 50,
      dnMax: 300,
      pnMax: 16,
      image: "images/Задвижка клиновая фланцевая 30с41нж.jpg",
      matchReason:
        "DN 100 и PN 16 входят в рабочий диапазон серии. Рекомендуется для трубопроводов воды, пара и неагрессивных сред."
    },
    {
      id: "30s64nzh-nonrising",
      title: "Задвижка стальная с невыдвижным шпинделем 30с64нж",
      calcType: "Задвижка клиновая",
      materialCategory: "Сталь углеродистая",
      specsLine: "DN 100 • PN 25 (2,5 МПа) • Сталь 20Л",
      subLine: "Конструкция: с невыдвижным шпинделем",
      dnMin: 80,
      dnMax: 250,
      pnMax: 25,
      image: "images/Задвижка стальная с невыдвижным шпинделем 30с64нж.jpg",
      matchReason:
        "запас по давлению до PN 25. Компактная строительная высота для ограниченных монтажных зон."
    },
    {
      id: "knife-gate-dn100",
      title: "Задвижка шиберная ножевая ДУ 100",
      calcType: "Задвижка шиберная",
      materialCategory: "Сталь углеродистая",
      specsLine: "DN 100 • PN 10 (1,0 МПа) • Сталь 20",
      subLine: "Присоединение: межфланцевое",
      dnMin: 50,
      dnMax: 300,
      pnMax: 10,
      image: "images/Задвижка шиберная ножевая ДУ 100.jpg",
      matchReason:
        "Подходит для сред с механическими примесями, шлама и сточных вод при соответствующем давлении."
    },
    {
      id: "30s941nzh",
      title: "Задвижка клиновая под приварку 30с941нж",
      calcType: "Задвижка клиновая",
      materialCategory: "Сталь углеродистая",
      specsLine: "DN 150–300 • PN 40 (4,0 МПа) • Сталь 25Л",
      subLine: "Присоединение: под приварку, электропривод",
      dnMin: 150,
      dnMax: 300,
      pnMax: 40,
      image: "images/Задвижка клиновая под приварку 30с941нж.jpg",
      matchReason:
        "Рассчитана на повышенные давления до PN 40 и магистральные линии с дистанционным управлением."
    },
    {
      id: "30ch6br",
      title: "Задвижка чугунная параллельная 30ч6бр",
      calcType: "Задвижка параллельная",
      materialCategory: "Чугун серый",
      specsLine: "DN 50–400 • PN 10 (1,0 МПа) • Чугун СЧ20",
      subLine: "Присоединение: фланцевое по ГОСТ 33259",
      dnMin: 50,
      dnMax: 400,
      pnMax: 10,
      image: "images/klin.jpg",
      matchReason:
        "Оптимальна для систем холодного и горячего водоснабжения при рабочем давлении до PN 10."
    },
    {
      id: "ball-valve-11s67p",
      title: "Кран шаровой стальной фланцевый 11с67п",
      calcType: "Кран шаровой",
      materialCategory: "Сталь углеродистая",
      specsLine: "DN 50–200 • PN 25 (2,5 МПа) • Сталь 20",
      subLine: "Присоединение: фланцевое по ГОСТ 33259",
      dnMin: 50,
      dnMax: 200,
      pnMax: 25,
      image: "images/Кран шаровой стальной фланцевый 11с67п.jpg",
      matchReason:
        "Обеспечивает быстрое перекрытие потока поворотом рукоятки на 90° с малым гидравлическим сопротивлением."
    },
    {
      id: "ball-valve-11nzh01p",
      title: "Кран шаровой нержавеющий муфтовый 11нж01п",
      calcType: "Кран шаровой",
      materialCategory: "Нержавеющая сталь",
      specsLine: "DN 15–100 • PN 40 (4,0 МПа) • Сталь 12Х18Н10Т",
      subLine: "Присоединение: муфтовое (резьбовое)",
      dnMin: 15,
      dnMax: 100,
      pnMax: 40,
      image: "images/Кран шаровой нержавеющий муфтовый 11нж01п.jpg",
      matchReason:
        "Коррозионностойкое исполнение для агрессивных сред и повышенного давления до PN 40."
    },
    {
      id: "ball-valve-11b27p",
      title: "Кран шаровой латунный полнопроходной 11б27п1",
      calcType: "Кран шаровой",
      materialCategory: "Латунь",
      specsLine: "DN 15–80 • PN 16 (1,6 МПа) • Латунь ЛЦ40Сд",
      subLine: "Присоединение: муфтовое (резьбовое)",
      dnMin: 15,
      dnMax: 80,
      pnMax: 16,
      image: "images/Кран шаровой латунный полнопроходной 11б27п1.jpg",
      matchReason:
        "Компактный полнопроходной кран для систем водоснабжения и отопления до PN 16."
    },
    {
      id: "butterfly-32ch926r",
      title: "Затвор дисковый поворотный межфланцевый 32ч926р",
      calcType: "Затвор дисковый",
      materialCategory: "Чугун серый",
      specsLine: "DN 40–300 • PN 16 (1,6 МПа) • Чугун ВЧ40",
      subLine: "Присоединение: межфланцевое",
      dnMin: 40,
      dnMax: 300,
      pnMax: 16,
      image: "images/Затвор дисковый поворотный 32ч926р.jpg",
      matchReason:
        "Лёгкий и компактный поворотный затвор для перекрытия и частичного регулирования потока."
    },
    {
      id: "check-valve-19s47nzh",
      title: "Клапан обратный поворотный 19с47нж",
      calcType: "Клапан обратный",
      materialCategory: "Сталь углеродистая",
      specsLine: "DN 50–300 • PN 40 (4,0 МПа) • Сталь 25Л",
      subLine: "Присоединение: фланцевое по ГОСТ 33259",
      dnMin: 50,
      dnMax: 300,
      pnMax: 40,
      image: "images/Задвижка стальная 30с64нж DN 100.jpg",
      matchReason:
        "Автоматически защищает трубопровод и насосы от обратного потока при давлении до PN 40."
    }
  ];

  let currentMatchedItems = [];

  function parseRequiredPn(rawText) {
    if (!rawText || !rawText.trim()) return null;
    const normalized = rawText.replace(",", ".");

    // Если явно указано "PN 16" или "pn16"
    const pnMatch = normalized.match(/pn\s*(\d+(?:\.\d+)?)/i);
    if (pnMatch) {
      return Number(pnMatch[1]);
    }

    // Извлекаем первое число: если <= 6, считаем что введено в МПа (1 МПа ≈ 10 бар/PN)
    const numMatch = normalized.match(/(\d+(?:\.\d+)?)/);
    if (!numMatch) return null;

    const value = Number(numMatch[1]);
    if (Number.isNaN(value) || value <= 0) return null;

    return value <= 6 ? Math.round(value * 10) : value;
  }

  function getCompareIds() {
    try {
      const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function setCompareIds(ids) {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  }

  function formatFoundLabel(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return `Найдено: ${count} деталь`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
      return `Найдено: ${count} детали`;
    }
    return `Найдено: ${count} деталей`;
  }

  function renderResults(items) {
    currentMatchedItems = items;
    foundCountEl.textContent = formatFoundLabel(items.length);

    if (items.length === 0) {
      resultsListEl.innerHTML = `
        <div class="calc-empty-state">
          По заданным параметрам подходящая арматура не найдена. Измените тип, диаметр DN, давление PN или материал и нажмите «Рассчитать».
        </div>
      `;
      return;
    }

    const compareSet = new Set(getCompareIds());

    resultsListEl.innerHTML = items
      .map((item) => {
        const isAdded = compareSet.has(item.id);
        return `
          <article class="calc-result-card" data-id="${item.id}">
            <div class="calc-result-top">
              <div class="calc-result-thumb">
                <img src="${item.image}" alt="${item.title}" loading="lazy" />
              </div>

              <div class="calc-result-info">
                <h3 class="calc-result-title">${item.title}</h3>
                <div class="calc-result-line">Характеристики: ${item.specsLine}</div>
                <div class="calc-result-line">${item.subLine}</div>
                <a href="detail.html?id=${item.id}" class="calc-result-more">
                  Подробнее <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div class="calc-result-reason">
              <strong>Соответствие базовым параметрам:</strong> ${item.matchReason}
            </div>

            <div class="calc-hint-box calc-suitability-note">
              Условия эксплуатации: ${temperatureInput.value} °C, среда — ${mediumSelect.value}. Совместимость с указанной температурой и средой не подтверждена каталогом калькулятора. Перед применением проверьте допустимые параметры корпуса, уплотнений и комплектующих в документации производителя.
            </div>

            <div class="calc-result-actions">
              <button
                type="button"
                class="calc-compare-btn ${isAdded ? "is-added" : ""}"
                data-compare-id="${item.id}"
              >
                ${isAdded ? "В сравнении" : "Добавить к сравнению"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function runCalculation() {
    const selectedTemperature = temperatureInput.value.trim();
    if (selectedTemperature === "" || !Number.isFinite(Number(selectedTemperature))) {
      temperatureInput.setCustomValidity("Укажите рабочую температуру числом.");
      temperatureInput.reportValidity();
      return;
    }
    temperatureInput.setCustomValidity("");

    const selectedType = typeSelect.value;
    const selectedMaterial = materialSelect.value;
    const dnRaw = diameterInput.value.trim();
    const requiredDn = dnRaw !== "" ? Number(dnRaw) : null;
    const requiredPn = parseRequiredPn(pressureInput.value);

    const matched = valveItems.filter((item) => {
      if (selectedType && item.calcType !== selectedType) return false;
      if (selectedMaterial && item.materialCategory !== selectedMaterial) return false;

      if (requiredDn !== null && !Number.isNaN(requiredDn) && requiredDn > 0) {
        if (requiredDn < item.dnMin || requiredDn > item.dnMax) return false;
      }

      if (requiredPn !== null && item.pnMax < requiredPn) {
        return false;
      }

      return true;
    });

    renderResults(matched);
    if (saveStatusEl) {
      saveStatusEl.textContent = "";
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runCalculation();
  });

  resultsListEl.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-compare-id]");
    if (!btn) return;

    const id = btn.getAttribute("data-compare-id");
    const ids = new Set(getCompareIds());

    if (ids.has(id)) {
      ids.delete(id);
      btn.classList.remove("is-added");
      btn.textContent = "Добавить к сравнению";
    } else {
      ids.add(id);
      btn.classList.add("is-added");
      btn.textContent = "В сравнении";
    }

    setCompareIds(Array.from(ids));
  });

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const record = {
        id: `calc-${Date.now()}`,
        createdAt: new Date().toLocaleString("ru-RU"),
        params: {
          type: typeSelect.value,
          pressure: pressureInput.value.trim(),
          diameter: diameterInput.value.trim(),
          material: materialSelect.value,
          temperature: temperatureInput.value.trim(),
          medium: mediumSelect.value
        },
        matchedIds: currentMatchedItems.map((item) => item.id)
      };

      try {
        const existingRaw = localStorage.getItem(SAVED_CALCS_KEY);
        const existing = existingRaw ? JSON.parse(existingRaw) : [];
        const nextList = Array.isArray(existing) ? [record, ...existing].slice(0, 20) : [record];
        localStorage.setItem(SAVED_CALCS_KEY, JSON.stringify(nextList));
      } catch {
        // ignore storage quota errors
      }

      if (saveStatusEl) {
        saveStatusEl.textContent = `Расчёт сохранён (${currentMatchedItems.length} поз.)`;
      }
    });
  }

  runCalculation();
});