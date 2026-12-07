export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://app.locallens.com.br"
).replace(/\/+$/, "");

export function getAppLink(path: string): string {
  return `${APP_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export type PlanCode = "free" | "starter" | "pro" | "scale" | "enterprise";

export interface PlanCardData {
  code: PlanCode;
  name: string;
  tagline: string;
  monthlyPriceBrl: number | null;
  annualMonthlyPriceBrl: number | null;
  popular?: boolean;
  badgeText?: string;
  highlights: string[];
}

export const PLAN_CATALOG: Record<PlanCode, PlanCardData> = {
  free: {
    code: "free",
    name: "Grátis",
    tagline: "Para explorar a base e validar suas primeiras abordagens",
    monthlyPriceBrl: 0,
    annualMonthlyPriceBrl: 0,
    highlights: [
      "30 revelações de contatos por mês",
      "Busca na Receita Federal e base Google disponível",
      "1 lista de prospecção (até 30 empresas)",
      "5 análises do Consultor IA por mês",
      "Funil padrão e metas de prospecção",
    ],
  },
  starter: {
    code: "starter",
    name: "Starter",
    tagline: "Para consultores, autônomos e prospecção individual",
    monthlyPriceBrl: 97,
    annualMonthlyPriceBrl: 79,
    highlights: [
      "Contatos 100% visíveis (sem máscara)",
      "300 empresas exportadas em CSV / mês*",
      "Busca completa Receita Federal + Google (GBP)",
      "Até 10 listas e 2 modelos de status customizados",
      "30 análises do Consultor IA por mês",
      "1 usuário (conta individual)",
    ],
  },
  pro: {
    code: "pro",
    name: "Pro",
    tagline: "O favorito de agências e times comerciais em crescimento",
    monthlyPriceBrl: 197,
    annualMonthlyPriceBrl: 159,
    popular: true,
    badgeText: "Mais popular",
    highlights: [
      "Contatos 100% visíveis para toda a equipe",
      "3.000 empresas exportadas em CSV / mês*",
      "Até 3 usuários incluídos (sem custo extra por convidado)",
      "Listas e modelos de status (funis) ilimitados",
      "150 análises do Consultor IA por mês",
      "Atividades por lista e ranking da equipe",
    ],
  },
  scale: {
    code: "scale",
    name: "Scale",
    tagline: "Para agências estruturadas e operações de SDR em alta escala",
    monthlyPriceBrl: 397,
    annualMonthlyPriceBrl: 329,
    badgeText: "Alta escala",
    highlights: [
      "Contatos 100% visíveis para toda a operação",
      "9.000 empresas exportadas em CSV / mês*",
      "Até 10 usuários incluídos no workspace",
      "Listas, funis e cobertura Google liberados",
      "500 análises do Consultor IA por mês",
      "Gestão completa de permissões e produtividade",
    ],
  },
  enterprise: {
    code: "enterprise",
    name: "Corporativo",
    tagline: "Sob medida para grandes forças de vendas e franquias",
    monthlyPriceBrl: null,
    annualMonthlyPriceBrl: null,
    badgeText: "Sob medida",
    highlights: [
      "Volume personalizado de exportações e IA",
      "Usuários ilimitados ou sob demanda",
      "Onboarding dedicado para o time comercial",
      "Contrato, NF-e corporativa e suporte prioritário",
    ],
  },
};

export type ComparisonValue = boolean | string;

export interface ComparisonSection {
  title: string;
  rows: {
    label: string;
    helper?: string;
    values: Record<PlanCode, ComparisonValue>;
  }[];
}

export const COMPARISON_SECTIONS: ComparisonSection[] = [
  {
    title: "Base de Empresas & Inteligência de Mercado",
    rows: [
      {
        label: "Busca completa na Receita Federal (+28,6M de CNPJs ativos)",
        values: { free: true, starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Mapa de Calor por UF, Top Cidades, Setores e CNAEs",
        values: { free: true, starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Consulta na base Google (GBP) já disponível",
        values: { free: true, starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Descoberta em tempo real de novas regiões no Google (GBP)",
        helper: "Mapeamento sob demanda de novos ramos e cidades",
        values: { free: false, starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Cruzamento automático Google × Receita Federal",
        values: { free: true, starter: true, pro: true, scale: true, enterprise: true },
      },
    ],
  },
  {
    title: "Contatos & Exportação de Leads",
    rows: [
      {
        label: "Telefones, WhatsApp e E-mails 100% visíveis (sem máscara)",
        helper: "No plano Grátis você revela até 30 empresas por mês",
        values: { free: "30 / mês", starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Abertura rápida de conversa no WhatsApp (1 clique)",
        values: { free: true, starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Exportação de empresas inéditas em CSV",
        helper: "Empresas já exportadas nunca são cobradas novamente",
        values: {
          free: false,
          starter: "300 / mês",
          pro: "3.000 / mês",
          scale: "9.000 / mês",
          enterprise: "Sob medida",
        },
      },
      {
        label: "Proteção contra cobrança duplicada ao reexportar listas",
        values: { free: false, starter: true, pro: true, scale: true, enterprise: true },
      },
    ],
  },
  {
    title: "Prospecção, Funis & Equipe",
    rows: [
      {
        label: "Listas de prospecção (CRM de abordagem)",
        values: {
          free: "1 lista",
          starter: "Até 10 listas",
          pro: "Ilimitadas",
          scale: "Ilimitadas",
          enterprise: "Ilimitadas",
        },
      },
      {
        label: "Empresas por lista de prospecção",
        values: {
          free: "Até 30",
          starter: "Ilimitadas",
          pro: "Ilimitadas",
          scale: "Ilimitadas",
          enterprise: "Ilimitadas",
        },
      },
      {
        label: "Modelos de status customizados (funis por lista)",
        values: {
          free: "Padrão",
          starter: "Até 2 modelos",
          pro: "Ilimitados",
          scale: "Ilimitados",
          enterprise: "Ilimitados",
        },
      },
      {
        label: "Dashboard com Funil, Metas e abas por lista",
        values: { free: true, starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Usuários incluídos no workspace",
        helper: "Convidados consomem da cota do proprietário sem taxa extra",
        values: {
          free: "1 usuário",
          starter: "1 usuário",
          pro: "Até 3 usuários",
          scale: "Até 10 usuários",
          enterprise: "Sob medida",
        },
      },
      {
        label: "Colaboração por lista (permissões Editar/Visualizar) & Ranking",
        values: { free: false, starter: false, pro: true, scale: true, enterprise: true },
      },
    ],
  },
  {
    title: "Consultor Estratégico IA & Suporte",
    rows: [
      {
        label: "Consultor IA (ICP, CNAEs oficiais e abordagem pronta)",
        values: {
          free: "5 / mês",
          starter: "30 / mês",
          pro: "150 / mês",
          scale: "500 / mês",
          enterprise: "Sob medida",
        },
      },
      {
        label: "Salvar respostas completas da IA sem gastar nova cota",
        values: { free: true, starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Briefing inteligente de empresa com cache de 90 dias",
        values: { free: true, starter: true, pro: true, scale: true, enterprise: true },
      },
      {
        label: "Atendimento e suporte",
        values: {
          free: "Base de ajuda",
          starter: "E-mail",
          pro: "Prioritário",
          scale: "Prioritário",
          enterprise: "Dedicado + NF-e",
        },
      },
    ],
  },
];
