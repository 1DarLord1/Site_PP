(() => {
  const modal = document.getElementById("authModal");
  const openModalBtn = document.getElementById("openAuthModalBtn");
  const tabs = Array.from(document.querySelectorAll(".auth-tab"));
  const form = document.getElementById("authForm");

  const titleEl = document.getElementById("authModalTitle");
  const subtitleEl = document.getElementById("authModalSubtitle");
  const submitBtn = document.getElementById("authSubmitBtn");

  const nameGroup = document.getElementById("nameGroup");
  const confirmPasswordGroup = document.getElementById("confirmPasswordGroup");

  const nameInput = document.getElementById("authName");
  const emailInput = document.getElementById("authEmail");
  const passwordInput = document.getElementById("authPassword");
  const confirmPasswordInput = document.getElementById("authConfirmPassword");

  const nameError = document.getElementById("authNameError");
  const emailError = document.getElementById("authEmailError");
  const passwordError = document.getElementById("authPasswordError");
  const confirmPasswordError = document.getElementById("authConfirmPasswordError");
  const feedbackEl = document.getElementById("authFeedback");

  let currentMode = "register";

  function clearErrors() {
    [nameInput, emailInput, passwordInput, confirmPasswordInput].forEach((input) => {
      input.classList.remove("is-invalid");
    });
    [nameError, emailError, passwordError, confirmPasswordError].forEach((el) => {
      el.textContent = "";
    });
    feedbackEl.hidden = true;
    feedbackEl.className = "form-feedback";
    feedbackEl.textContent = "";
  }

  function setMode(mode) {
    currentMode = mode;
    clearErrors();

    tabs.forEach((tab) => {
      const isActive = tab.dataset.mode === mode;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    if (mode === "register") {
      titleEl.textContent = "Регистрация";
      subtitleEl.textContent = "Создайте аккаунт для сохранения расчётов и списков";
      submitBtn.textContent = "Зарегистрироваться";
      nameGroup.classList.remove("is-hidden");
      confirmPasswordGroup.classList.remove("is-hidden");
      passwordInput.setAttribute("autocomplete", "new-password");
    } else {
      titleEl.textContent = "Вход";
      subtitleEl.textContent = "Войдите в аккаунт для доступа к расчётам и спискам";
      submitBtn.textContent = "Войти";
      nameGroup.classList.add("is-hidden");
      confirmPasswordGroup.classList.add("is-hidden");
      passwordInput.setAttribute("autocomplete", "current-password");
    }
  }

  function openModal(mode = "register") {
    setMode(mode);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const targetInput = mode === "register" ? nameInput : emailInput;
    requestAnimationFrame(() => targetInput.focus());
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    openModalBtn.focus();
  }

  openModalBtn.addEventListener("click", () => openModal("register"));

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => setMode(tab.dataset.mode));
  });

  // Переключение видимости пароля
  document.querySelectorAll(".toggle-password-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      btn.setAttribute("aria-pressed", String(isPassword));
    });
  });

  // Валидация формы
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    let isValid = true;
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value;

    if (currentMode === "register" && nameInput.value.trim().length < 2) {
      nameInput.classList.add("is-invalid");
      nameError.textContent = "Введите имя (не менее 2 символов)";
      isValid = false;
    }

    if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      emailInput.classList.add("is-invalid");
      emailError.textContent = "Введите корректный e-mail";
      isValid = false;
    }

    if (!passwordValue || passwordValue.length < 6) {
      passwordInput.classList.add("is-invalid");
      passwordError.textContent = "Пароль должен содержать не менее 6 символов";
      isValid = false;
    }

    if (currentMode === "register" && confirmPasswordInput.value !== passwordValue) {
      confirmPasswordInput.classList.add("is-invalid");
      confirmPasswordError.textContent = "Пароли не совпадают";
      isValid = false;
    }

    feedbackEl.hidden = false;
    if (!isValid) {
      feedbackEl.className = "form-feedback is-error";
      feedbackEl.textContent = "Проверьте правильность заполнения полей";
      return;
    }

    feedbackEl.className = "form-feedback is-success";
    feedbackEl.textContent =
      currentMode === "register"
        ? "Аккаунт создан. Теперь вы можете сохранять расчёты и списки."
        : "Вход выполнен. Добро пожаловать в АрмаТех.";
  });
})();