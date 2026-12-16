document.addEventListener("DOMContentLoaded", () => {
  const COMPARE_STORAGE_KEY = "armatech_compare_ids";
  const COMPARE_INITIALIZED_KEY = "armatech_compare_initialized";

  const workspace = document.getElementById("comparisonWorkspace");
  const clearBtn = document.getElementById("clearCompareBtn");
  const openAddBtn = document.getElementById("openAddProductBtn");
  const addModal = document.getElementById("addCompareModal");
  const closeAddModalBtn = document.getElementById("closeAddCompareModalBtn");
  const pickerList = document.getElementById("comparePickerList");

  const productsCatalog = [
    {
      id: "30s41nzh",
      modelCode: "30С41НЖ",
      shortModel: "30с41нж",
      title: "Задвижка клиновая фланцевая 30с41нж",
      summaryLine: "DN 100 • PN 16 • Сталь 25Л",
      skuShort: "Арт. ARM-30S41NJ",
      image: "images/Задвижка клиновая фланцевая 30с41нж.jpg",
      metrics: {
        pnBar: 16,
        maxTempC: 425,
        dnMaxMm: 300,
        materialRank: 2
      },
      specs: {
        type: "Задвижка клиновая",
        material: "Сталь 25Л",
        diameter: "DN 100 мм",
        pressure: "PN 16 (1,6 МПа)",
        temp: "до +425 °C",
        connection: "Фланцевое (ГОСТ 33259)",
        spindle: "Выдвижной",
        control: "Ручное (маховик)"
      }
    },
    {
      id: "30s64nzh-nonrising",
      modelCode: "30С64НЖ",
      shortModel: "30с64нж",
      title: "Задвижка стальная с невыдвижным шпинделем",
      summaryLine: "DN 100 • PN 25 • Сталь 20Л",
      skuShort: "Арт. ARM-30S64NJ",
      image: "images/Задвижка стальная с невыдвижным шпинделем 30с64нж.jpg",
      metrics: {
        pnBar: 25,
        maxTempC: 425,
        dnMaxMm: 250,
        materialRank: 2
      },
      specs: {
        type: "Задвижка клиновая",
        material: "Сталь 20Л",
        diameter: "DN 100 мм",
        pressure: "PN 25 (2,5 МПа)",
        temp: "до +425 °C",
        connection: "Фланцевое (ГОСТ 33259)",
        spindle: "Невыдвижной",
        control: "Ручное (маховик)"
      }
    },
    {
      id: "knife-gate-dn100",
      modelCode: "ШЗН-100",
      shortModel: "ШЗН-100",
      title: "Задвижка шиберная ножевая ДУ 100",
      summaryLine: "DN 100 • PN 10 • Сталь 20",
      skuShort: "Арт. ARM-KG-100",
      image: "images/Задвижка шиберная ножевая ДУ 100.jpg",
      metrics: {
        pnBar: 10,
        maxTempC: 120,
        dnMaxMm: 100,
        materialRank: 2
      },
      specs: {
        type: "Задвижка шиберная",
        material: "Сталь углеродистая",
        diameter: "DN 100 мм",
        pressure: "PN 10 (1,0 МПа)",
        temp: "до +120 °C",
        connection: "Межфланцевое",
        spindle: "Выдвижной",
        control: "Ручное (маховик)"
      }
    },
    {
      id: "30s941nzh",
      modelCode: "30С941НЖ",
      shortModel: "30с941нж",
      title: "Задвижка клиновая под приварку 30с941нж",
      summaryLine: "DN 200 • PN 40 • Сталь 25Л",
      skuShort: "Арт. ARM-30S941NJ",
      image: "images/Задвижка клиновая под приварку 30с941нж.jpg",
      metrics: {
        pnBar: 40,
        maxTempC: 425,
        dnMaxMm: 300,
        materialRank: 2
      },
      specs: {
        type: "Задвижка клиновая",
        material: "Сталь 25Л",
        diameter: "DN 200 мм",
        pressure: "PN 40 (4,0 МПа)",
        temp: "до +425 °C",
        connection: "Под приварку",
        spindle: "Выдвижной",
        control: "Электропривод"
      }
    },
    {
      id: "30ch6br",
      modelCode: "30Ч6БР",
      shortModel: "30ч6бр",
      title: "Задвижка чугунная параллельная 30ч6бр",
      summaryLine: "DN 100 • PN 10 • Чугун СЧ20",
      skuShort: "Арт. ARM-30CH6BR",
      image: "images/klin.jpg",
      metrics: {
        pnBar: 10,
        maxTempC: 225,
        dnMaxMm: 400,
        materialRank: 1
      },
      specs: {
        type: "Задвижка параллельная",
        material: "Чугун серый СЧ20",
        diameter: "DN 100 мм",
        pressure: "PN 10 (1,0 МПа)",
        temp: "до +225 °C",
        connection: "Фланцевое (ГОСТ 33259)",
        spindle: "Выдвижной",
        control: "Ручное (маховик)"
      }
    },
    {
      id: "ball-valve-11s67p",
      modelCode: "11С67П",
      shortModel: "11с67п",
      title: "Кран шаровой стальной фланцевый 11с67п",
      summaryLine: "DN 80 • PN 25 • Сталь 20",
      skuShort: "Арт. ARM-11S67P",
      image: "images/Кран шаровой стальной фланцевый 11с67п.jpg",
      metrics: {
        pnBar: 25,
        maxTempC: 200,
        dnMaxMm: 200,
        materialRank: 2
      },
      specs: {
        type: "Кран шаровой",
        material: "Сталь углеродистая",
        diameter: "DN 80 мм",
        pressure: "PN 25 (2,5 МПа)",
        temp: "до +200 °C",
        connection: "Фланцевое (ГОСТ 33259)",
        spindle: "Шток (поворот 90°)",
        control: "Ручное (рукоятка)"
      }
    },
    {
      id: "ball-valve-11nzh01p",
      modelCode: "11НЖ01П",
      shortModel: "11нж01п",
      title: "Кран шаровой нержавеющий муфтовый 11нж01п",
      summaryLine: "DN 50 • PN 40 • Сталь 12Х18Н10Т",
      skuShort: "Арт. ARM-11NZH01P",
      image: "images/Кран шаровой нержавеющий муфтовый 11нж01п.jpg",
      metrics: {
        pnBar: 40,
        maxTempC: 200,
        dnMaxMm: 100,
        materialRank: 3
      },
      specs: {
        type: "Кран шаровой",
        material: "Нержавеющая сталь",
        diameter: "DN 50 мм",
        pressure: "PN 40 (4,0 МПа)",
        temp: "до +200 °C",
        connection: "Муфтовое (резьба)",
        spindle: "Шток (поворот 90°)",
        control: "Ручное (рукоятка)"
      }
    },
    {
      id: "ball-valve-11b27p",
      modelCode: "11Б27П1",
      shortModel: "11б27п1",
      title: "Кран шаровой латунный полнопроходной 11б27п1",
      summaryLine: "DN 50 • PN 16 • Латунь ЛЦ40Сд",
      skuShort: "Арт. ARM-11B27P",
      image: "images/Кран шаровой латунный полнопроходной 11б27п1.jpg",
      metrics: {
        pnBar: 16,
        maxTempC: 150,
        dnMaxMm: 80,
        materialRank: 2
      },
      specs: {
        type: "Кран шаровой",
        material: "Латунь",
        diameter: "DN 50 мм",
        pressure: "PN 16 (1,6 МПа)",
        temp: "до +150 °C",
        connection: "Муфтовое (резьба)",
        spindle: "Шток (поворот 90°)",
        control: "Ручное (рычаг)"
      }
    },
    {
      id: "butterfly-32ch926r",
      modelCode: "32Ч926Р",
      shortModel: "32ч926р",
      title: "Затвор дисковый поворотный 32ч926р",
      summaryLine: "DN 100 • PN 16 • Чугун ВЧ40",
      skuShort: "Арт. ARM-32CH926R",
      image: "images/Затвор дисковый поворотный 32ч926р.jpg",
      metrics: {
        pnBar: 16,
        maxTempC: 120,
        dnMaxMm: 300,
        materialRank: 1
      },
      specs: {
        type: "Затвор дисковый",
        material: "Чугун серый",
        diameter: "DN 100 мм",
        pressure: "PN 16 (1,6 МПа)",
        temp: "до +120 °C",
        connection: "Межфланцевое",
        spindle: "Ось диска",
        control: "Ручное (рукоятка)"
      }
    },
    {
      id: "check-valve-19s47nzh",
      modelCode: "19С47НЖ",
      shortModel: "19с47нж",
      title: "Клапан обратный поворотный 19с47нж",
      summaryLine: "DN 100 • PN 40 • Сталь 25Л",
      skuShort: "Арт. ARM-19S47NJ",
      image: "images/Задвижка стальная 30с64нж DN 100.jpg",
      metrics: {
        pnBar: 40,
        maxTempC: 425,
        dnMaxMm: 300,
        materialRank: 2
      },
      specs: {
        type: "Клапан обратный",
        material: "Сталь углеродистая",
        diameter: "DN 100 мм",
        pressure: "PN 40 (4,0 МПа)",
        temp: "до +425 °C",
        connection: "Фланцевое (ГОСТ 33259)",
        spindle: "Ось захлопки",
        control: "Автоматическое (поток)"
      }
    }
  ];

  const productsById = Object.fromEntries(productsCatalog.map((item) => [item.id, item]));

  // Конфигурация строк таблицы: metricKey задаёт критерий преимущества ("больше = лучше")
  const specRows = [
    { label: "Тип арматуры", key: "type", metricKey: null },
    { label: "Материал корпуса", key: "material", metricKey: "materialRank" },
    { label: "Диаметр (DN)", key: "diameter", metricKey: "dnMaxMm" },
    { label: "Номинальное давление (PN)", key: "pressure", metricKey: "pnBar" },
    { label: "Температура рабочей среды", key: "temp", metricKey: "maxTempC" },
    { label: "Тип присоединения", key: "connection", metricKey: null },
    { label: "Конструкция шпинделя", key: "spindle", metricKey: null },
    { label: "Тип управления", key: "control", metricKey: null }
  ];

  function getCompareIds() {
    const initialized = localStorage.getItem(COMPARE_INITIALIZED_KEY) === "1";
    try {
      const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (raw === null && !initialized) {
        const defaults = ["30s41nzh", "30s64nzh-nonrising"];
        localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(defaults));
        localStorage.setItem(COMPARE_INITIALIZED_KEY, "1");
        return defaults;
      }
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((id) => Boolean(productsById[id])) : [];
    } catch {
      return [];
    }
  }

  function setCompareIds(ids) {
    const uniqueIds = Array.from(new Set(ids)).filter((id) => Boolean(productsById[id]));
    localStorage.setItem(COMPARE_INITIALIZED_KEY, "1");
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(uniqueIds));
    return uniqueIds;
  }

  // Возвращает Set индексов колонок, у которых значение строго превосходит остальные (при наличии разницы)
  function getAdvantageIndices(selectedProducts, metricKey) {
    const indices = new Set();
    if (!metricKey || selectedProducts.length < 2) return indices;

    const scores = selectedProducts.map((p) => Number(p.metrics[metricKey] ?? 0));
    const maxScore = Math.max(...scores);
    const minScore = Math.min(...scores);

    if (maxScore === minScore) return indices;

    scores.forEach((score, idx) => {
      if (score === maxScore) {
        indices.add(idx);
      }
    });

    return indices;
  }

  function renderComparison() {
    const ids = getCompareIds();
    const selectedProducts = ids.map((id) => productsById[id]);

    if (selectedProducts.length === 0) {
      workspace.innerHTML = `
        <div class="compare-empty-box">
          <p class="compare-empty-text">
            Список сравнения пуст. Нажмите <strong>«+ Добавить деталь»</strong> или перейдите в каталог, чтобы выбрать арматуру для сопоставления.
          </p>
          <a href="catalog.html" class="btn btn-primary">Перейти в каталог</a>
        </div>
      `;
      return;
    }

    const cardsHtml = `
      <div class="compare-cards-row">
        ${selectedProducts
          .map(
            (item) => `
          <article class="compare-product-card" data-id="${item.id}">
            <div class="compare-card-top">
              <div class="compare-card-thumb">
                <img src="${item.image}" alt="${item.title}" loading="lazy" />
              </div>

              <div class="compare-card-meta">
                <div class="compare-card-head-row">
                  <span class="compare-model-label">МОДЕЛЬ ${item.modelCode}</span>
                  <button
                    type="button"
                    class="compare-remove-card-btn"
                    data-remove-id="${item.id}"
                    aria-label="Удалить ${item.title} из сравнения"
                    title="Удалить из сравнения"
                  >
                    ×
                  </button>
                </div>

                <h2 class="compare-card-title">${item.title}</h2>
                <div class="compare-card-params">${item.summaryLine}</div>
              </div>
            </div>

            <div class="compare-card-footer">
              <a href="detail.html?id=${item.id}" class="compare-card-more">
                Подробнее <span aria-hidden="true">→</span>
              </a>
              <span class="compare-card-sku">${item.skuShort}</span>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;

    const tableRowsHtml = specRows
      .map((row) => {
        const advantageIdxSet = getAdvantageIndices(selectedProducts, row.metricKey);
        const hasAdvantage = advantageIdxSet.size > 0;

        return `
          <tr class="${hasAdvantage ? "is-highlight-row" : ""}">
            <th scope="row" class="compare-spec-label">${row.label}</th>
            ${selectedProducts
              .map((p, idx) => {
                const isAdvantage = advantageIdxSet.has(idx);
                return `<td class="compare-spec-cell ${isAdvantage ? "is-advantage" : ""}">${p.specs[row.key]}</td>`;
              })
              .join("")}
          </tr>
        `;
      })
      .join("");

    const tableHtml = `
      <div class="compare-table-panel">
        <table class="compare-table">
          <thead>
            <tr>
              <th scope="col" class="compare-th-param">Характеристика</th>
              ${selectedProducts
                .map(
                  (p) =>
                    `<th scope="col" class="compare-th-model">${p.shortModel}</th>`
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${tableRowsHtml}
          </tbody>
        </table>
        <div class="compare-table-footnote">
          Преимущества одной детали над другой выделены цветом для удобного сопоставления при проектировании узла.
        </div>
      </div>
    `;

    workspace.innerHTML = `<div class="compare-sheet">${cardsHtml}${tableHtml}</div>`;
  }

  function renderPickerList() {
    const activeSet = new Set(getCompareIds());
    pickerList.innerHTML = productsCatalog
      .map((item) => {
        const isAdded = activeSet.has(item.id);
        return `
          <div class="compare-picker-item">
            <div class="compare-picker-info">
              <div class="compare-picker-title">${item.title}</div>
              <div class="compare-picker-sub">${item.summaryLine} • ${item.skuShort}</div>
            </div>
            <button
              type="button"
              class="btn ${isAdded ? "btn-secondary" : "btn-primary"} compare-picker-action"
              data-toggle-id="${item.id}"
            >
              ${isAdded ? "Убрать" : "Добавить"}
            </button>
          </div>
        `;
      })
      .join("");
  }

  function openAddModal() {
    if (!addModal) return;
    renderPickerList();
    addModal.hidden = false;
  }

  function closeAddModal() {
    if (!addModal) return;
    addModal.hidden = true;
  }

  workspace.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove-id]");
    if (!removeBtn) return;
    const id = removeBtn.getAttribute("data-remove-id");
    const nextIds = getCompareIds().filter((itemId) => itemId !== id);
    setCompareIds(nextIds);
    renderComparison();
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      setCompareIds([]);
      renderComparison();
    });
  }

  if (openAddBtn) {
    openAddBtn.addEventListener("click", openAddModal);
  }

  if (closeAddModalBtn) {
    closeAddModalBtn.addEventListener("click", closeAddModal);
  }

  if (addModal) {
    addModal.addEventListener("click", (event) => {
      if (event.target === addModal) {
        closeAddModal();
      }
    });
  }

  if (pickerList) {
    pickerList.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-toggle-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-toggle-id");
      const currentSet = new Set(getCompareIds());

      if (currentSet.has(id)) {
        currentSet.delete(id);
      } else {
        currentSet.add(id);
      }

      setCompareIds(Array.from(currentSet));
      renderComparison();
      renderPickerList();
    });
  }

  renderComparison();
});