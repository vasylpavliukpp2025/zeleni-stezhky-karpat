/**
 * Зелені стежки Карпат — JavaScript Core Engine
 * Платформа еко-туризму / Лабораторна робота №4
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. THEME SWITCHER (Dark / Light) ---
  const themeToggle = document.getElementById('themeToggle');
  const htmlRoot = document.documentElement;

  // Restore saved theme or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  htmlRoot.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = htmlRoot.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    htmlRoot.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // --- 2. MOBILE BURGER MENU ---
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
      burgerBtn.classList.toggle('active');
    });

    // Close nav on click outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
        navMenu.classList.remove('open');
        burgerBtn.classList.remove('active');
      }
    });

    // Close nav on click on link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        burgerBtn.classList.remove('active');
      });
    });
  }

  // --- 3. LIVE CALCULATOR ENGINE (<100ms) ---
  const durationRange = document.getElementById('durationRange');
  const durationDisplay = document.getElementById('durationDisplay');

  const paxMinus = document.getElementById('paxMinus');
  const paxPlus = document.getElementById('paxPlus');
  const paxValueEl = document.getElementById('paxValue');
  const dsnsWarning = document.getElementById('dsnsWarning');

  const guideRadios = document.querySelectorAll('input[name="guideType"]');
  const guideStdLabel = document.getElementById('guideStdLabel');
  const guideProLabel = document.getElementById('guideProLabel');

  const gearTent = document.getElementById('gearTent');
  const gearBag = document.getElementById('gearBag');
  const gearPoles = document.getElementById('gearPoles');

  const transferRadios = document.querySelectorAll('input[name="transferOption"]');

  // Outputs
  const baseCostDisplay = document.getElementById('baseCostDisplay');
  const ecoFundDisplay = document.getElementById('ecoFundDisplay');
  const grandTotalDisplay = document.getElementById('grandTotalDisplay');
  const perPersonDisplay = document.getElementById('perPersonDisplay');
  const mobileStickyPrice = document.getElementById('mobileStickyPrice');

  let state = {
    days: 3,
    pax: 3,
    guideTariff: 1800,
    guideName: 'Стандартний гід',
    rentTent: true,
    rentBag: true,
    rentPoles: false,
    logistics: 800,
    needSecondGuide: false
  };

  function updateGuideCards() {
    guideRadios.forEach(radio => {
      const card = radio.closest('.radio-card');
      if (radio.checked) {
        card.classList.add('selected');
        state.guideTariff = parseInt(radio.value, 10);
        state.guideName = state.guideTariff === 2800 ? 'ДСНС Pro Інструктор' : 'Стандартний гід';
      } else {
        card.classList.remove('selected');
      }
    });
  }

  function calculate() {
    const startTime = performance.now();

    // 1. Days label
    const nights = Math.max(0, state.days - 1);
    durationDisplay.textContent = `${state.days} ${pluralizeDays(state.days)} (${nights} ${pluralizeNights(nights)})`;

    // 2. Pax logic & DSNHS limit
    state.needSecondGuide = state.pax > 8;
    if (state.needSecondGuide) {
      dsnsWarning.classList.remove('hidden');
    } else {
      dsnsWarning.classList.add('hidden');
    }

    // 3. Guide cost calculation
    let totalGuideCost = state.days * state.guideTariff;
    if (state.needSecondGuide) {
      // Automatic second guide standard tariff for safety compliance
      totalGuideCost += (state.days * 1800);
    }

    // 4. Gear calculation
    let gearCost = 0;
    if (state.rentTent) {
      // 1 tent per 2 persons
      const tentsCount = Math.ceil(state.pax / 2);
      gearCost += tentsCount * 250 * state.days;
    }
    if (state.rentBag) {
      gearCost += state.pax * 120 * state.days;
    }
    if (state.rentPoles) {
      gearCost += state.pax * 70 * state.days;
    }

    // 5. Logistics (bus transfer per person)
    const totalLogistics = state.logistics * state.pax;

    // 6. Base total and Eco fund (3%)
    const grandTotal = totalGuideCost + gearCost + totalLogistics;
    const ecoFund = Math.round(grandTotal * 0.03);
    const perPerson = Math.round(grandTotal / state.pax);

    // 7. Update DOM (<100ms)
    const formattedTotal = formatMoney(grandTotal);
    const formattedPerPerson = formatMoney(perPerson);
    const formattedEco = formatMoney(ecoFund);

    baseCostDisplay.textContent = formattedTotal;
    ecoFundDisplay.textContent = formattedEco;
    grandTotalDisplay.textContent = formattedTotal;
    perPersonDisplay.textContent = `${formattedPerPerson} / особа`;
    mobileStickyPrice.textContent = formattedTotal;

    const calcTime = performance.now() - startTime;
    // console.log(`Live calculation time: ${calcTime.toFixed(2)}ms`);
  }

  function formatMoney(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₴';
  }

  function pluralizeDays(n) {
    if (n === 1) return 'день';
    if (n >= 2 && n <= 4) return 'дні';
    return 'днів';
  }

  function pluralizeNights(n) {
    if (n === 1) return 'ночівля';
    if (n >= 2 && n <= 4) return 'ночівлі';
    return 'ночівель';
  }

  // --- Event Listeners for Calculator ---
  durationRange.addEventListener('input', (e) => {
    state.days = parseInt(e.target.value, 10);
    calculate();
  });

  paxMinus.addEventListener('click', () => {
    if (state.pax > 1) {
      state.pax--;
      paxValueEl.textContent = state.pax;
      calculate();
    }
  });

  paxPlus.addEventListener('click', () => {
    if (state.pax < 16) {
      state.pax++;
      paxValueEl.textContent = state.pax;
      calculate();
    }
  });

  guideRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      updateGuideCards();
      calculate();
    });
  });

  gearTent.addEventListener('change', (e) => {
    state.rentTent = e.target.checked;
    calculate();
  });
  gearBag.addEventListener('change', (e) => {
    state.rentBag = e.target.checked;
    calculate();
  });
  gearPoles.addEventListener('change', (e) => {
    state.rentPoles = e.target.checked;
    calculate();
  });

  transferRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      document.querySelectorAll('.radio-inline').forEach(l => l.classList.remove('selected'));
      e.target.closest('.radio-inline').classList.add('selected');
      state.logistics = parseInt(e.target.value, 10);
      calculate();
    });
  });

  // --- 4. TELEGRAM PRESET EXPORT (Flow B) ---
  const heroTelegramBtn = document.getElementById('heroTelegramBtn');
  heroTelegramBtn.addEventListener('click', () => {
    const text = encodeURIComponent(
      `🌲 Платформа «Зелені стежки Карпат»:\n` +
      `📅 Тривалість: ${state.days} дн.\n` +
      `👥 Учасники: ${state.pax} ос.\n` +
      `🧭 Гід: ${state.guideName}\n` +
      `💰 Орієнтовний кошторис: ${grandTotalDisplay.textContent} (${perPersonDisplay.textContent})\n` +
      `🌱 Еко-внесок 3%: ${ecoFundDisplay.textContent}\n` +
      `Перевірити деталі: https://green-trails.karpaty.ua`
    );
    window.open(`https://t.me/share/url?url=https://green-trails.karpaty.ua&text=${text}`, '_blank');
  });

  // --- 5. BOOKING MODAL POPUP ---
  const bookingModal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('modalClose');
  const bookTourBtn = document.getElementById('bookTourBtn');
  const mobileStickyBtn = document.getElementById('mobileStickyBtn');
  const bookingSummaryText = document.getElementById('bookingSummaryText');

  function openModal() {
    bookingSummaryText.innerHTML = `
      <strong>Обрані параметри подорожі:</strong><br>
      • Тривалість: <strong>${state.days} ${pluralizeDays(state.days)}</strong><br>
      • Кількість осіб: <strong>${state.pax}</strong> ${state.needSecondGuide ? '(+ 2-й гід ДСНС)' : ''}<br>
      • Рівень гіда: <strong>${state.guideName}</strong><br>
      • Прокат спорядження: ${[state.rentTent ? 'Намет' : '', state.rentBag ? 'Спальник' : '', state.rentPoles ? 'Палиці' : ''].filter(Boolean).join(', ') || 'Без спорядження'}<br>
      • Трансфер: <strong>${state.logistics > 0 ? 'Спільний бус (+800 ₴/ос)' : 'Власний транспорт'}</strong><br>
      • Загальна сума: <strong style="color: var(--action-primary); font-size: 16px;">${grandTotalDisplay.textContent}</strong> (${perPersonDisplay.textContent})
    `;
    bookingModal.classList.remove('hidden');
  }

  bookTourBtn.addEventListener('click', openModal);
  mobileStickyBtn.addEventListener('click', openModal);

  modalClose.addEventListener('click', () => {
    bookingModal.classList.add('hidden');
  });

  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) {
      bookingModal.classList.add('hidden');
    }
  });

  // --- 6. ROUTE SELECTORS QUICK CONNECT ---
  document.querySelectorAll('.select-route-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const days = parseInt(btn.getAttribute('data-days'), 10);
      durationRange.value = days;
      state.days = days;
      calculate();

      // Smooth scroll to calculator
      document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Initial calculation
  calculate();
});
