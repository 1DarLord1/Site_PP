document.addEventListener("DOMContentLoaded", () => {
  const cardsGrid = document.getElementById("refCardsGrid");
  const panel = document.getElementById("refContentPanel");
  const tabs = Array.from(cardsGrid.querySelectorAll("[data-section]"));

  const sectionsData = {
    "01": {
      heading: "Основные понятия трубопроводной арматуры",
      meta: "Раздел 01 • Основные понятия",
      lead: "Трубопроводная арматура — это техническое устройство, устанавливаемое на трубопроводах, агрегатах и сосудах для управления потоками рабочих сред (жидкостей, газов, пара, пульп) путём изменения площади проходного сечения.",
      subCards: [
        {
          title: "Условный проход (DN / Ду)",
          text: "Параметр, применяемый для характеристики присоединительных размеров элементов трубопроводной арматуры и трубопроводов. Обозначается латинскими буквами DN и числовым значением в миллиметрах (например: DN 50, DN 100, DN 200)."
        },
        {
          title: "Номинальное давление (PN / Ру)",
          text: "Наибольшее избыточное давление рабочей среды при температуре 20 °C, при котором обеспечивается заданный срок службы деталей и соединений с заданными прочностными параметрами (например: PN 16 соответствует 1,6 МПа)."
        }
      ],
      listTitle: "Основные функциональные задачи арматуры",
      bullets: [
        "<strong>Запорная арматура</strong> — перекрытие потока рабочей среды с требуемой герметичностью (задвижки, шаровые краны, затворы).",
        "<strong>Регулирующая арматура</strong> — изменение расхода, давления или уровня среды за счёт регулирования проходного сечения.",
        "<strong>Предохранительная и обратная арматура</strong> — защита трубопроводов от превышения давления и обратного потока."
      ],
      note: "Совет: для подбора конкретной детали по DN и PN перейдите в раздел «Калькулятор» в верхнем меню."
    },

    "02": {
      heading: "Классификация трубопроводной арматуры",
      meta: "Раздел 02 • Классификация",
      lead: "Трубопроводная арматура классифицируется по функциональному назначению, типу запирающего или регулирующего элемента, способу присоединения к трубопроводу и материалу корпуса.",
      subCards: [
        {
          title: "По типу запорного элемента",
          text: "Задвижки (клин, параллельные диски или ножевой шибер перемещаются перпендикулярно потоку), шаровые краны (затвор в виде шара с отверстием), дисковые затворы (поворотный диск) и обратные клапаны (захлопка или тарелка)."
        },
        {
          title: "По способу присоединения",
          text: "Фланцевое присоединение (ГОСТ 33259) удобно для монтажа и ревизии на крупных диаметрах; межфланцевое и муфтовое (резьбовое) — компактны; приварное обеспечивает максимальную герметичность на ответственных линиях."
        }
      ],
      listTitle: "Основные группы материалов корпуса",
      bullets: [
        "<strong>Углеродистая сталь (Сталь 20, 25Л)</strong> — универсальный вариант для водоснабжения, отопления, пара и технологических линий.",
        "<strong>Серый и высокопрочный чугун (СЧ20, ВЧ40)</strong> — применяется в сетях водоснабжения, канализации и дисковых затворах.",
        "<strong>Нержавеющая сталь и латунь</strong> — используются для коррозионностойких сред, пищевых/химических процессов и бытовых инженерных систем."
      ],
      note: "Совет: сопоставить характеристики выбранных моделей можно в разделе «Сравнение»."
    },

    "03": {
      heading: "Устройство и основные узлы арматуры",
      meta: "Раздел 03 • Устройство",
      lead: "Конструкция большинства изделий трубопроводной арматуры строится вокруг прочного корпуса, герметизирующей крышки, подвижного затвора, шпинделя/штока и органа управления.",
      subCards: [
        {
          title: "Корпус, крышка и уплотнения",
          text: "Корпус воспринимает внутреннее давление среды и соединяет арматуру с трубопроводом. Крышка закрывает полость затвора, а сальниковые или кольцевые уплотнения предотвращают утечки наружу."
        },
        {
          title: "Затвор и шпиндельная система",
          text: "Затвор (клин, шар, диск или захлопка) перекрывает или дросселирует поток. Шпиндель или шток передаёт усилие от привода к затвору — в выдвижном исполнении ход хорошо виден визуально."
        }
      ],
      listTitle: "Способы управления арматурой",
      bullets: [
        "<strong>Ручной привод</strong> — маховик или рукоятка/рычаг для прямого управления на месте установки.",
        "<strong>Редукторный привод</strong> — снижает усилие на маховике при работе с большими диаметрами и высокими давлениями.",
        "<strong>Электропривод и автоматика</strong> — применяются для дистанционного управления и интеграции в системы автоматизации."
      ],
      note: "Совет: подробный перечень элементов конструкции и чертёж доступны в карточке каждой детали в «Каталоге»."
    },

    "04": {
      heading: "Области применения трубопроводной арматуры",
      meta: "Раздел 04 • Области применения",
      lead: "Выбор конкретной модели арматуры зависит от параметров рабочей среды (температуры, давления, агрессивности, наличия примесей) и условий эксплуатации трубопровода.",
      subCards: [
        {
          title: "Водоснабжение и тепловые сети",
          text: "Задвижки, шаровые краны и дисковые затворы используются для секционирования магистралей холодной и горячей воды, отопления и тепловых пунктов."
        },
        {
          title: "Промышленность и энергетика",
          text: "Стальная и приварная арматура применяется на паропроводах, технологических линиях, насосных станциях и в нефтегазовой инфраструктуре с повышенными требованиями к прочности."
        }
      ],
      listTitle: "Ключевые требования при выборе под объект",
      bullets: [
        "<strong>Запас по давлению и температуре</strong> — номинальные значения PN и допустимая температура среды должны перекрывать рабочие режимы.",
        "<strong>Совместимость с рабочей средой</strong> — учитываются коррозионная активность, вязкость и наличие твёрдых включений (например, для стоков и пульп).",
        "<strong>Условия монтажа</strong> — строительная длина, масса и ориентация шпинделя подбираются с учётом доступного пространства."
      ],
      note: "Совет: введите параметры вашего трубопровода в «Калькулятор», чтобы подобрать подходящие позиции."
    }
  };

  const ANIMATION_DURATION = 180;
  let switchTimeoutId = null;
  let enterFrameId = null;

  function buildSectionMarkup(sectionKey) {
    const data = sectionsData[sectionKey] || sectionsData["01"];
    const subCardsHtml = data.subCards
      .map(
        (card) => `
        <div class="ref-subcard">
          <h3 class="ref-subcard-title">${card.title}</h3>
          <p class="ref-subcard-text">${card.text}</p>
        </div>
      `
      )
      .join("");

    const bulletsHtml = data.bullets.map((item) => `<li>${item}</li>`).join("");

    return `
      <div class="ref-panel-top">
        <h2 class="ref-panel-heading">${data.heading}</h2>
        <span class="ref-panel-meta">${data.meta}</span>
      </div>

      <p class="ref-panel-lead">${data.lead}</p>

      <div class="ref-subcards-grid">
        ${subCardsHtml}
      </div>

      <div class="ref-tasks-box">
        <h3 class="ref-tasks-title">${data.listTitle}</h3>
        <ul class="ref-tasks-list">
          ${bulletsHtml}
        </ul>
        <p class="ref-tasks-note">${data.note}</p>
      </div>
    `;
  }

  function updateActiveTab(sectionKey) {
    tabs.forEach((tab) => {
      const isSelected = tab.getAttribute("data-section") === sectionKey;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });
  }

  function switchSection(sectionKey, { animate = true } = {}) {
    if (!sectionsData[sectionKey]) return;

    updateActiveTab(sectionKey);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate || prefersReducedMotion) {
      panel.innerHTML = buildSectionMarkup(sectionKey);
      panel.classList.remove("is-leaving");
      panel.classList.add("is-visible");
      return;
    }

    if (switchTimeoutId) {
      clearTimeout(switchTimeoutId);
      switchTimeoutId = null;
    }
    if (enterFrameId) {
      cancelAnimationFrame(enterFrameId);
      enterFrameId = null;
    }

    panel.classList.remove("is-visible");
    panel.classList.add("is-leaving");

    switchTimeoutId = setTimeout(() => {
      panel.innerHTML = buildSectionMarkup(sectionKey);
      panel.classList.remove("is-leaving");

      enterFrameId = requestAnimationFrame(() => {
        panel.classList.add("is-visible");
      });
    }, ANIMATION_DURATION);
  }

  cardsGrid.addEventListener("click", (event) => {
    const clickedTab = event.target.closest("[data-section]");
    if (!clickedTab) return;

    const sectionKey = clickedTab.getAttribute("data-section");
    if (clickedTab.classList.contains("is-active") && panel.innerHTML.trim() !== "") {
      return;
    }

    switchSection(sectionKey, { animate: true });
  });

  switchSection("01", { animate: false });
});