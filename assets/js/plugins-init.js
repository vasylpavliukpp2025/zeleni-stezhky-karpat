/**
 * ===================================================================
 * plugins-init.js — Ініціалізація та конфігурація динамічних медіаплагінів
 * Платформа «Зелені стежки Карпат» / Лабораторна робота №10
 * Стек: Swiper.js (v11) + Fancybox (v5) + Typed.js (v2) [Vanilla JS CDN]
 * ===================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==================== 1. ПЛАГІН TYPED.JS (ЕФЕКТ ДРУКУВАННЯ ТЕКСТУ) ====================
  const typedEl = document.getElementById('typedHeroText');
  if (typedEl && typeof Typed !== 'undefined') {
    new Typed('#typedHeroText', {
      strings: [
        'еко-туру Карпатами',
        'походу на Говерлу',
        'експедиції Чорногорою',
        'мандрівки Мармаросами',
        'сімейного вікенду в горах'
      ],
      typeSpeed: 60,       // Швидкість набору символу в мілісекундах
      backSpeed: 35,       // Швидкість видалення символу
      backDelay: 2200,     // Пауза перед початком стирання
      startDelay: 400,     // Затримка перед стартом першого циклу
      loop: true,          // Нескінченне зациклення анімації
      showCursor: true,    // Відображення текстового курсору
      cursorChar: '|'      // Символ каретки
    });
  }


  // ==================== 2. ПЛАГІН SWIPER.JS (СЕНСОРНИЙ СЛАЙДЕР ВІДГУКІВ) ====================
  const swiperEl = document.querySelector('.reviews-swiper');
  if (swiperEl && typeof Swiper !== 'undefined') {
    new Swiper('.reviews-swiper', {
      // Базові параметри
      loop: true,                 // Нескінченне циклічне прокручування
      grabCursor: true,           // Курсор у формі «руки» для перетягування
      spaceBetween: 24,           // Відстань між сусідніми слайдами в px
      speed: 700,                 // Швидкість анімації переходу в мс

      // Автоматичне прогортання з інженерною зупинкою при ховері
      autoplay: {
        delay: 3500,              // Інтервал зміни слайдів (3.5 секунди)
        disableOnInteraction: false, // Автоплей не вимикається після ручного свайпу
        pauseOnMouseEnter: true   // Зупинка автоплею при наведенні миші (UX-стандарт)
      },

      // Клікабельна пагінація
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: false
      },

      // Стрілки навігації
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },

      // Адаптивні брейкпоінти (Mobile-First)
      breakpoints: {
        320: {
          slidesPerView: 1,       // Смартфони: 1 відгук на екран
          spaceBetween: 16
        },
        768: {
          slidesPerView: 2,       // Планшети: 2 відгуки одночасно
          spaceBetween: 20
        },
        1024: {
          slidesPerView: 3,       // Десктопи: 3 відгуки в ряд
          spaceBetween: 24
        }
      }
    });
  }


  // ==================== 3. ПЛАГІН FANCYBOX V5 (МОДАЛЬНА ФОТОГАЛЕРЕЯ) ====================
  if (typeof Fancybox !== 'undefined') {
    Fancybox.bind("[data-fancybox='karpaty-gallery']", {
      // Плавний ефект появи зображення
      Carousel: {
        Transition: "fade"
      },

      // Модуль масштабування (Panzoom)
      Images: {
        Panzoom: {
          maxScale: 3             // Максимальне трикратне наближення деталей
        }
      },

      // Панель інструментів повноекранного режиму
      Toolbar: {
        display: {
          left: ["infobar"],
          middle: ["zoomIn", "zoomOut", "toggle1to1"],
          right: ["slideshow", "fullscreen", "thumbs", "close"]
        }
      },

      // Анімація відкриття/закриття
      showClass: "f-fadeIn",
      hideClass: "f-fadeOut",

      // Локалізація кнопок (українська мова)
      l10n: {
        CLOSE: "Закрити",
        NEXT: "Наступне фото",
        PREV: "Попереднє фото",
        MODAL: "Ви можете закрити це модальне вікно натисканням клавіші ESC",
        ERROR: "Помилка завантаження зображення",
        IMAGE_ERROR: "Зображення не знайдено",
        ELEMENT_NOT_FOUND: "HTML-елемент не знайдено",
        AJAX_NOT_FOUND: "Помилка завантаження AJAX: Не знайдено",
        AJAX_FORBIDDEN: "Помилка завантаження AJAX: Доступ заборонено",
        IFRAME_ERROR: "Помилка завантаження сторінки",
        TOGGLE_ZOOM: "Масштабувати",
        TOGGLE_THUMBS: "Мініатюри",
        TOGGLE_SLIDESHOW: "Слайдшоу",
        TOGGLE_FULLSCREEN: "На весь екран",
        DOWNLOAD: "Завантажити"
      }
    });
  }

});
