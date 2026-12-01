export const serviceGroups = [
  {
    title: "Tranças individuais",
    styles: ["Box Braids", "Knotless", "Gyps Braids", "Boho Braids"],
  },
  {
    title: "Traçados junto à cabeça",
    styles: ["Ghana", "Nagô", "Boxeadora"],
  },
  {
    title: "Aplicações e texturas",
    styles: ["Entrelace", "Entrelace com Nagô", "Crochê Braids", "Twister"],
  },
  {
    title: "Penteados e comprimentos",
    styles: ["Chanel", "Rabo de Cavalo", "Penteados femininos e masculinos"],
  },
];

// Valores e durações ficam centralizados aqui até confirmação da cliente.
export const servicePrices = serviceGroups
  .flatMap((group) => group.styles)
  .map((name) => ({
    name,
    price: "R$ [PREENCHER]",
    duration: "[PREENCHER]",
  }));

export const additionalServices = [
  { name: "Decorações", price: "R$ [PREENCHER]" },
  { name: "Finalizações personalizadas", price: "R$ [PREENCHER]" },
];

export const bookingCards = [
  {
    title: "Preparação",
    lead: "Orientações para o dia do atendimento:",
    value: "[PREENCHER]",
  },
  {
    title: "Regulamento",
    lead: "Horários, sinal, atrasos e cancelamentos:",
    value: "[PREENCHER]",
  },
  {
    title: "Pagamento",
    lead: "Formas de pagamento aceitas:",
    value: "[PREENCHER]",
  },
];

export const faqItems = [
  {
    question: "Como consulto os valores e a duração?",
    answer:
      "Os valores e o tempo de cada modelo ainda não estão preenchidos neste catálogo. Envie o nome ou uma foto de referência para a Rebeca confirmar esses detalhes.",
  },
  {
    question: "O que posso enviar na primeira mensagem?",
    answer:
      "Conte o estilo que chamou sua atenção ou envie uma foto de referência para a Rebeca entender o que você procura.",
  },
  {
    question: "Onde é o atendimento?",
    answer:
      "A cidade informada é Lucas do Rio Verde, no Mato Grosso. O endereço completo e o ponto de encontro devem ser alinhados diretamente com a Rebeca.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "As formas de pagamento ainda precisam ser confirmadas. Pergunte à Rebeca antes de combinar o atendimento.",
  },
];
