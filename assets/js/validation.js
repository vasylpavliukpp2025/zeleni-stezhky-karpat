/**
 * ===================================================================
 * validation.js — Клієнтська валідація форми зворотного зв'язку
 * Платформа «Зелені стежки Карпат» / Лабораторна робота №9
 * Стек: Vanilla JavaScript + Tailwind CSS (без сторонніх бібліотек)
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==================== 1. КОНФІГУРАЦІЯ РЕГУЛЯРНИХ ВИРАЗІВ ====================

  /**
   * RegEx для валідації електронної пошти:
   * ^                — початок рядка
   * [a-zA-Z0-9._%+-]+ — локальна частина (літери, цифри, спецсимволи, ≥1)
   * @                — обов'язковий символ «собачка»
   * [a-zA-Z0-9.-]+   — доменне ім'я (gmail, ukr, lnu)
   * \.               — екранована крапка перед доменною зоною
   * [a-zA-Z]{2,}     — доменна зона (≥2 літер: ua, com, tech)
   * $                — кінець рядка
   */
  const REGEX_EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  /**
   * RegEx для валідації українського номера телефону:
   * ^       — початок рядка
   * \+380   — обов'язковий міжнародний префікс України
   * \d{9}   — рівно 9 десяткових цифр після префіксу
   * $       — кінець рядка (блокує зайві символи)
   */
  const REGEX_PHONE = /^\+380\d{9}$/;

  // Мінімальні довжини полів
  const MIN_NAME_LENGTH = 2;
  const MIN_MESSAGE_LENGTH = 10;


  // ==================== 2. ЗБІР ПОСИЛАНЬ НА DOM-ЕЛЕМЕНТИ ====================

  const form = document.getElementById('feedbackForm');
  if (!form) return; // Форма відсутня на сторінці — завершуємо скрипт

  const fields = {
    username:  document.getElementById('username'),
    email:     document.getElementById('email'),
    phone:     document.getElementById('phone'),
    message:   document.getElementById('message'),
    agreement: document.getElementById('agreement')
  };

  const errors = {
    username:  document.getElementById('usernameError'),
    email:     document.getElementById('emailError'),
    phone:     document.getElementById('phoneError'),
    message:   document.getElementById('messageError'),
    agreement: document.getElementById('agreementError')
  };

  const submitBtn = document.getElementById('feedbackSubmitBtn');
  const successModalOverlay = document.getElementById('feedbackModalOverlay');
  const successModal = successModalOverlay; // Оверлей є контейнером модалки
  const successModalClose = document.getElementById('feedbackModalClose');

  // Прапорець: чи взаємодіяв користувач із полем (touched)
  const touched = {
    username: false,
    email:    false,
    phone:    false,
    message:  false,
    agreement: false
  };


  // ==================== 3. ФУНКЦІЇ КЕРУВАННЯ UI-СТАНАМИ ====================

  /**
   * Показує повідомлення про помилку та додає візуальний стан Error
   * @param {HTMLElement} inputEl — поле введення
   * @param {HTMLElement} errorEl — елемент тексту помилки
   * @param {string} message — повідомлення
   */
  function showError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
    inputEl.classList.remove('border-emerald-500', 'border-[#263B31]');
    inputEl.classList.add('border-red-500');
    inputEl.setAttribute('aria-invalid', 'true');
  }

  /**
   * Показує візуальний стан Success та ховає помилку
   */
  function showSuccess(inputEl, errorEl) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
    inputEl.classList.remove('border-red-500', 'border-[#263B31]');
    inputEl.classList.add('border-emerald-500');
    inputEl.setAttribute('aria-invalid', 'false');
  }

  /**
   * Повертає поле до нейтрального стану Normal
   */
  function clearState(inputEl, errorEl) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
    inputEl.classList.remove('border-red-500', 'border-emerald-500');
    inputEl.classList.add('border-[#263B31]');
    inputEl.setAttribute('aria-invalid', 'false');
  }


  // ==================== 4. ФУНКЦІЇ ВАЛІДАЦІЇ ОКРЕМИХ ПОЛІВ ====================

  /**
   * Перевірка імені: не порожнє, мінімум 2 символи після обрізання пробілів
   * @returns {boolean}
   */
  function validateName() {
    const value = fields.username.value.trim();
    if (value.length === 0) {
      showError(fields.username, errors.username, 'Будь ласка, введіть ваше ім\'я.');
      return false;
    }
    if (value.length < MIN_NAME_LENGTH) {
      showError(fields.username, errors.username, `Ім'я має містити щонайменше ${MIN_NAME_LENGTH} символи.`);
      return false;
    }
    showSuccess(fields.username, errors.username);
    return true;
  }

  /**
   * Перевірка електронної пошти: не порожнє, відповідає шаблону RegEx
   * @returns {boolean}
   */
  function validateEmail() {
    const value = fields.email.value.trim();
    if (value.length === 0) {
      showError(fields.email, errors.email, 'Будь ласка, введіть адресу електронної пошти.');
      return false;
    }
    if (!REGEX_EMAIL.test(value)) {
      showError(fields.email, errors.email, 'Введіть коректну адресу (наприклад, user@gmail.com).');
      return false;
    }
    showSuccess(fields.email, errors.email);
    return true;
  }

  /**
   * Перевірка номера телефону: строгий формат +380XXXXXXXXX
   * @returns {boolean}
   */
  function validatePhone() {
    const value = fields.phone.value.trim();
    if (value.length === 0) {
      showError(fields.phone, errors.phone, 'Будь ласка, введіть номер телефону.');
      return false;
    }
    if (!REGEX_PHONE.test(value)) {
      showError(fields.phone, errors.phone, 'Формат: +380XXXXXXXXX (наприклад, +380501234567).');
      return false;
    }
    showSuccess(fields.phone, errors.phone);
    return true;
  }

  /**
   * Перевірка повідомлення: не порожнє, мінімум 10 символів
   * @returns {boolean}
   */
  function validateMessage() {
    const value = fields.message.value.trim();
    if (value.length === 0) {
      showError(fields.message, errors.message, 'Будь ласка, введіть ваше повідомлення.');
      return false;
    }
    if (value.length < MIN_MESSAGE_LENGTH) {
      showError(fields.message, errors.message, `Повідомлення має містити щонайменше ${MIN_MESSAGE_LENGTH} символів.`);
      return false;
    }
    showSuccess(fields.message, errors.message);
    return true;
  }

  /**
   * Перевірка чекбоксу згоди: обов'язково checked
   * @returns {boolean}
   */
  function validateAgreement() {
    if (!fields.agreement.checked) {
      showError(fields.agreement, errors.agreement, 'Необхідно підтвердити згоду з політикою конфіденційності.');
      return false;
    }
    showSuccess(fields.agreement, errors.agreement);
    return true;
  }


  // ==================== 5. ОБРОБКА EDGE CASES НОМЕРУ ТЕЛЕФОНУ ====================

  /**
   * Нормалізація та фільтрація введення номера телефону у реальному часі:
   * - Блокування введення літер та спецсимволів (крім +)
   * - Видалення пробілів, дефісів та дужок при вставці
   * - Автопідстановка +380, якщо користувач починає з «0»
   * - Обмеження максимальної довжини до 13 символів (+380 + 9 цифр)
   */
  if (fields.phone) {
    fields.phone.addEventListener('input', () => {
      let raw = fields.phone.value;

      // Крок 1: Видалення всіх символів, крім цифр та знака «+»
      raw = raw.replace(/[^\d+]/g, '');

      // Крок 2: Якщо починається з «0» — автоматично підставити +380
      if (raw.startsWith('0')) {
        raw = '+380' + raw.substring(1);
      }

      // Крок 3: Забезпечити, що «+» може бути тільки на початку
      if (raw.indexOf('+') > 0) {
        raw = raw.replace(/\+/g, '');
      }

      // Крок 4: Обмежити довжину до 13 символів (+380XXXXXXXXX)
      if (raw.length > 13) {
        raw = raw.substring(0, 13);
      }

      fields.phone.value = raw;

      // Якщо користувач вже торкався поля — оновити валідацію
      if (touched.phone) {
        validatePhone();
      }
    });
  }


  // ==================== 6. ДИНАМІЧНА ВАЛІДАЦІЯ (input + blur) ====================

  // Мапа: ім'я поля -> функція валідації
  const validationMap = {
    username:  validateName,
    email:     validateEmail,
    phone:     validatePhone,
    message:   validateMessage,
    agreement: validateAgreement
  };

  // Підключення подій input та blur для текстових полів
  ['username', 'email', 'phone', 'message'].forEach(fieldName => {
    const el = fields[fieldName];
    if (!el) return;

    // Подія blur: фінальна перевірка при втраті фокусу
    el.addEventListener('blur', () => {
      touched[fieldName] = true;
      validationMap[fieldName]();
    });

    // Подія input: перевірка під час набору тексту (тільки після першого blur)
    el.addEventListener('input', () => {
      if (touched[fieldName]) {
        validationMap[fieldName]();
      }
    });
  });

  // Чекбокс: валідація при зміні стану (подія change)
  if (fields.agreement) {
    fields.agreement.addEventListener('change', () => {
      touched.agreement = true;
      validateAgreement();
    });
  }


  // ==================== 7. ОБРОБКА НАДСИЛАННЯ ФОРМИ (submit) ====================

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // Зупинка стандартної перезавантаження сторінки

    // Позначити всі поля як «touched» для показу помилок
    Object.keys(touched).forEach(key => { touched[key] = true; });

    // Виконати валідацію кожного поля
    const isNameValid      = validateName();
    const isEmailValid     = validateEmail();
    const isPhoneValid     = validatePhone();
    const isMessageValid   = validateMessage();
    const isAgreementValid = validateAgreement();

    // Якщо хоча б одне поле невалідне — заблокувати відправку
    const isFormValid = isNameValid && isEmailValid && isPhoneValid && isMessageValid && isAgreementValid;

    if (!isFormValid) {
      // Встановити фокус на перше невалідне поле для зручності
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // ✅ Форма валідна — очистити поля та показати модальне вікно успіху
    form.reset();

    // Повернути всі поля до стану Normal після reset
    Object.keys(fields).forEach(key => {
      clearState(fields[key], errors[key]);
      touched[key] = false;
    });

    openSuccessModal();
  });


  // ==================== 8. МОДАЛЬНЕ ВІКНО УСПІХУ ====================

  /**
   * Відкриває доступне модальне вікно з повідомленням про успішну валідацію
   */
  function openSuccessModal() {
    if (!successModal) return;
    successModal.classList.remove('hidden');
    successModal.setAttribute('aria-hidden', 'false');
    // Передати фокус на кнопку закриття (фокус-пастка)
    if (successModalClose) successModalClose.focus();
    // Заблокувати скрол фонового контенту
    document.body.style.overflow = 'hidden';
  }

  /**
   * Закриває модальне вікно та повертає фокус
   */
  function closeSuccessModal() {
    if (!successModal) return;
    successModal.classList.add('hidden');
    successModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Повернути фокус на кнопку відправки форми
    if (submitBtn) submitBtn.focus();
  }

  // Закриття по кнопці «Закрити»
  if (successModalClose) {
    successModalClose.addEventListener('click', closeSuccessModal);
  }

  // Закриття по кліку на затемнений оверлей (але НЕ на картку)
  if (successModalOverlay) {
    successModalOverlay.addEventListener('click', (event) => {
      if (event.target === successModalOverlay) {
        closeSuccessModal();
      }
    });
  }

  // Закриття по клавіші Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && successModal && !successModal.classList.contains('hidden')) {
      closeSuccessModal();
    }
  });

});
