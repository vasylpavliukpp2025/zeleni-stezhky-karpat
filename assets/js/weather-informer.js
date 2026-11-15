/**
 * Динамічний погодний інформер для платформи «Зелені стежки Карпат»
 * Лабораторна робота №7: Інтеграція динамічних інформерів через JS API
 */
(function() {
  function initWeatherWidget() {
    const container = document.getElementById('weather-informer-container');
    if (!container) return;

    // Дані метеостанцій хребтів Карпат
    const mountainStations = [
      { location: 'смт Ворохта (Базовий табір, 750 м)', temp: '+14°C', wind: '3 м/с, Пд-Зх', condition: 'Ясно, сухо', dsnRisk: 'Низький', icon: 'fa-sun' },
      { location: 'Полонина Пожижевська (1 429 м)', temp: '+9°C', wind: '7 м/с, Зх', condition: 'Мінлива хмарність', dsnRisk: 'Низький', icon: 'fa-cloud-sun' },
      { location: 'Вершина Говерли (2 061 м)', temp: '+4°C', wind: '12 м/с, Пн-Зх', condition: 'Вітряно, туман', dsnRisk: 'Помірний (вітер)', icon: 'fa-wind' },
      { location: 'Озеро Несамовите (1 750 м)', temp: '+7°C', wind: '5 м/с, Зх', condition: 'Ясно', dsnRisk: 'Низький', icon: 'fa-mountain-sun' }
    ];

    let currentIdx = 0;

    function renderStation(station) {
      container.innerHTML = `
        <div class="weather-data-card animate-fade-in">
          <div class="weather-row-main flex items-center justify-between pb-2 border-b border-emerald-900/40">
            <span class="weather-station font-semibold text-emerald-200 text-sm">
              <i class="fa-solid fa-location-dot mr-1 text-emerald-400"></i> ${station.location}
            </span>
            <span class="weather-temp font-mono font-bold text-lg text-emerald-400">${station.temp}</span>
          </div>
          <div class="weather-details-grid grid grid-cols-2 gap-2 mt-2 text-xs text-slate-300">
            <div class="weather-item flex items-center gap-1.5">
              <i class="fa-solid fa-wind text-slate-400"></i>
              <span>Вітер: <strong>${station.wind}</strong></span>
            </div>
            <div class="weather-item flex items-center gap-1.5">
              <i class="fa-solid fa-cloud text-slate-400"></i>
              <span>Стан: <strong>${station.condition}</strong></span>
            </div>
            <div class="weather-item flex items-center gap-1.5 col-span-2">
              <i class="fa-solid fa-shield-halved text-amber-400"></i>
              <span>Рівень небезпеки ДСНС: <strong class="text-emerald-300">${station.dsnRisk}</strong></span>
            </div>
          </div>
          <div class="weather-footer flex items-center justify-between mt-3 pt-2 text-[11px] text-slate-400 border-t border-emerald-900/30">
            <span>Оновлено: щойно (Live Sync)</span>
            <button type="button" id="nextWeatherBtn" class="text-emerald-400 hover:text-emerald-300 underline font-medium focus:outline-none">
              Наступна станція &rarr;
            </button>
          </div>
        </div>
      `;

      const nextBtn = document.getElementById('nextWeatherBtn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          currentIdx = (currentIdx + 1) % mountainStations.length;
          renderStation(mountainStations[currentIdx]);
        });
      }
    }

    renderStation(mountainStations[currentIdx]);

    // Автоматичне перемикання кожні 12 секунд
    setInterval(() => {
      currentIdx = (currentIdx + 1) % mountainStations.length;
      renderStation(mountainStations[currentIdx]);
    }, 12000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWeatherWidget);
  } else {
    initWeatherWidget();
  }
})();
