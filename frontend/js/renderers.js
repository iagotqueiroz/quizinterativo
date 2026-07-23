const label = (v) => String(v || "").replaceAll("_", " ");
function back(can) {
  return can ? '<button class="back" data-back>← Voltar</button>' : "";
}
function options(step, state, cls) {
  return `<div class="${cls}">${step.options.map((o) => `<button class="choice ${state.respostas[step.key] === o.valor ? "selected" : ""}" data-value="${o.valor}">${o.img ? `<img src="${o.img}" alt="${o.texto}">` : '<span class="emoji">✓</span>'}<span>${o.texto}</span><i aria-hidden="true"></i></button>`).join("")}</div>`;
}
export function renderStep(step, state) {
  switch (step.type) {
    case "card_escolha_unica":
      return `${back(state.currentStep > 0)}<h1>${step.question}</h1>${options(step, state, "card-grid")}`;
    case "btn_escolha_unica":
      return `${back(true)}<h1>${step.question}</h1>${options(step, state, "button-list")}`;
    case "conteudo":
      return `${back(true)}<img class="hero" src="${step.img}" alt="${step.title}"><h1>${step.title}</h1><p>${step.text}</p><button class="cta" data-next>${step.button}</button>`;
    case "form_lead":
      return `${back(true)}<h1>${step.title}</h1><p>${step.text}</p><form id="leadForm" novalidate><label>Como podemos chamar você?<input name="nome" placeholder="Digite seu primeiro nome" value="${state.lead.nome || ""}" required></label><small id="e-nome"></small><label>Qual é o seu melhor WhatsApp?<input name="telefone" inputmode="tel" placeholder="(27) 99999-9999" value="${state.lead.telefone || ""}" required></label><em>Enviaremos seu acesso e as informações do desafio por este número.</em><small id="e-telefone"></small><label>Qual é o seu e-mail?<input name="email" type="email" placeholder="voce@email.com" value="${state.lead.email || ""}"></label><em>Opcional. Também podemos enviar uma cópia do diagnóstico por e-mail.</em><small id="e-email"></small><label class="consent"><input type="checkbox" name="consentimento" required> Concordo em receber informações sobre o Desafio de 30 dias pelo WhatsApp ou e-mail informado. Meus dados não serão compartilhados com terceiros.</label><small id="e-consentimento"></small><button class="cta" id="submitLead">${step.button}</button></form>`;
    case "loading":
      return `<h1>${step.title}</h1><p>${step.text}</p><div class="loader"></div><div class="analysis"><span id="analysisPct">0%</span><div class="progress"><span id="analysisBar"></span></div><ul>${step.steps.map((s) => `<li data-pct="${s.percent}">○ ${s.text}</li>`).join("")}</ul></div>`;
    case "resultado":
      const r = state.resultado || {};
      return `<h1>${state.lead.nome || "Seu"}, seu diagnóstico está pronto.</h1><div class="badge">${r.perfil || "Diagnóstico fitness"}</div><h2>${r.titulo || step.title}</h2><p>${r.texto || ""}</p><div class="summary"><b>Objetivo:</b> ${label(state.respostas.objetivo)}<br><b>Obstáculo:</b> ${label(state.respostas.principal_obstaculo)}<br><b>Tempo por dia:</b> ${label(state.respostas.tempo_disponivel)}</div><ul>${(r.recomendacoes || []).map((x) => `<li>✓ ${x}</li>`).join("")}</ul><p class="warning">${r.aviso || step.warning}</p><button class="cta" data-checkout>${step.button}</button><a class="secondary" href="https://wa.me/5500000000000" target="_blank">Falar no WhatsApp</a><button class="link" data-clear>Limpar progresso salvo</button>`;
  }
}
