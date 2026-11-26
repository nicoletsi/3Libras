(function () {
  "use strict";

  const PROGRESS_KEY = "3libras-progress";
  const SETTINGS_KEY = "3libras-settings";
  const ACTIVITIES = [
    // Tecnologia
    "internet",
    "navegador",
    "site",
    "link",
    "download",
    "privacidade",
    "aplicativo",

    // Segurança Digital
    "dados-pessoais",
    "golpe-digital",
    "link-suspeito",
    "phishing",
    "privacidade-digital",
    "seguranca-digital",
    "senha-segura",

    // Simulações
    "loja",
    "entrega",
    "promocao"
  ];

  function readStorage(key, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
      console.error("Não foi possível ler os dados salvos neste navegador.", error);
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Não foi possível salvar os dados neste navegador.", error);
    }
  }

  function getSettings() {
    const saved = readStorage(SETTINGS_KEY, {});
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  }

  function getProgress() {
    const saved = readStorage(PROGRESS_KEY, []);
    return Array.isArray(saved) ? saved.filter(function (item) { return ACTIVITIES.includes(item); }) : [];
  }

  function markComplete(activity) {
    if (!ACTIVITIES.includes(activity)) {
      console.error("Atividade desconhecida:", activity);
      return;
    }
    const progress = getProgress();
    if (!progress.includes(activity)) {
      progress.push(activity);
      saveStorage(PROGRESS_KEY, progress);
    }
    renderProgress();
  }

  function renderProgress() {
    const completed = getProgress();
    document.querySelectorAll("[data-progress]").forEach(function (panel) {
      const count = completed.length;
      const total = ACTIVITIES.length;
      const percentage = Math.round((count / total) * 100);
      panel.innerHTML = '<div class="progress-top"><p><strong>Seu progresso</strong></p><p>' + count + " de " + total + " atividades concluídas</p></div>" +
        '<div class="progress-track" role="progressbar" aria-label="Atividades concluídas" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + count + '"><div class="progress-fill" style="width:' + percentage + '%"></div></div>' +
        '<p class="progress-note">' + (count === 0 ? "Comece por um conceito ou uma simulação. Seu progresso fica salvo neste navegador." : "Muito bem! Continue aprendendo no seu ritmo.") + "</p>" +
        (count === total ? '<p class="completion-message" role="status">Parabéns! Você concluiu todas as atividades! Você aprendeu novos conceitos sobre tecnologia e segurança digital. Continue utilizando a internet com conhecimento e atenção!</p>' : "");
    });
  }

  function setupSettings() {
    const settings = getSettings();
    const fontScale = Math.min(1.25, Math.max(.875, Number(settings.fontScale) || 1));
    document.documentElement.style.setProperty("--font-scale", fontScale);
    document.body.classList.toggle("high-contrast", Boolean(settings.highContrast));

    document.querySelectorAll("[data-font]").forEach(function (button) {
      button.addEventListener("click", function () {
        const current = Number(getComputedStyle(document.documentElement).getPropertyValue("--font-scale")) || 1;
        const next = Math.min(1.25, Math.max(.875, current + (button.dataset.font === "increase" ? .125 : -.125)));
        document.documentElement.style.setProperty("--font-scale", next);
        const updated = getSettings();
        updated.fontScale = next;
        saveStorage(SETTINGS_KEY, updated);
      });
    });

    document.querySelectorAll("[data-contrast]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(Boolean(settings.highContrast)));
      button.addEventListener("click", function () {
        const enabled = !document.body.classList.contains("high-contrast");
        document.body.classList.toggle("high-contrast", enabled);
        button.setAttribute("aria-pressed", String(enabled));
        const updated = getSettings();
        updated.highContrast = enabled;
        saveStorage(SETTINGS_KEY, updated);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupSettings();
    renderProgress();
    document.addEventListener("activity-complete", function (event) {
      markComplete(event.detail.activity);
    });
  });
}());
