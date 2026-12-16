document.addEventListener("DOMContentLoaded", () => {
  const COMPARE_STORAGE_KEY = "armatech_compare_ids";

  const productsDatabase = {
    "30s41nzh": {
      title: "Задвижка клиновая фланцевая 30с41нж",
      category: "Задвижки",
      shortTitle: "30с41нж",
      sku: "Артикул: ARM-30S41NJ-100 • Фланцевое присоединение",
      image: "images/Задвижка клиновая фланцевая 30с41нж.jpg",
      desc: `
        <p>Клиновая задвижка с выдвижным шпинделем предназначена для полного перекрытия потока рабочей среды в трубопроводных системах.</p>
        <p>Применяется в системах холодного и горячего водоснабжения, тепловых сетях, нефтегазовой и промышленной инфраструктуре. Не используется в качестве регулирующего элемента.</p>
        <p>Установочное положение: любое, кроме направления шпинделем вниз.</p>
      `,
      specs: {
        type: "Задвижка клиновая",
        material: "Сталь 25Л",
        diameter: "DN 100 мм",
        pressure: "PN 16 (1,6 МПа)",
        temp: "до +425 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Литой корпус с присоединительными фланцами." },
        { name: "Крышка", desc: "Герметизирует верхнюю часть корпуса и узел." },
        { name: "Затвор (клин)", desc: "Перекрывает проходное сечение при опускании." },
        { name: "Шпиндель", desc: "Передаёт крутящее и осевое усилие на затвор." },
        { name: "Маховик управления", desc: "Ручной привод открытия и закрытия арматуры." }
      ]
    },

    "30s64nzh-nonrising": {
      title: "Задвижка стальная с невыдвижным шпинделем 30с64нж",
      category: "Задвижки",
      shortTitle: "30с64нж",
      sku: "Артикул: ARM-30S64NJ-150 • Фланцевое присоединение",
      image: "images/Задвижка стальная с невыдвижным шпинделем 30с64нж.jpg",
      desc: `
        <p>Стальная клиновая задвижка с невыдвижным шпинделем применяется в качестве запорного устройства на трубопроводах воды, пара, нефти и нефтепродуктов.</p>
        <p>Компактная строительная высота по шпинделю позволяет использовать её в местах с ограниченным монтажным пространством.</p>
        <p>Установочное положение: любое, кроме направления шпинделем вниз.</p>
      `,
      specs: {
        type: "Задвижка клиновая",
        material: "Сталь 20Л",
        diameter: "DN 80–250 мм",
        pressure: "PN 25 (2,5 МПа)",
        temp: "до +425 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Стальной литой корпус с фланцами." },
        { name: "Крышка", desc: "Верхняя крышка с сальниковым уплотнением." },
        { name: "Затвор (клин)", desc: "Жёсткий или упругий клин для перекрытия потока." },
        { name: "Шпиндель", desc: "Невыдвижной шпиндель с резьбовой втулкой." },
        { name: "Маховик управления", desc: "Ручной привод управления затвором." }
      ]
    },

    "knife-gate-dn100": {
      title: "Задвижка шиберная ножевая ДУ 100",
      category: "Задвижки",
      shortTitle: "Ножевая ДУ 100",
      sku: "Артикул: ARM-KG-100 • Межфланцевое присоединение",
      image: "images/Задвижка шиберная ножевая ДУ 100.jpg",
      desc: `
        <p>Шиберная ножевая задвижка предназначена для перекрытия потоков сточных вод, пульп, шлама и вязких сред с твёрдыми включениями.</p>
        <p>Заострённая нижняя кромка шибера при закрытии разрезает волокнистые и плотные частицы в потоке.</p>
        <p>Монтаж допускается в горизонтальном и вертикальном положениях.</p>
      `,
      specs: {
        type: "Задвижка шиберная",
        material: "Сталь углеродистая",
        diameter: "DN 100 мм",
        pressure: "PN 10 (1,0 МПа)",
        temp: "до +120 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Компактный корпус с направляющими для шибера." },
        { name: "Крышка", desc: "Верхний узел с уплотнением штока." },
        { name: "Затвор (шибер)", desc: "Плоский нож, перекрывающий проходное сечение." },
        { name: "Шпиндель", desc: "Ходовой винт для перемещения шибера." },
        { name: "Маховик управления", desc: "Ручной привод открытия и закрытия." }
      ]
    },

    "30s941nzh": {
      title: "Задвижка клиновая под приварку 30с941нж",
      category: "Задвижки",
      shortTitle: "30с941нж",
      sku: "Артикул: ARM-30S941NJ-200 • Под приварку",
      image: "images/Задвижка клиновая под приварку 30с941нж.jpg",
      desc: `
        <p>Задвижка клиновая с электроприводом и присоединением под приварку рассчитана на работу на ответственных магистральных и технологических линиях.</p>
        <p>Приварное соединение снижает риск протечек при повышенном давлении и температуре рабочей среды.</p>
        <p>Установочное положение: шпинделем вверх или с наклоном согласно паспорту привода.</p>
      `,
      specs: {
        type: "Задвижка клиновая с электроприводом",
        material: "Сталь 25Л",
        diameter: "DN 150–300 мм",
        pressure: "PN 40 (4,0 МПа)",
        temp: "до +425 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Стальной корпус с патрубками под приварку." },
        { name: "Крышка", desc: "Герметичная крышка узла затвора." },
        { name: "Затвор (клин)", desc: "Клиновой затвор с уплотнительными кольцами." },
        { name: "Шпиндель", desc: "Передаёт усилие от привода к клину." },
        { name: "Электропривод", desc: "Автоматизированный привод управления." }
      ]
    },

    "30ch6br": {
      title: "Задвижка чугунная параллельная двухдисковая 30ч6бр",
      category: "Задвижки",
      shortTitle: "30ч6бр",
      sku: "Артикул: ARM-30CH6BR-100 • Фланцевое присоединение",
      image: "images/klin.jpg",
      desc: `
        <p>Чугунная параллельная двухдисковая задвижка с выдвижным шпинделем широко применяется в системах водоснабжения и теплоснабжения.</p>
        <p>Двухдисковый затвор обеспечивает плотное прилегание к седлам корпуса при перекрытии потока.</p>
        <p>Установочное положение: любое, кроме направления шпинделем вниз.</p>
      `,
      specs: {
        type: "Задвижка параллельная",
        material: "Серый чугун СЧ20",
        diameter: "DN 50–400 мм",
        pressure: "PN 10 (1,0 МПа)",
        temp: "до +225 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Чугунный литой корпус с фланцами." },
        { name: "Крышка", desc: "Верхняя крышка с сальниковой камерой." },
        { name: "Затвор (диски)", desc: "Два диска с распорным клиновым механизмом." },
        { name: "Шпиндель", desc: "Выдвижной шпиндель с трапецеидальной резьбой." },
        { name: "Маховик управления", desc: "Ручной маховик для управления арматурой." }
      ]
    },

    "ball-valve-11s67p": {
      title: "Кран шаровой стальной фланцевый 11с67п",
      category: "Шаровые краны",
      shortTitle: "11с67п",
      sku: "Артикул: ARM-11S67P-050 • Фланцевое присоединение",
      image: "images/Кран шаровой стальной фланцевый 11с67п.jpg",
      desc: `
        <p>Полнопроходной шаровой кран предназначен для быстрого перекрытия потока воды, газа и неагрессивных сред в системах отопления и водоснабжения.</p>
        <p>Полнопроходная конструкция минимизирует гидравлическое сопротивление трубопровода.</p>
        <p>Допускается установка в любом пространственном положении.</p>
      `,
      specs: {
        type: "Кран шаровой полнопроходной",
        material: "Углеродистая сталь 20",
        diameter: "DN 50–200 мм",
        pressure: "PN 25 (2,5 МПа)",
        temp: "до +200 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Стальной корпус с присоединительными фланцами." },
        { name: "Уплотнение штока", desc: "Многоконтурное уплотнение шпинделя." },
        { name: "Затвор (шар)", desc: "Полированный шар со сквозным отверстием." },
        { name: "Шток", desc: "Передаёт поворот от рукоятки к шару." },
        { name: "Рукоятка управления", desc: "Рычаг поворота на 90° для открытия/закрытия." }
      ]
    },

    "ball-valve-11nzh01p": {
      title: "Кран шаровой нержавеющий муфтовый 11нж01п",
      category: "Шаровые краны",
      shortTitle: "11нж01п",
      sku: "Артикул: ARM-11NZH01P-025 • Муфтовое присоединение",
      image: "images/Кран шаровой нержавеющий муфтовый 11нж01п.jpg",
      desc: `
        <p>Муфтовый шаровой кран из коррозионностойкой стали применяется в химической, пищевой, теплоэнергетической и других отраслях.</p>
        <p>Устойчив к воздействию агрессивных и слабоагрессивных рабочих сред.</p>
        <p>Монтаж выполняется на резьбовые участки трубопровода.</p>
      `,
      specs: {
        type: "Кран шаровой муфтовый",
        material: "Нержавеющая сталь 12Х18Н10Т",
        diameter: "DN 15–100 мм",
        pressure: "PN 40 (4,0 МПа)",
        temp: "до +200 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Корпус из нержавеющей стали с внутренней резьбой." },
        { name: "Седловые кольца", desc: "Уплотнительные кольца из фторопласта." },
        { name: "Затвор (шар)", desc: "Шар из нержавеющей стали." },
        { name: "Шток", desc: "Шток с защитой от выбивания давлением." },
        { name: "Рукоятка управления", desc: "Рычаг управления с фиксацией положений." }
      ]
    },

    "ball-valve-11b27p": {
      title: "Кран шаровой латунный полнопроходной 11б27п1",
      category: "Шаровые краны",
      shortTitle: "11б27п1",
      sku: "Артикул: ARM-11B27P-020 • Резьбовое присоединение",
      image: "images/Кран шаровой латунный полнопроходной 11б27п1.jpg",
      desc: `
        <p>Латунный шаровой кран используется в системах хозяйственно-питьевого водоснабжения, отопления и кондиционирования.</p>
        <p>Отличается компактными размерами, надёжной герметичностью класса «А» и простотой монтажа.</p>
        <p>Допускается установка в любом положении.</p>
      `,
      specs: {
        type: "Кран шаровой муфтовый",
        material: "Латунь ЛЦ40Сд",
        diameter: "DN 15–80 мм",
        pressure: "PN 16 (1,6 МПа)",
        temp: "до +150 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Кованый латунный корпус с резьбовыми патрубками." },
        { name: "Уплотнение штока", desc: "Кольца из термостойкого эластомера/PTFE." },
        { name: "Затвор (шар)", desc: "Хромированный латунный шар." },
        { name: "Шток", desc: "Латунный шток управления." },
        { name: "Рукоятка управления", desc: "Рычаг или «бабочка» для перекрытия потока." }
      ]
    },

    "butterfly-32ch926r": {
      title: "Затвор дисковый поворотный межфланцевый 32ч926р",
      category: "Затворы дисковые",
      shortTitle: "32ч926р",
      sku: "Артикул: ARM-32CH926R-100 • Межфланцевое присоединение",
      image: "images/Затвор дисковый поворотный межфланцевый 32ч926р.jpg",
      desc: `
        <p>Поворотный дисковый затвор предназначен для перекрытия и частичного регулирования потока воды и неагрессивных жидкостей.</p>
        <p>Эластичная манжета одновременно служит уплотнением затвора и прокладкой между фланцами трубопровода.</p>
        <p>Монтируется между стандартными фланцами без дополнительных прокладок.</p>
      `,
      specs: {
        type: "Затвор поворотный дисковый",
        material: "Чугун ВЧ40 / СЧ20",
        diameter: "DN 40–300 мм",
        pressure: "PN 16 (1,6 МПа)",
        temp: "до +120 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Межфланцевый корпус с центрирующими проушинами." },
        { name: "Манжета", desc: "Эластичное уплотнение внутри проходного канала." },
        { name: "Диск затвора", desc: "Поворотный диск, перекрывающий сечение." },
        { name: "Шток", desc: "Ось поворота диска." },
        { name: "Рукоятка / редуктор", desc: "Механизм поворота и фиксации диска." }
      ]
    },

    "check-valve-19s47nzh": {
      title: "Клапан обратный поворотный фланцевый 19с47нж",
      category: "Клапаны обратные",
      shortTitle: "19с47нж",
      sku: "Артикул: ARM-19S47NJ-100 • Фланцевое присоединение",
      image: "images/Задвижка стальная 30с64нж DN 100.jpg",
      desc: `
        <p>Обратный поворотный клапан служит для предотвращения обратного потока рабочей среды в трубопроводах и защиты насосного оборудования.</p>
        <p>Срабатывает автоматически за счёт энергии потока среды без внешнего привода.</p>
        <p>Устанавливается на горизонтальных трубопроводах крышкой вверх или на вертикальных с движением среды снизу вверх.</p>
      `,
      specs: {
        type: "Клапан обратный однодисковый",
        material: "Углеродистая сталь 25Л",
        diameter: "DN 50–300 мм",
        pressure: "PN 40 (4,0 МПа)",
        temp: "до +425 °C"
      },
      scheme: "images/scheme.jpg",
      elements: [
        { name: "Корпус", desc: "Стальной корпус с фланцами и седлом." },
        { name: "Крышка", desc: "Съёмная крышка для доступа к захлопке." },
        { name: "Захлопка (диск)", desc: "Поворотный элемент, блокирующий обратный поток." },
        { name: "Ось / рычаг", desc: "Шарнирный узел поворота захлопки." },
        { name: "Уплотнительные кольца", desc: "Обеспечивают герметичность закрытия." }
      ]
    }
  };

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || "30s41nzh";
  const product = productsDatabase[productId];

  if (!product) {
    document.querySelector(".product-detail-page .container").innerHTML =
      "<h2>Товар не найден</h2><p><a href='catalog.html' style='color: var(--color-brand);'>Вернуться в каталог</a></p>";
    return;
  }

  document.title = `АрмаТех — ${product.title}`;
  document.getElementById("breadcrumbCategory").textContent = product.category;
  document.getElementById("breadcrumbCurrent").textContent = product.shortTitle;
  document.getElementById("productTitle").textContent = product.title;
  document.getElementById("productImage").src = product.image;
  document.getElementById("productImage").alt = product.title;
  document.getElementById("productSku").textContent = product.sku;
  document.getElementById("productDesc").innerHTML = product.desc;

  document.getElementById("specType").textContent = product.specs.type;
  document.getElementById("specMaterial").textContent = product.specs.material;
  document.getElementById("specDiameter").textContent = product.specs.diameter;
  document.getElementById("specPressure").textContent = product.specs.pressure;
  document.getElementById("specTemp").textContent = product.specs.temp;

  document.getElementById("productScheme").src = product.scheme || "images/scheme.jpg";

  const listEl = document.getElementById("elementsList");
  listEl.innerHTML = product.elements
    .map(
      (el, i) => `
      <li>
        <span class="element-number">${i + 1}</span>
        <div class="element-info">
          <span class="element-name">${el.name}</span>
          <span class="element-desc">${el.desc}</span>
        </div>
      </li>
    `
    )
    .join("");

  // Синхронизация кнопки "Добавить к сравнению" с localStorage
  const compareBtn = document.getElementById("compareBtn");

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

  function syncCompareButtonState() {
    if (!compareBtn) return;
    const isAdded = getCompareIds().includes(productId);
    compareBtn.classList.toggle("is-added", isAdded);
    compareBtn.textContent = isAdded ? "В сравнении" : "Добавить к сравнению";
  }

  if (compareBtn) {
    syncCompareButtonState();

    compareBtn.addEventListener("click", () => {
      const ids = new Set(getCompareIds());
      if (ids.has(productId)) {
        ids.delete(productId);
      } else {
        ids.add(productId);
      }
      setCompareIds(Array.from(ids));
      syncCompareButtonState();
    });
  }
});