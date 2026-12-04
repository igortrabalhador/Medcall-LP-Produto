export interface JourneyStage {
  id: string;
  number: string;
  title: string;
  medcallDoes: string;
  doctorStopsDoing: string;
}

export interface TestimonialSlot {
  id: string;
  label: string;
  doctorName: string;
  specialtyCrm: string;
  duration: string;
  quote: string;
  videoSrc: string;
  posterSrc: string;
}

export interface ReportCase {
  id: string;
  stage: string;
  status: "autorizacao" | "pendencia" | "confirmada";
  statusLabel: string;
  nextAction: string;
}

export interface FaqItem {
  id: string;
  question: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
}

/**
 * Configuracao de integracao do formulario e midias reais.
 * Preencha `formWebhookUrl` quando o endpoint do CRM estiver pronto.
 */
export const CLIENT_CONFIG = {
  formWebhookUrl: "",
  heroVideoSrc: "assets/video/dr-joao-pedro-andrade.mp4",
  heroVideoPoster: "assets/img/poster-joao-pedro.jpg",
  heroVideoDoctor: "Dr. João Pedro Andrade · Urologista",
  heroVideoQuote:
    "\"Conferir plano de saúde, autorização, agendamento... A Medcall assumiu essa rotina e me devolveu tempo com a minha família.\"",
  heroVideoDuration: "1m36s · com legenda",
};

export const NAV_LINKS = [
  { href: "#dor", label: "O desafio" },
  { href: "#jornada", label: "Como funciona" },
  { href: "#como-comeca", label: "Implantação" },
  { href: "#para-quem", label: "Para quem é" },
  { href: "#duvidas", label: "Dúvidas" },
];

export const FORM_OPTIONS = {
  surgeriesPerMonth: [
    "Até 5 cirurgias por mês",
    "6 a 15 cirurgias por mês",
    "16 a 30 cirurgias por mês",
    "Mais de 30 cirurgias por mês",
  ],
  monthlyRevenue: [
    "Até R$ 50 mil por mês",
    "R$ 50 mil a R$ 150 mil por mês",
    "R$ 150 mil a R$ 300 mil por mês",
    "Acima de R$ 300 mil por mês",
  ],
  startTimeline: [
    "Imediatamente",
    "Nos próximos 30 dias",
    "Em 2 a 3 meses",
    "Estou apenas conhecendo",
  ],
};

export const PAIN_ITEMS = [
  {
    num: "01",
    title: "Autorização que demora",
    description:
      "Guias paradas na operadora ou no hospital sem cobrança ativa atrasam o mapa cirúrgico e esfriam a decisão do paciente.",
  },
  {
    num: "02",
    title: "Paciente que some antes da data",
    description:
      "Entre o consultório e a internação, o paciente fica sem acompanhamento próximo, adia exames ou desiste sem avisar.",
  },
  {
    num: "03",
    title: "Documento incompleto cancela cirurgia",
    description:
      "Um pedido médico fora do padrão, termo ausente ou exame vencido trava o procedimento na véspera do centro cirúrgico.",
  },
  {
    num: "04",
    title: "Secretária sobrecarregada",
    description:
      "A equipe do consultório divide atenção entre recepção, agenda clínica e burocracia hospitalar, sem sistema nem rotina dedicada.",
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "indicacao",
    number: "01",
    title: "Indicação",
    medcallDoes:
      "Recebe a indicação cirúrgica logo após a consulta, inicia o contato no seu padrão de atendimento e orienta o paciente sobre os próximos passos.",
    doctorStopsDoing:
      "Você deixa de depender de recados soltos no WhatsApp para saber quem realmente decidiu operar.",
  },
  {
    id: "documentos-exames",
    number: "02",
    title: "Documentos e exames",
    medcallDoes:
      "Envia o checklist completo, confere pedidos, laudos, termos de consentimento e validade dos exames pré-operatórios.",
    doctorStopsDoing:
      "Você deixa de conferir documento por documento ou descobrir pendências na semana da cirurgia.",
  },
  {
    id: "autorizacao",
    number: "03",
    title: "Autorização",
    medcallDoes:
      "Protocola a solicitação junto ao hospital e à operadora, acompanha prazos e cobra retornos até a liberação formal da guia.",
    doctorStopsDoing:
      "Você e sua equipe param de perder horas em ligações e retornos repetidos com convênios.",
  },
  {
    id: "agendamento",
    number: "04",
    title: "Agendamento",
    medcallDoes:
      "Alinha data de centro cirúrgico, equipe envolvida, reserva de materiais e confirma todos os detalhes com o paciente.",
    doctorStopsDoing:
      "Você deixa de conciliar manualmente horários de hospital, paciente e equipe auxiliar.",
  },
  {
    id: "pre-operatorio",
    number: "05",
    title: "Pré-operatório",
    medcallDoes:
      "Acompanha risco cirúrgico, orientações de jejum, medicações e confirma a presença do paciente antes da internação.",
    doctorStopsDoing:
      "Você reduz cancelamentos de última hora por preparo incompleto ou falta de orientação.",
  },
  {
    id: "cirurgia-alta",
    number: "06",
    title: "Cirurgia e alta",
    medcallDoes:
      "Monitora o fluxo administrativo da internação à alta hospitalar e garante o registro organizado de cada etapa.",
    doctorStopsDoing:
      "Você entra e sai do centro cirúrgico focado apenas no ato médico e no cuidado clínico.",
  },
  {
    id: "pos-operatorio",
    number: "07",
    title: "Pós-operatório",
    medcallDoes:
      "Mantém contato programado no seu nome para checar adesão às orientações, dúvidas administrativas e encaminhar alertas clínicos a você.",
    doctorStopsDoing:
      "Você deixa de responder mensagens repetitivas de rotina enquanto atende ou opera.",
  },
  {
    id: "retorno",
    number: "08",
    title: "Retorno",
    medcallDoes:
      "Agenda e confirma as consultas de revisão pós-operatória e fecha o ciclo da jornada no relatório periódico.",
    doctorStopsDoing:
      "Você não perde o acompanhamento do paciente depois da alta nem a visibilidade do ciclo completo.",
  },
];

export const ONBOARDING_STEPS = [
  {
    num: "1",
    title: "Reunião de diagnóstico",
    description:
      "Mapeamos seu volume cirúrgico, os hospitais em que atua e onde os pacientes estão parando hoje.",
  },
  {
    num: "2",
    title: "Desenho do fluxo",
    description:
      "Definimos juntos o tom de comunicação, os protocolos de cada etapa e os momentos em que você deve ser acionado.",
  },
  {
    num: "3",
    title: "Implantação",
    description:
      "Estruturamos os canais de comunicação, o portal de acompanhamento e integramos a rotina sem trocar seu sistema atual.",
  },
  {
    num: "4",
    title: "Operação acompanhada",
    description:
      "Nossa equipe assume a condução diária em seu nome e entrega relatórios periódicos com cirurgias e pendências.",
  },
];

export const FIT_CRITERIA = {
  yes: [
    "Opera com frequência",
    "Atua em um ou mais hospitais",
    "Quer sair do operacional",
  ],
  no: [
    "Opera de forma eventual",
    "Quer só agendamento",
  ],
};

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: "dr-joao-pedro",
    label: "Depoimento em vídeo · 1m36s",
    doctorName: "Dr. João Pedro Andrade",
    specialtyCrm: "Urologista · Parceiro MedCall",
    duration: "1m36s",
    quote:
      "\"Conferir plano de saúde, situação de autorização e gestão da agenda me demandava muito tempo. A Medcall aliviou essas obrigações mantendo a qualidade com meus pacientes.\"",
    videoSrc: "assets/video/dr-joao-pedro-andrade.mp4",
    posterSrc: "assets/img/poster-joao-pedro.jpg",
  },
  {
    id: "dr-ricardo-freitas",
    label: "Depoimento em vídeo · 1m14s",
    doctorName: "Dr. Ricardo Freitas",
    specialtyCrm: "Urologista · Parceiro MedCall",
    duration: "1m14s",
    quote:
      "\"Eu tinha agenda e relação com pacientes desorganizadas. Hoje a Medcall organizou tudo, beneficiando minha agenda, meus pacientes e minha qualidade de vida.\"",
    videoSrc: "assets/video/dr-ricardo-freitas.mp4",
    posterSrc: "assets/img/poster-ricardo-freitas.jpg",
  },
];

export const SAMPLE_REPORT_CASES: ReportCase[] = [
  {
    id: "Caso #01",
    stage: "Etapa 3/8 · Autorização",
    status: "autorizacao",
    statusLabel: "Em autorização",
    nextAction: "Cobrança de retorno agendada junto à operadora",
  },
  {
    id: "Caso #02",
    stage: "Etapa 2/8 · Documentos e exames",
    status: "pendencia",
    statusLabel: "Com pendência",
    nextAction: "Aguardando envio do risco cirúrgico pelo paciente",
  },
  {
    id: "Caso #03",
    stage: "Etapa 5/8 · Pré-operatório",
    status: "confirmada",
    statusLabel: "Confirmada",
    nextAction: "Guia liberada, orientações de jejum enviadas",
  },
  {
    id: "Caso #04",
    stage: "Etapa 4/8 · Agendamento",
    status: "confirmada",
    statusLabel: "Confirmada",
    nextAction: "Mapa cirúrgico reservado e paciente confirmado",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-nome",
    question: "A equipe fala com meu paciente em meu nome?",
    paragraphs: [
      "Sim, sempre em seu nome e no padrão que você definir.",
      "Antes de começar, você aprova os protocolos, o tom das mensagens e os momentos em que a equipe deve acionar você. Decisões clínicas continuam sendo suas.",
    ],
  },
  {
    id: "faq-secretaria",
    question:
      "Já tenho secretária e instrumentadora que cuidam dos meus pacientes. Como isso se encaixa?",
    paragraphs: ["Elas continuam sendo importantes. Mas vale perguntar:"],
    bullets: [
      "Ela acompanha métricas da jornada dos seus pacientes?",
      "Ela trabalha com um sistema que mostra em que etapa cada paciente está?",
      "Ela sabe conduzir o paciente até a decisão de operar?",
      "Você tem total controle sobre o que acontece com cada paciente?",
    ],
    closing:
      "Se alguma resposta for não, é aí que a Medcall entra: com método, sistema e visibilidade, trabalhando junto com a sua equipe.",
  },
  {
    id: "faq-hospitais",
    question: "Funciona com meus hospitais e convênios?",
    paragraphs: [
      "Sim, não temos restrição de hospital nem de operadora.",
      "Nossa atuação é na gestão da jornada: documentação, autorizações, agendamento e acompanhamento do paciente. O atendimento clínico e o procedimento seguem com você e a equipe do hospital.",
    ],
  },
  {
    id: "faq-sistema",
    question: "Preciso mudar de sistema?",
    paragraphs: [
      "Não. A equipe se adapta à forma como você trabalha hoje, e o acompanhamento chega a você por meio do grupo de comunicação e portal. Se houver algo a ajustar na implantação, definimos juntos na reunião de diagnóstico.",
    ],
  },
];
