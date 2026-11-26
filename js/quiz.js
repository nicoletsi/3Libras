
(function () {
  "use strict";

  const questions = [
    {
      prompt: "Você quer abrir uma página de notícias. Qual programa ajuda a fazer isso?",
      options: ["Navegador", "Download", "Privacidade"],
      correct: 0,
      explanation: "O navegador abre e mostra páginas da internet."
    },
    {
      prompt: "Uma pessoa pede sua senha por uma mensagem que promete um prêmio. O que é mais seguro?",
      options: [
        "Enviar a senha para receber o prêmio.",
        "Não enviar e verificar a promoção em um canal oficial.",
        "Encaminhar a mensagem para todos os contatos."
      ],
      correct: 1,
      explanation: "Senha é secreta. Promessa de prêmio e pedido de senha são sinais de alerta."
    },
    {
      prompt: "O que acontece quando você faz download de uma foto?",
      options: [
        "A foto é copiada da internet para o seu aparelho.",
        "A foto vira um link.",
        "O navegador é apagado."
      ],
      correct: 0,
      explanation: "Download é copiar um arquivo da internet para guardar no aparelho."
    },
    {
      prompt: "Chega uma mensagem inesperada cobrando taxa para entregar uma encomenda. O que fazer?",
      options: [
        "Abrir o link e pagar imediatamente.",
        "Verificar o pedido pelo aplicativo ou site oficial.",
        "Responder com seus dados pessoais."
      ],
      correct: 1,
      explanation: "Cobrança inesperada e urgência podem indicar golpe. Confira diretamente em um canal oficial."
    },
    {
      prompt: "Uma loja desconhecida oferece um produto por um preço muito baixo e pede pagamento rápido. Qual é a melhor atitude?",
      options: [
        "Comprar antes que a oferta acabe.",
        "Pesquisar a reputação da loja e não informar dados enquanto houver dúvidas.",
        "Enviar documentos para confirmar a oferta."
      ],
      correct: 1,
      explanation: "Preço muito baixo, pressa e falta de informações são sinais para parar e verificar a loja."
    }
  ];

  document.addEventListener("DOMContentLoaded", function () {
    const quiz = document.querySelector("[data-quiz]");

    if (!quiz) {
      return;
    }

    let current = 0;
    let score = 0;

    function renderQuestion() {
      const question = questions[current];

      quiz.innerHTML =
        '<p class="quiz-progress">Pergunta ' +
        (current + 1) +
        " de " +
        questions.length +
        '</p><h2>' +
        question.prompt +
        '</h2><fieldset class="quiz-options"><legend>Escolha uma resposta</legend>' +
        question.options.map(function (option, index) {
          return '<label><input type="radio" name="quiz-answer" value="' +
            index +
            '">' +
            option +
            "</label>";
        }).join("") +
        '</fieldset><button type="button" class="button button-primary" data-submit-answer>Conferir resposta</button><div data-quiz-feedback></div>';

      quiz.querySelector("[data-submit-answer]").addEventListener("click", checkAnswer);
    }

    function checkAnswer() {
      const question = questions[current];
      const selected = quiz.querySelector('input[name="quiz-answer"]:checked');
      const feedback = quiz.querySelector("[data-quiz-feedback]");

      if (!selected) {
        feedback.innerHTML =
          '<p class="feedback" role="status">Escolha uma resposta para continuar.</p>';
        return;
      }

      const correct = Number(selected.value) === question.correct;

      if (correct) {
        score += 1;
      }

      feedback.innerHTML =
        '<div class="feedback ' +
        (correct ? "is-correct" : "is-incorrect") +
        '" role="status"><strong>' +
        (correct
          ? "Resposta correta!"
          : "Essa não é a resposta mais segura. Tente novamente.") +
        "</strong><p>" +
        question.explanation +
        "</p>" +
        (correct
          ? '<button type="button" class="button button-primary button-small" data-next>' +
          (current === questions.length - 1 ? "Ver resultado" : "Próxima pergunta") +
          "</button>"
          : "") +
        "</div>";

      if (correct) {
        quiz.querySelector("[data-next]").addEventListener("click", function () {
          if (current < questions.length - 1) {
            current += 1;
            renderQuestion();
            quiz.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            showResult();
          }
        });
      }
    }

    function showResult() {
      const percentage = Math.round((score / questions.length) * 100);

      let message;

      if (score === questions.length) {
        message = "Excelente! Você acertou todas as perguntas!";
      } else if (score >= 3) {
        message = "Muito bem! Você aprendeu bastante. Continue praticando!";
      } else {
        message = "Continue estudando! Você pode rever os conteúdos e tentar novamente.";
      }

      quiz.innerHTML =
        '<p class="eyebrow">Resultado final</p>' +
        "<h2>Você chegou ao fim do quiz!</h2>" +
        '<p class="quiz-progress">Você acertou <strong>' +
        score +
        " de " +
        questions.length +
        " perguntas (" +
        percentage +
        "%).</strong></p>" +
        "<p>" +
        message +
        "</p>" +
        '<button type="button" class="button button-primary" data-restart>Fazer o quiz novamente</button>';

      quiz.querySelector("[data-restart]").addEventListener("click", function () {
        current = 0;
        score = 0;
        renderQuestion();
        quiz.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    renderQuestion();
  });
}());
