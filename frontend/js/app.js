import { data } from "./data.js";
import { renderStep } from "./renderers.js";
import { saveState, loadState, clearState } from "./storage.js";
import { createLead } from "./api.js";
import { getUtm, track } from "./tracking.js";
const root = document.querySelector("#quiz"),
  bar = document.querySelector("#progressBar"),
  txt = document.querySelector("#progressText");
const state = loadState() || {
  currentStep: 0,
  respostas: {},
  lead: { nome: "", telefone: "", email: "" },
  utm: getUtm(),
  resultado: null,
  leadId: null,
};
let sending = false;
track("quiz_started");
const mainSteps = data.filter(
  (s) => !["loading", "resultado"].includes(s.type),
).length;
function pct() {
  const s = data[state.currentStep];
  if (s?.type === "resultado") return 100;
  if (s?.type === "loading") return 95;
  if (s?.type === "form_lead") return 90;
  return Math.min(89, Math.round((state.currentStep / mainSteps) * 90));
}
function render() {
  saveState(state);
  const p = pct();
  bar.style.width = p + "%";
  txt.textContent = p + "% concluído";
  root.classList.remove("show");
  setTimeout(() => {
    root.innerHTML = renderStep(data[state.currentStep], state);
    root.classList.add("show");
    bind();
    if (data[state.currentStep].type === "form_lead") track("lead_form_viewed");
    if (data[state.currentStep].type === "loading") runLoading();
    if (data[state.currentStep].type === "resultado")
      track("diagnosis_viewed", { leadId: state.leadId });
  }, 80);
}
function next() {
  state.currentStep = Math.min(state.currentStep + 1, data.length - 1);
  render();
}
function prev() {
  state.currentStep = Math.max(state.currentStep - 1, 0);
  render();
}
function bind() {
  root.querySelector("[data-back]")?.addEventListener("click", prev);
  root.querySelector("[data-next]")?.addEventListener("click", next);
  root.querySelectorAll("[data-value]").forEach(
    (b) =>
      (b.onclick = () => {
        state.respostas[data[state.currentStep].key] = b.dataset.value;
        track("quiz_step_completed", { step: state.currentStep });
        render();
        setTimeout(next, 300);
      }),
  );
  const tel = root.querySelector("input[name=telefone]");
  if (tel) tel.oninput = (e) => (e.target.value = mask(e.target.value));
  root.querySelector("#leadForm")?.addEventListener("submit", submit);
  root.querySelector("[data-clear]")?.addEventListener("click", () => {
    clearState();
    location.href = "/";
  });
  root.querySelector("[data-checkout]")?.addEventListener("click", () => {
    track("checkout_clicked");
    const u = new URL(data.at(-1).checkoutUrl);
    Object.entries(state.utm).forEach(
      ([k, v]) => v && u.searchParams.set(k, v),
    );
    location.href = u.toString();
  });
}
function mask(v) {
  let d = v.replace(/\D/g, "").slice(0, 11);
  return d.replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{5})(\d)/, "$1-$2");
}
function err(id, msg) {
  const e = root.querySelector("#e-" + id);
  if (e) e.textContent = msg || "";
}
async function submit(ev) {
  ev.preventDefault();
  if (sending) return;
  const f = new FormData(ev.target);
  state.lead = {
    nome: f.get("nome").trim(),
    telefone: f.get("telefone").trim(),
    email: f.get("email").trim(),
  };
  ["nome", "telefone", "email", "consentimento"].forEach((x) => err(x, ""));
  let ok = true;
  if (state.lead.nome.length < 2) {
    err("nome", "Informe seu nome.");
    ok = false;
  }
  if (state.lead.telefone.replace(/\D/g, "").length < 10) {
    err("telefone", "Informe um WhatsApp válido.");
    ok = false;
  }
  if (
    state.lead.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.lead.email)
  ) {
    err("email", "Informe um e-mail válido.");
    ok = false;
  }
  if (!f.get("consentimento")) {
    err("consentimento", "Você precisa concordar para continuar.");
    ok = false;
  }
  if (!ok) return;
  sending = true;
  ev.submitter.textContent = "Enviando...";
  try {
    const r = await createLead({
      lead: state.lead,
      respostas: state.respostas,
      utm: state.utm,
      origem: location.href,
      consentimento: true,
    });
    state.resultado = r.resultado;
    state.leadId = r.id;
    track("lead_submitted", { leadId: r.id });
    next();
  } catch (e) {
    Object.entries(e.errors || {}).forEach(([k, v]) => err(k, v));
    if (!e.errors) alert(e.message || "Erro ao enviar. Tente novamente.");
  } finally {
    sending = false;
  }
}
function runLoading() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches,
    dur = reduce ? 500 : 5000,
    start = Date.now();
  const tick = () => {
    const n = Math.min(100, Math.round(((Date.now() - start) / dur) * 100));
    root.querySelector("#analysisPct").textContent = n + "%";
    root.querySelector("#analysisBar").style.width = n + "%";
    root.querySelectorAll("[data-pct]").forEach((li) => {
      if (n >= li.dataset.pct)
        li.textContent = "✓ " + li.textContent.replace(/^. /, "");
    });
    if (n < 100) requestAnimationFrame(tick);
    else setTimeout(next, 400);
  };
  tick();
}
render();
