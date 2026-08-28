/* ================================================================
   ROADMAPS — dados, painel e progressão persistida no aparelho
   ================================================================ */


/* ----------------------------------------------------------------
   1. CONFIGURAÇÕES GERAIS
   ---------------------------------------------------------------- */

// Cole aqui o link do Google Forms de avaliação.
const EVALUATION_FORM_URL = "https://forms.gle/3GxMXQ3fkEzREJpL9";

// Nome usado para salvar o progresso no localStorage do navegador.
const STORAGE_KEY = "iter-lumen-progress";

// Quantidade de pontos necessária para desbloquear uma habilidade.
const SKILL_COST = 1;


/* ----------------------------------------------------------------
   2. CONTEÚDO DOS ROADMAPS
   ---------------------------------------------------------------- */

const roadmapData = {
  start: {
    number: "00",
    kicker: "ORIENTAÇÃO",
    title: "Comece aqui",
    intro:
      "Iter Lumen é um sistema de navegação: você escolhe um destino, compreende a sequência e avança por marcos demonstráveis.",
    whyTitle: "Sobre o projeto",
    why:
      "A plataforma reduz o custo de decisão para jovens que encontram muitos conteúdos, mas pouca sequência, contexto e priorização. Ela não substitui o estudo: organiza a jornada.",
    steps: [
      "Abra uma das três constelações.",
      "Leia o marco exigido antes de escolher um recurso.",
      "Desbloqueie uma habilidade e produza a demonstração proposta.",
      "Registre o marco somente quando conseguir mostrar o resultado.",
    ],
    resources: [
      {
        type: "Método",
        title: "Conhecer → aplicar → demonstrar",
        note: "Progresso por capacidade, não por conteúdo consumido.",
      },
      {
        type: "Princípio",
        title: "Uma direção por vez",
        note: "Aprofunde antes de multiplicar escolhas.",
      },
    ],
  },

  web: {
    number: "01.1",
    kicker: "COMPETÊNCIA TÉCNICA",
    title: "Desenvolvimento Web",
    intro:
      "Construa interfaces acessíveis e responsivas antes de depender de abstrações maiores.",
    why:
      "HTML, CSS e JavaScript formam a camada visível da web e permitem compreender qualquer framework posterior.",
    steps: [
      "Página semântica com HTML.",
      "Layout responsivo com Flexbox e Grid.",
      "Interação de DOM com JavaScript.",
      "Marco: publicar uma página utilizável em celular e desktop.",
    ],
    resources: [
      {
        type: "Curso",
        title: "freeCodeCamp — Responsive Web Design",
        note: "Gratuito e baseado em prática. Em inglês no youtube",
      },
      {
        type: "Curso",
        title: "Programação Web — Curso Programação Web Completo",
        note: "Gratuito. Playlist completa no youtube. HTML, CSS, JS e Bootrap",
      },
      {
        type: "Livro",
        title: "HTML & CSS",
        note: "Jon Duckett.",
      },
      {
        type: "Docs",
        title: "MDN Web Docs",
        note: "Referência técnica oficial da web.",
      },
    ],
  },

  python: {
    number: "01.2",
    kicker: "COMPETÊNCIA TÉCNICA",
    title: "Python",
    intro:
      "Aprenda programação construindo soluções pequenas, legíveis e verificáveis.",
    why:
      "Python combina sintaxe acessível com aplicações em automação, back-end, dados e inteligência artificial. Além de ser uma das melhores linguagens para quem está começando, simples e eficiente.",
    steps: [
      "Tipos, decisões, repetições e funções.",
      "Coleções, módulos, arquivos e exceções.",
      "Testes e organização do código.",
      "Marco: automatizar uma tarefa real e documentar o uso.",
    ],
    resources: [
      {
        type: "Curso",
        title: "CS50P",
        note: "Harvard — gratuito e exigente. Opções em português, considerado um dos melhores cursos de Python, ótimo para desenvolver lógica de programação.",
      },
      {
        type: "Livro",
        title: "Python Crash Course",
        note: "Eric Matthes.",
      },
      {
        type: "Docs",
        title: "Python Tutorial",
        note: "Tutorial oficial.",
      },
    ],
  },

  data: {
    number: "01.3",
    kicker: "COMPETÊNCIA TÉCNICA",
    title: "Dados & SQL",
    intro:
      "Modele informação e transforme perguntas em consultas reproduzíveis.",
    why:
      "Dados bem estruturados reduzem ambiguidade e sustentam sistemas e decisões.",
    steps: [
      "Entidades, atributos e relacionamentos.",
      "Filtros, joins e agregações.",
      "Normalização e integridade.",
      "Marco: modelar e consultar um banco para um problema local.",
    ],
    resources: [
      {
        type: "Curso",
        title: "SQLBolt",
        note: "Lições interativas gratuitas.",
      },
      {
        type: "Livro",
        title: "Learning SQL",
        note: "Alan Beaulieu.",
      },
    ],
  },

  communication: {
    number: "02.1",
    kicker: "COMPETÊNCIA HUMANA",
    title: "Comunicação",
    intro:
      "Organize ideias para que outras pessoas compreendam, confiem e consigam agir.",
    why:
      "Valor não comunicado permanece invisível. Clareza melhora colaboração, negociação e liderança.",
    steps: [
      "Defina objetivo e audiência.",
      "Estruture contexto, tese e ação.",
      "Elimine ambiguidade.",
      "Marco: explicar um tema complexo em uma página clara.",
    ],
    resources: [
      {
        type: "Canal",
        title: "El Professor da Oratória",
        note: "Apresenta vários conceitos. Bom para quem nunca teve contato com técnicas de comunicação.",
      },
      {
        type: "Livro",
        title: "Como fazer amigos e influenciar pessoas",
        note: "Dale Carnegie",
      },
      {
        type: "Livro",
        title: "As armas da persuasão",
        note: "Robert Cialdini",
      },
      {
        type: "Livro",
        title: "O Animal Social",
        note: "Eliot Aronson",
      },
      {
        type: "Livro",
        title: "The Pyramid Principle",
        note: "Barbara Minto.",
      },
      {
        type: "Livro",
        title: "On Writing Well",
        note: "William Zinsser.",
      },
    ],
  },

  systems: {
    number: "02.2",
    kicker: "COMPETÊNCIA HUMANA",
    title: "Pensamento sistêmico",
    intro:
      "Veja relações, atrasos, incentivos e efeitos de segunda ordem.",
    why:
      "Problemas complexos raramente têm uma causa isolada; intervenções locais podem deslocar o problema.",
    steps: [
      "Delimite sistema e objetivo.",
      "Mapeie estoques, fluxos e ciclos.",
      "Localize atrasos e incentivos.",
      "Marco: produzir um mapa causal e testar uma intervenção.",
    ],
    resources: [
      {
        type: "Curso",
        title: "Pensamento Sistêmico",
        note: "Prof. João Arantes",
      },
      {
        type: "Livro",
        title: "Thinking in Systems",
        note: "Donella H. Meadows.",
      },
      {
        type: "Livro",
        title: "The Fifth Discipline",
        note: "Peter Senge.",
      },
    ],
  },

  career: {
    number: "02.3",
    kicker: "COMPETÊNCIA HUMANA",
    title: "Estratégia de carreira",
    intro:
      "Construa capital profissional com habilidades, provas e escolhas coerentes.",
    why:
      "Projetos e reputação reduzem a distância entre o que você sabe fazer e o que o mercado consegue verificar.",
    steps: [
      "Escolha um problema profissional valioso.",
      "Mapeie competências complementares.",
      "Crie uma prova de trabalho.",
      "Marco: obter feedback externo sobre um projeto publicado.",
    ],
    resources: [
      {
        type: "Livro",
        title: "So Good They Can't Ignore You",
        note: "Cal Newport.",
      },
      {
        type: "Livro",
        title: "Designing Your Life",
        note: "Bill Burnett e Dave Evans.",
      },
    ],
  },

  freelance: {
    number: "03.1",
    kicker: "RENDA DIGITAL",
    title: "Serviços freelance",
    intro:
      "Venda um resultado específico para um público específico.",
    why:
      "Serviços exigem pouco capital e geram aprendizado direto sobre problema, cliente, preço e entrega.",
    steps: [
      "Escolha uma dor solucionável.",
      "Crie uma oferta pequena.",
      "Produza duas amostras.",
      "Marco: apresentar a oferta a cinco clientes potenciais.",
    ],
    resources: [
      {
        type: "Livro",
        title: "The Win Without Pitching Manifesto",
        note: "Blair Enns.",
      },
      {
        type: "Guia",
        title: "Sebrae — formação de preço",
        note: "Conteúdo gratuito.",
      },
    ],
  },

  content: {
    number: "03.2",
    kicker: "RENDA DIGITAL",
    title: "Conteúdo",
    intro:
      "Construa confiança publicando conhecimento útil de forma consistente.",
    why:
      "Conteúdo funciona como distribuição, portfólio e laboratório; o retorno é lento, mas cumulativo.",
    steps: [
      "Defina tema e público.",
      "Escolha formato sustentável.",
      "Publique uma série coerente.",
      "Marco: dez peças e análise dos sinais recebidos.",
    ],
    resources: [
      {
        type: "Livro",
        title: "Show Your Work!",
        note: "Austin Kleon.",
      },
      {
        type: "Livro",
        title: "The Content Trap",
        note: "Bharat Anand.",
      },
    ],
  },

  product: {
    number: "03.3",
    kicker: "RENDA DIGITAL",
    title: "Produto digital",
    intro:
      "Transforme um problema repetido em uma solução replicável e testável.",
    why:
      "Produtos podem escalar, mas carregam o risco de construir sem demanda; validação vem antes de sofisticação.",
    steps: [
      "Observe um problema recorrente.",
      "Converse com pessoas afetadas.",
      "Crie a menor solução utilizável.",
      "Marco: obter uso ou pagamento real antes de expandir.",
    ],
    resources: [
      {
        type: "Livro",
        title: "The Mom Test",
        note: "Rob Fitzpatrick.",
      },
      {
        type: "Livro",
        title: "The Lean Startup",
        note: "Eric Ries.",
      },
    ],
  },
};


/* ----------------------------------------------------------------
   3. ESTADO E ARMAZENAMENTO LOCAL
   ---------------------------------------------------------------- */

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    return {
      points: saved?.points || 0,
      orientationComplete: Boolean(saved?.orientationComplete),
      unlocked: Array.isArray(saved?.unlocked)
        ? saved.unlocked
        : [],
    };
  } catch {
    return {
      points: 0,
      orientationComplete: false,
      unlocked: [],
    };
  }
}

let progress = loadProgress();
let currentNode = null;
let lastFocused = null;
let toastTimer;

function saveProgress() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(progress),
  );
}

function isUnlocked(skill) {
  return progress.unlocked.includes(skill);
}


/* ----------------------------------------------------------------
   4. ELEMENTOS DA INTERFACE
   ---------------------------------------------------------------- */

const panel = document.querySelector("#detail-panel");
const backdrop = document.querySelector("#panel-backdrop");
const closeButton = document.querySelector("#close-panel");
const counter = document.querySelector("#points-counter");
const popover = document.querySelector("#points-popover");
const toast = document.querySelector("#toast");


/* ----------------------------------------------------------------
   5. RENDERIZAÇÃO DA INTERFACE
   ---------------------------------------------------------------- */

function showToast(message) {
  clearTimeout(toastTimer);

  toast.textContent = message;
  toast.classList.add("is-visible");

  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3000);
}

/*
  Uma única renderização mantém o contador, a orientação
  e os cadeados sincronizados.
*/
function renderProgress() {
  document.querySelector("#points-value").textContent =
    progress.points;

  counter.setAttribute(
    "aria-label",
    `${progress.points} pontos de habilidade`,
  );

  document
    .querySelector(".start-node")
    .classList.toggle(
      "is-complete",
      progress.orientationComplete,
    );

  document.querySelector("#orientation-status").textContent =
    progress.orientationComplete
      ? "Orientação concluída"
      : "Orientação inicial · +3 pontos";

  document
    .querySelectorAll("[data-skill]")
    .forEach((button) => {
      const unlocked = isUnlocked(button.dataset.skill);
      const skillName =
        button.querySelector("b").textContent;

      button.classList.toggle(
        "is-unlocked",
        unlocked,
      );

      button.querySelector(".lock-state").textContent =
        unlocked ? "✓" : "⌁";

      button.setAttribute(
        "aria-label",
        `${skillName}: ${
          unlocked
            ? "desbloqueada"
            : "bloqueada"
        }`,
      );
    });
}

function renderResources(resources) {
  return resources
    .map(
      (item) =>
        `<article class="resource-card">` +
        `<span>${item.type}</span>` +
        `<div>` +
        `<strong>${item.title}</strong>` +
        `<small>${item.note}</small>` +
        `</div>` +
        `</article>`,
    )
    .join("");
}

function renderPanelActions(nodeKey) {
  const actions =
    document.querySelector("#panel-actions");

  if (nodeKey === "start") {
    actions.innerHTML =
      `<button class="panel-action" data-panel-action="orientation" ${
        progress.orientationComplete
          ? "disabled"
          : ""
      }>` +
      `${
        progress.orientationComplete
          ? "Orientação concluída"
          : "Concluir orientação · +3 pontos"
      }` +
      `</button>` +
      `<button class="panel-action secondary" data-panel-action="evaluate">` +
      `Avaliar o projeto` +
      `</button>`;

    return;
  }

  if (isUnlocked(nodeKey)) {
    actions.innerHTML =
      `<button class="panel-action" disabled>` +
      `Habilidade desbloqueada` +
      `</button>` +
      `<button class="panel-action secondary" data-panel-action="close">` +
      `Voltar ao mapa` +
      `</button>`;

    return;
  }

  actions.innerHTML =
    `<button class="panel-action" data-panel-action="unlock" ${
      progress.points < SKILL_COST
        ? "disabled"
        : ""
    }>` +
    `Desbloquear · ${SKILL_COST} ponto` +
    `</button>` +
    `<button class="panel-action secondary" data-panel-action="close">` +
    `Decidir depois` +
    `</button>`;
}


/* ----------------------------------------------------------------
   6. PAINEL DE DETALHES
   ---------------------------------------------------------------- */

function openPanel(nodeKey, trigger) {
  const data = roadmapData[nodeKey];

  if (!data) {
    return;
  }

  currentNode = nodeKey;
  lastFocused =
    trigger || document.activeElement;

  document.querySelector("#panel-kicker").textContent =
    data.kicker;

  document.querySelector("#panel-number").textContent =
    data.number;

  document.querySelector("#panel-title").textContent =
    data.title;

  document.querySelector("#panel-intro").textContent =
    data.intro;

  document.querySelector("#panel-why-title").textContent =
    data.whyTitle || "Por que aprender";

  document.querySelector("#panel-why").textContent =
    data.why;

  document.querySelector("#panel-steps").innerHTML =
    data.steps
      .map((step) => `<li>${step}</li>`)
      .join("");

  document.querySelector("#panel-resources").innerHTML =
    renderResources(data.resources);

  renderPanelActions(nodeKey);

  backdrop.hidden = false;

  requestAnimationFrame(() => {
    backdrop.classList.add("is-visible");
    panel.classList.add("is-open");
  });

  panel.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  closeButton.focus();
}

function closePanel() {
  panel.classList.remove("is-open");
  backdrop.classList.remove("is-visible");

  panel.setAttribute(
    "aria-hidden",
    "true",
  );

  document.body.style.overflow = "";

  setTimeout(() => {
    backdrop.hidden = true;
    lastFocused?.focus();
  }, 320);
}

function openEvaluationForm() {
  if (!EVALUATION_FORM_URL) {
    showToast(
      "Adicione o link de avaliação em EVALUATION_FORM_URL no roadmaps.js.",
    );

    return;
  }

  window.open(
    EVALUATION_FORM_URL,
    "_blank",
    "noopener,noreferrer",
  );
}

function togglePath(button) {
  const list = document.querySelector(
    `[data-skill-list="${button.dataset.path}"]`,
  );

  const expanded =
    button.getAttribute("aria-expanded") === "true";

  button.setAttribute(
    "aria-expanded",
    String(!expanded),
  );

  button.querySelector("i").textContent =
    expanded ? "+" : "−";

  list.hidden = expanded;
}


/* ----------------------------------------------------------------
   7. EVENTOS DO MAPA
   ---------------------------------------------------------------- */

// Abre e fecha as listas de habilidades de cada caminho.
document
  .querySelectorAll("[data-path]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      togglePath(button);
    });
  });

// Abre o painel de orientação inicial.
document
  .querySelector(".start-node")
  .addEventListener("click", (event) => {
    openPanel(
      "start",
      event.currentTarget,
    );
  });

// Abre o painel da habilidade selecionada.
document
  .querySelectorAll("[data-skill]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      openPanel(
        button.dataset.skill,
        button,
      );
    });
  });

// Abre o formulário pelos botões externos ao painel.
document
  .querySelectorAll("[data-action='evaluate']")
  .forEach((button) => {
    button.addEventListener(
      "click",
      openEvaluationForm,
    );
  });


/* ----------------------------------------------------------------
   8. EVENTOS DO CONTADOR DE PONTOS
   ---------------------------------------------------------------- */

counter.addEventListener("click", () => {
  const willOpen = popover.hidden;

  popover.hidden = !willOpen;

  counter.setAttribute(
    "aria-expanded",
    String(willOpen),
  );
});

document
  .querySelector("#register-milestone")
  .addEventListener("click", () => {
    progress.points += 1;

    saveProgress();
    renderProgress();

    popover.hidden = true;

    counter.setAttribute(
      "aria-expanded",
      "false",
    );

    showToast(
      "Marco registrado: +1 ponto de habilidade.",
    );
  });


/* ----------------------------------------------------------------
   9. EVENTOS DO PAINEL
   ---------------------------------------------------------------- */

document
  .querySelector("#panel-actions")
  .addEventListener("click", (event) => {
    const button = event.target.closest(
      "[data-panel-action]",
    );

    if (!button || button.disabled) {
      return;
    }

    if (
      button.dataset.panelAction === "orientation" &&
      !progress.orientationComplete
    ) {
      progress.orientationComplete = true;
      progress.points += 3;

      saveProgress();
      renderProgress();
      renderPanelActions("start");

      showToast(
        "Orientação concluída: +3 pontos.",
      );
    }

    if (
      button.dataset.panelAction === "unlock" &&
      currentNode &&
      progress.points >= SKILL_COST
    ) {
      progress.points -= SKILL_COST;
      progress.unlocked.push(currentNode);

      saveProgress();
      renderProgress();
      renderPanelActions(currentNode);

      showToast(
        `${roadmapData[currentNode].title} foi desbloqueada.`,
      );
    }

    if (
      button.dataset.panelAction === "evaluate"
    ) {
      openEvaluationForm();
    }

    if (
      button.dataset.panelAction === "close"
    ) {
      closePanel();
    }
  });

closeButton.addEventListener(
  "click",
  closePanel,
);

backdrop.addEventListener(
  "click",
  closePanel,
);

document.addEventListener(
  "keydown",
  (event) => {
    if (
      event.key === "Escape" &&
      panel.classList.contains("is-open")
    ) {
      closePanel();
    }

    if (
      event.key === "Escape" &&
      !popover.hidden
    ) {
      popover.hidden = true;

      counter.setAttribute(
        "aria-expanded",
        "false",
      );
    }
  },
);


/* ----------------------------------------------------------------
   10. INICIALIZAÇÃO
   ---------------------------------------------------------------- */

renderProgress();