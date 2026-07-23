// Altere estes pesos para ajustar a classificação futuramente. Pontos baixos indicam início mais básico; pontos altos indicam prontidão.
const pesos = {
  ponto_partida: {
    sedentario: 0,
    caminho: 1,
    treino_algumas_vezes: 2,
    treino_sempre: 3,
  },
  energia: { muito_baixa: 0, baixa: 1, normal: 2, boa: 3 },
  alimentacao: {
    sem_rotina: 0,
    "2_3_refeicoes": 1,
    tenta_comer_bem: 2,
    rotina_organizada: 3,
  },
  tempo_disponivel: {
    "10_15_min": 0,
    "20_30_min": 1,
    "30_45_min": 2,
    mais_45_min: 3,
  },
  principal_obstaculo: {
    falta_disciplina: 1,
    comeco_e_paro: 1,
    nao_saber_o_que_fazer: 1,
    falta_tempo: 0,
    ansiedade_doce: 0,
  },
  intencao_inicio: { talvez: 0, sim_entender_melhor: 1, sim_agora: 3 },
};
const perfis = {
  zero: {
    perfil: "Começando do zero",
    titulo: "Seu melhor caminho é começar de forma simples e progressiva.",
    texto:
      "Pelas suas respostas, o principal desafio não é fazer tudo de uma vez, mas criar uma rotina que seja possível manter. Começar com treinos curtos e metas realistas pode ajudar você a desenvolver mais constância.",
    recomendacoes: [
      "Comece com treinos curtos e guiados.",
      "Escolha metas realistas para os primeiros 7 dias.",
      "Priorize consistência antes de intensidade.",
    ],
  },
  constancia: {
    perfil: "Precisa recuperar a constância",
    titulo: "Você não precisa recomeçar do zero. Precisa de constância.",
    texto:
      "Você já possui algum contato com exercícios, mas precisa de um plano mais claro para não depender apenas da motivação. Uma rotina guiada pode facilitar sua evolução durante os próximos 30 dias.",
    recomendacoes: [
      "Defina horários fixos para treinar.",
      "Use um plano simples para evitar começar e parar.",
      "Acompanhe pequenos avanços semanais.",
    ],
  },
  avancar: {
    perfil: "Pronto para avançar",
    titulo: "Você está em um bom momento para acelerar sua evolução.",
    texto:
      "Seu ponto de partida indica que você já possui uma base importante. Com uma estratégia organizada, metas claras e acompanhamento, você pode aproveitar os próximos 30 dias para avançar com mais direção.",
    recomendacoes: [
      "Organize metas claras para 30 dias.",
      "Mantenha progressão com treinos guiados.",
      "Use o desafio para transformar esforço em rotina.",
    ],
  },
};
function calcularDiagnostico(r = {}) {
  let score = 0;
  Object.keys(pesos).forEach((k) => {
    score += pesos[k][r[k]] ?? 0;
  });
  let p =
    score <= 5 ? perfis.zero : score <= 11 ? perfis.constancia : perfis.avancar;
  return {
    ...p,
    score,
    aviso:
      "Os resultados podem variar de pessoa para pessoa. O desafio não substitui orientação médica ou nutricional individualizada.",
  };
}
module.exports = { calcularDiagnostico };
