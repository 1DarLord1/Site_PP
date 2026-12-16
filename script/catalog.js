document.addEventListener("DOMContentLoaded", () => {
  const COMPARE_STORAGE_KEY = "armatech_compare_ids";

  const catalogProducts = [
    {
      id: "30s41nzh",
      title: "Задвижка клиновая фланцевая 30с41нж",
      category: "Задвижки",
      typeLabel: "задвижка клиновая",
      materialCategory: "Сталь углеродистая",
      materialLabel: "углеродистая сталь 25Л",
      dnMin: 50,
      dnMax: 300,
      dnText: "DN 50–300",
      pnText: "PN 16 (1,6 МПа)",
      image: "images/Задвижка клиновая фланцевая 30с41нж.jpg"
    },
    {
      id: "30s64nzh-nonrising",
      title: "Задвижка стальная с невыдвижным шпинделем 30с64нж",
      category: "Задвижки",
      typeLabel: "задвижка клиновая",
      materialCategory: "Сталь углеродистая",
      materialLabel: "сталь 20Л",
      dnMin: 80,
      dnMax: 250,
      dnText: "DN 80–250",
      pnText: "PN 25 (2,5 МПа)",
      image: "images/Задвижка стальная с невыдвижным шпинделем 30с64нж.jpg"
    },
    {
      id: "knife-gate-dn100",
      title: "Задвижка шиберная ножевая ДУ 100",
      category: "Задвижки",
      typeLabel: "задвижка шиберная",
      materialCategory: "Сталь углеродистая",
      materialLabel: "сталь углеродистая",
      dnMin: 100,
      dnMax: 100,
      dnText: "DN 100",
      pnText: "PN 10 (1,0 МПа)",
      image: "images/Задвижка шиберная ножевая ДУ 100.jpg"
    },
    {
      id: "30s941nzh",
      title: "Задвижка клиновая под приварку 30с941нж",
      category: "Задвижки",
      typeLabel: "задвижка клиновая с электроприводом",
      materialCategory: "Сталь углеродистая",
      materialLabel: "сталь 25Л",
      dnMin: 150,
      dnMax: 300,
      dnText: "DN 150–300",
      pnText: "PN 40 (4,0 МПа)",
      image: "images/Задвижка клиновая под приварку 30с941нж.jpg"
    },
    {
      id: "30ch6br",
      title: "Задвижка чугунная параллельная двухдисковая 30ч6бр",
      category: "Задвижки",
      typeLabel: "задвижка параллельная",
      materialCategory: "Чугун серый",
      materialLabel: "серый чугун СЧ20",
      dnMin: 50,
      dnMax: 400,
      dnText: "DN 50–400",
      pnText: "PN 10 (1,0 МПа)",
      image: "images/klin.jpg"
    },
    {
      id: "ball-valve-11s67p",
      title: "Кран шаровой стальной фланцевый 11с67п",
      category: "Шаровые краны",
      typeLabel: "кран шаровой полнопроходной",
      materialCategory: "Сталь углеродистая",
      materialLabel: "углеродистая сталь 20",
      dnMin: 50,
      dnMax: 200,
      dnText: "DN 50–200",
      pnText: "PN 25 (2,5 МПа)",
      image: "images/Кран шаровой стальной фланцевый 11с67п.jpg"
    },
    {
      id: "ball-valve-11nzh01p",
      title: "Кран шаровой нержавеющий муфтовый 11нж01п",
      category: "Шаровые краны",
      typeLabel: "кран шаровой муфтовый",
      materialCategory: "Нержавеющая сталь",
      materialLabel: "нержавеющая сталь 12Х18Н10Т",
      dnMin: 15,
      dnMax: 100,
      dnText: "DN 15–100",
      pnText: "PN 40 (4,0 МПа)",
      image: "images/Кран шаровой нержавеющий муфтовый 11нж01п.jpg"
    },
    {
      id: "ball-valve-11b27p",
      title: "Кран шаровой латунный полнопроходной 11б27п1",
      category: "Шаровые краны",
      typeLabel: "кран шаровой муфтовый",
      materialCategory: "Латунь",
      materialLabel: "латунь ЛЦ40Сд",
      dnMin: 15,
      dnMax: 80,
      dnText: "DN 15–80",
      pnText: "PN 16 (1,6 МПа)",
      image: "images/Кран шаровой латунный полнопроходной 11б27п1.jpg"
    },
    {
      id: "butterfly-32ch926r",
      title: "Затвор дисковый поворотный межфланцевый 32ч926р",
      category: "Затворы дисковые",
      typeLabel: "затвор поворотный дисковый",
      materialCategory: "Чугун серый",
      materialLabel: "чугун ВЧ40 / СЧ20",
      dnMin: 40,
      dnMax: 300,
      dnText: "DN 40–300",
      pnText: "PN 16 (1,6 МПа)",
      image: "images/Затвор дисковый поворотный межфланцевый 32ч926р.jpg"
    },
    {
      id: "check-valve-19s47nzh",
      title: "Клапан обратный поворотный фланцевый 19с47нж",
      category: "Клапаны обратные",
      typeLabel: "клапан обратный однодисковый",
      materialCategory: "Сталь углеродистая",
      materialLabel: "углеродистая сталь 25Л",
      dnMin: 50,
      dnMax: 300,
      dnText: "DN 50–300",
      pnText: "PN 40 (4,0 МПа)",
      image: "images/Задвижка стальная 30с64нж DN 100.jpg"
    }
  ];

  const filterForm = document.getElementById("catalogFilterForm");
  const resetFilterBtn = document.getElementById("resetFilterBtn");
  const dnFromInput = document.getElementById("dnFromInput");
  const dnToInput = document.getElementById("dnToInput");
  const itemsContainer = document.getElementById("catalogItemsContainer");
  const countText = document.getElementById("catalogCountText");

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

  function formatPositionsCount(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;

    if (mod10 === 1 && mod100 !== 11) {
      return `Найдено: ${count} позиция`;
    }
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
      return `Найдено: ${count} позиции`;
    }
    return `Найдено: ${count} позиций`;
  }

  function renderProducts(items) {
    countText.textContent = formatPositionsCount(items.length);
    const compareSet = new Set(getCompareIds());

    if (items.length === 0) {
      itemsContainer.innerHTML = `
        <div class="catalog-empty-state">
          По выбранным параметрам детали не найдены. Попробуйте изменить условия фильтрации или нажать «Сбросить».
        </div>
      `;
      return;
    }

    itemsContainer.innerHTML = items
      .map((item) => {
        const isCompared = compareSet.has(item.id);
        return `
          <article class="catalog-item-card" data-id="${item.id}">
            <div class="catalog-item-media">
              <img src="${item.image}" alt="${item.title}" loading="lazy" />
            </div>

            <div class="catalog-item-info">
              <h3 class="catalog-item-title">${item.title}</h3>
              <ul class="catalog-item-specs">
                <li>Тип: <span>${item.typeLabel}</span></li>
                <li>Материал: <span>${item.materialLabel}</span></li>
                <li>Параметры: <span>${item.dnText} • ${item.pnText}</span></li>
              </ul>
              <a href="detail.html?id=${item.id}" class="catalog-item-more">
                Подробнее <span aria-hidden="true">→</span>
              </a>
            </div>

            <button
              type="button"
              class="catalog-item-compare-btn ${isCompared ? "is-added" : ""}"
              data-compare-id="${item.id}"
            >
              ${isCompared ? "В сравнении" : "К сравнению"}
            </button>
          </article>
        `;
      })
      .join("");
  }

  function applyFilters() {
    const selectedTypes = Array.from(
      filterForm.querySelectorAll('input[name="type"]:checked')
    ).map((checkbox) => checkbox.value);

    const selectedMaterials = Array.from(
      filterForm.querySelectorAll('input[name="material"]:checked')
    ).map((checkbox) => checkbox.value);

    const dnFromVal = dnFromInput.value.trim();
    const dnToVal = dnToInput.value.trim();
    const dnFrom = dnFromVal !== "" ? Number(dnFromVal) : null;
    const dnTo = dnToVal !== "" ? Number(dnToVal) : null;

    const filteredItems = catalogProducts.filter((product) => {
      if (selectedTypes.length > 0 && !selectedTypes.includes(product.category)) {
        return false;
      }

      if (
        selectedMaterials.length > 0 &&
        !selectedMaterials.includes(product.materialCategory)
      ) {
        return false;
      }

      if (dnFrom !== null && !Number.isNaN(dnFrom) && product.dnMax < dnFrom) {
        return false;
      }

      if (dnTo !== null && !Number.isNaN(dnTo) && product.dnMin > dnTo) {
        return false;
      }

      return true;
    });

    renderProducts(filteredItems);
  }

  filterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyFilters();
  });

  resetFilterBtn.addEventListener("click", () => {
    filterForm.reset();
    renderProducts(catalogProducts);
  });

  itemsContainer.addEventListener("click", (event) => {
    const compareBtn = event.target.closest("[data-compare-id]");
    if (!compareBtn) return;

    const id = compareBtn.getAttribute("data-compare-id");
    const currentIds = new Set(getCompareIds());

    if (currentIds.has(id)) {
      currentIds.delete(id);
      compareBtn.classList.remove("is-added");
      compareBtn.textContent = "К сравнению";
    } else {
      currentIds.add(id);
      compareBtn.classList.add("is-added");
      compareBtn.textContent = "В сравнении";
    }

    setCompareIds(Array.from(currentIds));
  });

  renderProducts(catalogProducts);
});