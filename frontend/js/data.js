export const data = [
  {
    type: "card_escolha_unica",
    key: "sexo",
    question: "Para começar seu diagnóstico fitness, qual seu sexo?",
    options: [
      { texto: "Homem", valor: "h", img: "assets/homem.png" },
      { texto: "Mulher", valor: "m", img: "assets/mulher.png" },
    ],
  },
  {
    type: "card_escolha_unica",
    key: "faixa_idade",
    question: "Qual sua faixa de idade?",
    options: [
      { texto: "18-25", valor: "18-25", img: "assets/homem.png"},
      { texto: "26-40", valor: "26-40", img: "assets/homem18-25.png" },
      { texto: "41-55", valor: "41-55", img: "assets/homem41-55.png" },
      { texto: "56+", valor: "56+", img: "assets/homem56+.png" },
    ],
  },
  {
    type: "card_escolha_unica",
    key: "fisico_atual",
    question: "Como você descreveria seu físico atualmente?",
    options: [
      { texto: "Magro", valor: "magro", img: "assets/homem.png" },
      { texto: "Falso magro", valor: "falso_magro" },
      { texto: "Sobrepeso", valor: "sobrepeso" },
      { texto: "Obesidade", valor: "obesidade" },
    ],
  },
  {
    type: "btn_escolha_unica",
    key: "tempo_necessidade",
    question: "Há quanto tempo você sente que precisa cuidar melhor do corpo?",
    options: [
      { texto: "Há poucos meses", valor: "poucos_meses" },
      { texto: "Entre 6 meses e 1 ano", valor: "6m_1a" },
      { texto: "Entre 1 e 3 anos", valor: "1a_3a" },
      { texto: "Mais de 3 anos", valor: "mais_3a" },
    ],
  },
  {
    type: "conteudo",
    title: "Antes de continuar…",
    text: "Muita gente começa exatamente de onde você está agora: com pouco tempo, pouca constância e sem saber qual treino seguir. O objetivo do diagnóstico é identificar seu ponto de partida e te mostrar o caminho mais simples para começar o Desafio de 30 dias.",
    img: "assets/case01.webp",
    button: "Continuar meu diagnóstico",
  },
  {
    type: "btn_escolha_unica",
    key: "ponto_partida",
    question: "Qual é seu ponto de partida hoje?",
    options: [
      { texto: "Sou sedentário", valor: "sedentario" },
      { texto: "Faço caminhadas às vezes", valor: "caminho" },
      { texto: "Treino de vez em quando", valor: "treino_algumas_vezes" },
      { texto: "Treino regularmente", valor: "treino_sempre" },
    ],
  },
  {
    type: "btn_escolha_unica",
    key: "energia",
    question: "Como está sua energia ultimamente?",
    options: [
      { texto: "Muito baixa", valor: "muito_baixa" },
      { texto: "Baixa", valor: "baixa" },
      { texto: "Normal", valor: "normal" },
      { texto: "Boa", valor: "boa" },
    ],
  },
  {
    type: "btn_escolha_unica",
    key: "alimentacao",
    question: "Como está sua alimentação hoje?",
    options: [
      { texto: "Como sem rotina definida", valor: "sem_rotina" },
      { texto: "Faço 2 a 3 refeições por dia", valor: "2_3_refeicoes" },
      {
        texto: "Tento comer bem, mas escorrego bastante",
        valor: "tenta_comer_bem",
      },
      {
        texto: "Tenho uma rotina alimentar organizada",
        valor: "rotina_organizada",
      },
    ],
  },
  {
    type: "conteudo",
    title: "Você não precisa começar perfeito.",
    text: "Muitos alunos começam com dúvidas, pouca constância e sem clareza do que fazer. O mais importante agora é entender seu ponto de partida para seguir um plano simples, possível e guiado.",
    img: "assets/case02.webp",
    button: "Entendi, continuar",
  },
  {
    type: "btn_escolha_unica",
    key: "objetivo",
    question: "O que você mais quer conquistar nos próximos 30 dias?",
    options: [
      {
        texto: "Reduzir gordura abdominal",
        valor: "reduzir_gordura_abdominal",
      },
      { texto: "Desinchar e me sentir mais leve", valor: "desinchar" },
      { texto: "Melhorar energia e disposição", valor: "melhorar_energia" },
      { texto: "Criar rotina de treino", valor: "criar_rotina" },
      { texto: "Tudo isso junto", valor: "tudo_junto" },
    ],
  },
  {
    type: "btn_escolha_unica",
    key: "principal_obstaculo",
    question: "O que mais te atrapalha hoje?",
    options: [
      { texto: "Falta de tempo", valor: "falta_tempo" },
      { texto: "Falta de disciplina", valor: "falta_disciplina" },
      { texto: "Ansiedade ou vontade de comer doce", valor: "ansiedade_doce" },
      { texto: "Não saber o que fazer", valor: "nao_saber_o_que_fazer" },
      { texto: "Começo e paro", valor: "comeco_e_paro" },
    ],
  },
  {
    type: "btn_escolha_unica",
    key: "tempo_disponivel",
    question: "Quanto tempo por dia você conseguiria dedicar ao desafio?",
    options: [
      { texto: "10 a 15 minutos", valor: "10_15_min" },
      { texto: "20 a 30 minutos", valor: "20_30_min" },
      { texto: "30 a 45 minutos", valor: "30_45_min" },
      { texto: "Mais de 45 minutos", valor: "mais_45_min" },
    ],
  },
  {
    type: "conteudo",
    title: "O próximo passo precisa caber na sua rotina.",
    text: "Um plano bom não é o mais complicado: é aquele que você consegue seguir. Por isso, o Desafio de 30 dias foi pensado para ajudar você a criar constância com treinos guiados e orientação prática.",
    img: "assets/case03.webp",
    button: "Continuar e ver meu diagnóstico",
  },
  {
    type: "btn_escolha_unica",
    key: "intencao_inicio",
    question:
      "Se você recebesse um plano simples para seguir por 30 dias, você começaria ainda esta semana?",
    options: [
      { texto: "Sim, quero começar agora", valor: "sim_agora" },
      {
        texto: "Sim, mas preciso entender melhor",
        valor: "sim_entender_melhor",
      },
      { texto: "Talvez, depende da proposta", valor: "talvez" },
    ],
  },
  {
    type: "form_lead",
    title: "Seu diagnóstico está quase pronto.",
    text: "Preencha seus dados para liberar o resultado e receber as informações do Desafio de 30 dias.",
    button: "Liberar meu diagnóstico",
  },
  {
    type: "loading",
    title: "Analisando suas respostas…",
    text: "Estamos verificando seu ponto de partida para selecionar a recomendação mais adequada para você.",
    steps: [
      { percent: 35, text: "Verificando seu ponto de partida" },
      { percent: 70, text: "Calculando seu nível de compromisso" },
      { percent: 100, text: "Selecionando sua recomendação inicial" },
    ],
  },
  {
    type: "resultado",
    title: "Seu diagnóstico fitness está pronto!",
    warning:
      "Os resultados podem variar de pessoa para pessoa. O desafio não substitui orientação médica ou nutricional individualizada.",
    button: "Quero começar meu Desafio de 30 dias",
    checkoutUrl: "https://checkout.kiwify.com.br/SEU-LINK-AQUI",
  },
];
