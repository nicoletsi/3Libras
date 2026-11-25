(function () {
  "use strict";

  const scenarios = {
    loja: {
      title: "Loja virtual falsa",
      message: '<p><strong>Você encontra uma loja que nunca visitou.</strong></p><p>Um celular aparece por um preço muito abaixo do normal. A página pede pagamento imediato por transferência e não mostra informações claras sobre a empresa.</p>',
      options: [
        "Comprar logo para não perder a oferta.",
        "Pesquisar a reputação da loja por outros canais e não informar dados enquanto houver dúvidas.",
        "Enviar seus documentos para a loja confirmar a compra."
      ],
      correct: 1,
      explanation: "Desconfiar e verificar a loja por fontes independentes reduz o risco. Preço muito baixo e pressa são motivos para parar e conferir.",
      alerts: ["Preço muito abaixo do normal.", "Pedido para pagar imediatamente.", "Falta de informações claras sobre a empresa."],
      advice: "Não pague nem compartilhe dados. Procure avaliações fora da própria loja e use canais oficiais que você já conhece."
    },
    entrega: {
      title: "Mensagem falsa sobre entrega",
      message: '<p><strong>Mensagem recebida no celular:</strong></p><p>“Sua encomenda está parada. Pague uma taxa agora neste link para receber hoje.” Você não esperava essa cobrança.</p>',
      options: [
        "Abrir o link e pagar a taxa para liberar a encomenda.",
        "Responder com seu endereço e número de documento.",
        "Não abrir o link e verificar o pedido diretamente no aplicativo ou site oficial da transportadora."
      ],
      correct: 2,
      explanation: "Uma mensagem inesperada com cobrança e urgência pode ser falsa. Conferir diretamente no canal oficial evita confiar em um link recebido.",
      alerts: ["Cobrança inesperada.", "Pressa para pagar.", "Link enviado por mensagem."],
      advice: "Não responda nem abra o link. Entre no aplicativo ou site oficial digitando o endereço conhecido, ou procure o atendimento oficial."
    },
    promocao: {
      title: "Promoção suspeita",
      message: '<p><strong>Uma mensagem diz:</strong></p><p>“Você ganhou um prêmio! Envie este aviso para dez pessoas e informe sua senha para confirmar.”</p>',
      options: [
        "Não compartilhar a mensagem nem informar a senha; conferir a promoção nos canais oficiais da empresa.",
        "Enviar a senha, porque a mensagem diz que há um prêmio.",
        "Compartilhar com todos os contatos sem verificar."
      ],
      correct: 0,
      explanation: "Senha é secreta e não deve ser compartilhada. Uma promessa de prêmio que exige senha e encaminhamento é muito suspeita.",
      alerts: ["Promessa de prêmio inesperado.", "Pedido de senha.", "Pedido para encaminhar a mensagem."],
      advice: "Não informe sua senha nem encaminhe. Verifique a promoção nos canais oficiais encontrados por você, não pelo link da mensagem."
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector("[data-scenario-list]");
    const panel = document.querySelector("[data-simulation]");
    let activeScenario = null;

    function showScenario(key) {
      activeScenario = key;
      const scenario = scenarios[key];
      panel.hidden = false;
      panel.innerHTML = '<p class="eyebrow">Simulação fictícia</p><h2>' + scenario.title + '</h2><div class="message-preview">' + scenario.message + '</div>' +
        '<fieldset class="simulation-options"><legend><strong>O que você faria?</strong></legend>' +
        scenario.options.map(function (option, index) {
          return '<label><input type="radio" name="scenario-answer" value="' + index + '">' + option + "</label>";
        }).join("") + '</fieldset><button type="button" class="button button-primary" data-submit-scenario>Conferir escolha</button><div data-scenario-feedback></div>';
      panel.querySelector("[data-submit-scenario]").addEventListener("click", checkAnswer);
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function checkAnswer() {
      const scenario = scenarios[activeScenario];
      const selected = panel.querySelector('input[name="scenario-answer"]:checked');
      const feedback = panel.querySelector("[data-scenario-feedback]");
      if (!selected) {
        feedback.innerHTML = '<p class="feedback" role="status">Escolha uma alternativa para continuar.</p>';
        return;
      }
      const correct = Number(selected.value) === scenario.correct;
      const alertList = scenario.alerts.map(function (alert) { return "<li>" + alert + "</li>"; }).join("");
      feedback.innerHTML = '<div class="feedback ' + (correct ? "is-correct" : "is-incorrect") + '" role="status"><strong>' +
        (correct ? "Boa escolha: essa atitude é mais segura." : "Essa escolha pode oferecer riscos. Você pode tentar novamente.") +
        "</strong><p>" + scenario.explanation + "</p><p><strong>Sinais de alerta:</strong></p><ul>" + alertList +
        "</ul><p><strong>Como agir:</strong> " + scenario.advice + '</p><button type="button" class="button button-secondary button-small" data-retry>Tentar novamente</button></div>';
      if (correct) {
        document.dispatchEvent(new CustomEvent("activity-complete", { detail: { activity: activeScenario } }));
      }
      feedback.querySelector("[data-retry]").addEventListener("click", function () {
        showScenario(activeScenario);
      });
    }

    list.addEventListener("click", function (event) {
      const button = event.target.closest("[data-open-scenario]");
      if (button) {
        showScenario(button.dataset.openScenario);
      }
    });
  });
}());
