export interface ComparisonRow {
  amateur: string;
  medcall: string;
}

export interface ProjectPillar {
  id: string;
  num: string;
  title: string;
  description: string;
  highlight?: boolean;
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
  { href: "#comparativo", label: "Comparativo" },
  { href: "#projeto", label: "O projeto" },
  { href: "#como-comeca", label: "Como começa" },
  { href: "#provas", label: "Provas" },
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
    "Até R$ 50 mil",
    "R$ 50 a 100 mil",
    "R$ 100 a 200 mil",
    "R$ 200 a 500 mil",
    "Acima de R$ 500 mil",
  ],
  startTimeline: [
    "Imediatamente",
    "Em até 30 dias",
    "Em 1 a 3 meses",
    "Ainda estou avaliando",
  ],
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    amateur: "Pacientes geridos por secretárias e instrumentadoras, sem estrutura",
    medcall: "Profissional especializado atendendo seus pacientes dentro do fluxo",
  },
  {
    amateur: "Sem fluxo definido, cada paciente de um jeito",
    medcall: "Fluxo padronizado, da indicação ao pós-operatório",
  },
  {
    amateur: "Sem processo e sem métrica",
    medcall: "Processo e indicadores em cada etapa",
  },
  {
    amateur: "Funil sem estrutura, paciente que some antes da cirurgia",
    medcall: "Funil organizado, do primeiro contato ao pós-cirúrgico",
  },
  {
    amateur: "Paciente chamando no WhatsApp pessoal do médico",
    medcall: "Número de atendimento próprio para os pacientes cirúrgicos",
  },
  {
    amateur: "Cirurgias que se perdem sem você saber",
    medcall: "Portal de acompanhamento 24 horas",
  },
  {
    amateur: "Dinheiro parado entre a indicação e a cirurgia",
    medcall: "Mais previsibilidade de cirurgias",
  },
];

export const PROJECT_PILLARS: ProjectPillar[] = [
  {
    id: "funil-organizado",
    num: "01",
    title: "Funil organizado.",
    description:
      "Estruturação de todo o funil da sua cirurgia, do primeiro contato ao pós-cirúrgico, com gestão personalizada para o seu perfil.",
  },
  {
    id: "jornada-organizada",
    num: "02",
    title: "Jornada organizada.",
    description:
      "Protocolos, documentação, autorização, agendamento e pós-operatório, com os fluxos dos hospitais onde você atende pacientes particulares.",
    highlight: true,
  },
  {
    id: "estrutura-organizada",
    num: "03",
    title: "Estrutura organizada.",
    description:
      "Processos, indicadores e rotina de acompanhamento, com número de atendimento próprio.",
  },
  {
    id: "profissional-especializado",
    num: "04",
    title: "Profissional especializado.",
    description:
      "Equipe estruturada para atender seus pacientes cirúrgicos de segunda a sexta.",
  },
  {
    id: "portal-24h",
    num: "05",
    title: "Portal 24 horas.",
    description: "Você acompanha cada paciente a qualquer momento.",
  },
];

export const ONBOARDING_STEPS = [
  {
    num: "1",
    title: "Reunião de diagnóstico.",
    description:
      "Conversamos sobre sua rotina cirúrgica, seus hospitais e onde hoje os pacientes se perdem.",
  },
  {
    num: "2",
    title: "Desenho do fluxo.",
    description:
      "Mapeamos a jornada com você, definimos protocolos e o tom de comunicação.",
  },
  {
    num: "3",
    title: "Implantação.",
    description:
      "Configuramos o fluxo, o portal e o número de atendimento conforme o cronograma definido no diagnóstico.",
  },
  {
    num: "4",
    title: "Operação acompanhada.",
    description:
      "A equipe assume a jornada e você acompanha pelo portal e por relatório periódico.",
  },
];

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
    id: "Paciente #01",
    stage: "Etapa 3 · Autorização",
    status: "autorizacao",
    statusLabel: "Em autorização",
    nextAction: "Cobrança de retorno agendada junto à operadora",
  },
  {
    id: "Paciente #02",
    stage: "Etapa 2 · Documentos e exames",
    status: "pendencia",
    statusLabel: "Com pendência",
    nextAction: "Aguardando envio do risco cirúrgico pelo paciente",
  },
  {
    id: "Paciente #03",
    stage: "Etapa 5 · Pré-operatório",
    status: "confirmada",
    statusLabel: "Confirmada",
    nextAction: "Guia liberada, orientações pré-operatórias enviadas",
  },
  {
    id: "Paciente #04",
    stage: "Etapa 4 · Agendamento",
    status: "confirmada",
    statusLabel: "Confirmada",
    nextAction: "Horário reservado no hospital e paciente confirmado",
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
