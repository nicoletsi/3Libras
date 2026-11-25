(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-term]").forEach(function (card) {
      const explainButton = card.querySelector("[data-explain]");
      const explanation = card.querySelector(".extra-explanation");
      explainButton.addEventListener("click", function () {
        const opening = explanation.hidden;
        explanation.hidden = !opening;
        explainButton.setAttribute("aria-expanded", String(opening));
        if (opening) {
          const question = explanation.querySelector("[data-question]");
          if (question) {
            question.dataset.consulted = "true";
          }
        }
      });

      const question = card.querySelector("[data-question]");
      const checkButton = card.querySelector("[data-check]");
      const feedback = card.querySelector(".answer-feedback");
      checkButton.addEventListener("click", function () {
        const selected = question.querySelector('input[type="radio"]:checked');
        feedback.className = "answer-feedback";
        if (!selected) {
          feedback.textContent = "Escolha uma resposta para continuar.";
          return;
        }
        if (selected.value === "yes") {
          feedback.textContent = "Resposta correta! Você concluiu esta atividade.";
          feedback.classList.add("is-correct");
          document.dispatchEvent(new CustomEvent("activity-complete", { detail: { activity: question.dataset.question } }));
        } else {
          feedback.textContent = "Ainda não. Leia a explicação e tente outra resposta.";
          feedback.classList.add("is-incorrect");
        }
      });
    });
  });
}());
