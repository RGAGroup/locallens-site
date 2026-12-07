"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  Globe,
  ListChecks,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  Target,
} from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";
import { getAppLink } from "@/lib/plansData";

type ShowcaseKey = "ia" | "mapa" | "google" | "funil" | "prospeccao";

interface ShowcaseTab {
  key: ShowcaseKey;
  tabLabel: string;
  urlPath: string;
  screenshotSrc: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  badgeText: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    key: "ia",
    tabLabel: "Consultor IA",
    urlPath: "app.locallens.com.br/ia",
    screenshotSrc: "/screenshots/consultor-ia.png",
    eyebrow: "Chega de atirar no escuro",
    title: "Escreva o que você vende. Em segundos a IA entrega quem compra e exatamente o que falar.",
    description:
      "Não perca dias tentando adivinhar CNAEs ou montando script do zero. O Consultor IA lê a sua oferta, cruza com a base real de empresas ativas, entrega o público mais lucrativo e já escreve a mensagem pronta para mandar no WhatsApp.",
    bullets: [
      "Mapeia os CNAEs exatos que realmente compram o seu serviço",
      "Mostra quantas empresas ativas existem naquele perfil antes de prospectar",
      "Salve qualquer resposta da IA e reabra quando quiser sem gastar nova cota",
    ],
    badgeText: "Sua estratégia pronta em 10 segundos",
    icon: Sparkles,
  },
  {
    key: "mapa",
    tabLabel: "Mapa de Mercado",
    urlPath: "app.locallens.com.br/busca",
    screenshotSrc: "/screenshots/busca-mapa.png",
    eyebrow: "Poder de fogo nacional",
    title: "Enxergue onde está o dinheiro do seu nicho antes de dar o primeiro telefonema.",
    description:
      "Esqueça buscas lentas e rasas. Combine mais de 40 filtros da Receita Federal — estado, cidade, bairro, porte, faturamento estimado, capital social e celular — e localize em menos de 1 segundo os bolsões mais ricos do Brasil.",
    bullets: [
      "Clique direto nos estados, cidades ou setores para afunilar na hora",
      "Filtre só empresas com celular para atacar direto no WhatsApp",
      "Veja o quadro societário (QSA) para falar com quem realmente assina o cheque",
    ],
    badgeText: "28,6 milhões de CNPJs em < 20ms",
    icon: MapPin,
  },
  {
    key: "google",
    tabLabel: "Google & Mapas",
    urlPath: "app.locallens.com.br/busca?tab=google",
    screenshotSrc: "/screenshots/google-gbp.png",
    eyebrow: "A mina de ouro de negócios locais",
    title: "Puxe centenas de negócios faturando na sua cidade — e filtre em 1 clique quem não tem site.",
    description:
      "Clínicas, restaurantes, academias, imobiliárias e comércios com telefone atualizado, avaliações e redes sociais. Ative o filtro 'Sem website' e tenha nas mãos uma lista quente de empresas precisando urgente da sua solução.",
    bullets: [
      "Oportunidade imediata: destaque negócios ativos sem site ou mal posicionados",
      "Cruzamento automático com o CNPJ da Receita Federal para dossiê completo",
      "Oculta em 1 clique quem já está nas suas listas para nunca perder tempo",
    ],
    badgeText: "Leads quentes prontos para abordagem",
    icon: Globe,
  },
  {
    key: "funil",
    tabLabel: "Funil & Metas",
    urlPath: "app.locallens.com.br/dashboard",
    screenshotSrc: "/screenshots/dashboard.png",
    eyebrow: "Gestão que cobra resultado",
    title: "Saiba exatamente quantas empresas seu time abordou hoje — e onde cada venda está travando.",
    description:
      "Chega de cobrar vendedor no achismo. Acompanhe metas de Hoje, Semana e Mês ao vivo, troque de aba no Funil para ver a conversão real de cada lista e retome os leads pendentes com 1 clique.",
    bullets: [
      "Cada lista mostra seu próprio Funil com etapas personalizadas",
      "Descartes separados do funil principal para números 100% honestos",
      "Ranking da equipe em tempo real mostrando quem mais aborda e qualifica",
    ],
    badgeText: "Previsibilidade comercial todo dia",
    icon: BarChart3,
  },
  {
    key: "prospeccao",
    tabLabel: "CRM & WhatsApp",
    urlPath: "app.locallens.com.br/prospeccao",
    screenshotSrc: "/screenshots/prospeccao.png",
    eyebrow: "Da lista ao fechamento sem planilha",
    title: "Transforme listas frias em conversas reais no WhatsApp sem nunca mais abrir Excel.",
    description:
      "Organize leads por campanha, crie etapas sob medida, chame no WhatsApp em 1 clique, anote o retorno da ligação e compartilhe a lista com toda a equipe. Precisa baixar CSV? Nunca cobramos duas vezes pela mesma empresa.",
    bullets: [
      "Botão direto de WhatsApp em cada linha para multiplicar seu volume diário",
      "Compartilhe listas com permissões claras (Admin, Editar, Visualizar)",
      "Reexporte listas atualizadas pagando só pelas empresas inéditas",
    ],
    badgeText: "Prospecção rápida, limpa e rastreável",
    icon: ListChecks,
  },
];

function FallbackMockup({ tabKey }: { tabKey: ShowcaseKey }) {
  if (tabKey === "ia") {
    return (
      <div className="bg-gradient-to-b from-white to-[#F4F8FC] p-5 sm:p-6 space-y-4 text-left select-none">
        <div className="rounded-2xl border-2 border-[#2563EB]/30 bg-white p-3.5 flex items-center justify-between gap-3 shadow-sm">
          <span className="text-sm text-slate-700 font-medium truncate">
            Vendo energia solar para supermercados, padarias e hotéis em MG e SP
          </span>
          <span className="px-3.5 py-2 rounded-xl bg-cta-gradient text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
            Gerar ICP
          </span>
        </div>

        <div className="rounded-2xl bg-white border border-sky-200/90 shadow-sm overflow-hidden">
          <div className="px-5 py-4 bg-gradient-to-r from-sky-50 via-white to-orange-50/50 border-b border-sky-100 flex items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                Diretrizes Recomendadas pela IA
              </span>
              <h4 className="text-base font-display font-bold text-slate-900 mt-0.5">
                Energia Solar B2B — Alto Consumo Diurno (MG & SP)
              </h4>
            </div>
            <div className="bg-white rounded-xl border border-sky-200 px-3.5 py-2 text-right shrink-0">
              <p className="text-[10px] font-bold uppercase text-slate-400">Potencial</p>
              <p className="font-mono-tabular text-xl font-extrabold text-[#2563EB]">48.920</p>
            </div>
          </div>

          <div className="p-5 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { code: "4711-3/02", label: "Supermercados e hipermercados" },
                { code: "4721-1/02", label: "Padarias e confeitarias com predominância de revenda" },
                { code: "5510-8/01", label: "Hotéis e pousadas comerciais" },
                { code: "5611-2/01", label: "Restaurantes e estabelecimentos similares" },
              ].map((c) => (
                <div
                  key={c.code}
                  className="px-3 py-2 rounded-xl border border-[#2563EB]/30 bg-blue-50/50 flex items-center gap-2 text-xs"
                >
                  <span className="w-4 h-4 rounded bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span className="font-mono-tabular font-bold text-[#2563EB] shrink-0">
                    {c.code}
                  </span>
                  <span className="text-slate-700 font-medium truncate">{c.label}</span>
                </div>
              ))}
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-700 italic leading-relaxed">
                “Olá! Identificamos que operações de supermercado e refrigeração em MG reduzem até
                78% da conta de energia com usina própria. Posso te enviar um estudo rápido para o
                seu perfil?”
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tabKey === "mapa") {
    return (
      <div className="bg-[#F4F8FC] p-5 sm:p-6 space-y-4 text-left select-none">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl border border-sky-100 p-3.5 flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[11px] text-slate-500 font-medium">Empresas ativas</p>
              <p className="font-mono-tabular text-lg font-extrabold text-slate-900">28.650.412</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-sky-100 p-3.5">
            <p className="text-[11px] text-slate-500 font-medium">Faturamento est.</p>
            <p className="font-mono-tabular text-lg font-extrabold text-[#0891B2]">R$ 14,2 Tri</p>
          </div>
          <div className="bg-white rounded-2xl border border-sky-100 p-3.5">
            <p className="text-[11px] text-slate-500 font-medium">Com telefone</p>
            <p className="font-mono-tabular text-lg font-extrabold text-[#F97316]">21,8M (76%)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          <div className="sm:col-span-7 bg-white rounded-2xl border border-sky-100 p-4 space-y-2.5">
            <p className="text-xs font-bold text-slate-800">Distribuição por Estado (Top UFs)</p>
            {[
              { uf: "SP · São Paulo", count: "7.412.880", pct: "100%" },
              { uf: "MG · Minas Gerais", count: "3.184.120", pct: "56%" },
              { uf: "RJ · Rio de Janeiro", count: "2.642.510", pct: "48%" },
              { uf: "PR · Paraná", count: "2.190.440", pct: "41%" },
              { uf: "RS · Rio Grande do Sul", count: "1.988.300", pct: "36%" },
            ].map((st) => (
              <div key={st.uf} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-700">{st.uf}</span>
                  <span className="font-mono-tabular font-bold text-[#2563EB]">{st.count}</span>
                </div>
                <div className="h-2 rounded-full bg-sky-100 overflow-hidden">
                  <div
                    style={{ width: st.pct }}
                    className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="sm:col-span-5 bg-white rounded-2xl border border-sky-100 p-4 space-y-2.5">
            <p className="text-xs font-bold text-slate-800">Top Setores Comerciais</p>
            {[
              { name: "Varejo Geral & Lojas", val: "4,8M" },
              { name: "Saúde, Clínicas & Odonto", val: "1,4M" },
              { name: "Restaurantes & Alimentação", val: "1,9M" },
              { name: "Construção & Engenharia", val: "1,7M" },
              { name: "Tecnologia & Software", val: "940K" },
            ].map((sec) => (
              <div
                key={sec.name}
                className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-100 last:border-0 text-xs"
              >
                <span className="text-slate-700 font-medium truncate">{sec.name}</span>
                <span className="font-mono-tabular font-bold text-slate-900 shrink-0">
                  {sec.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (tabKey === "google") {
    return (
      <div className="bg-[#F4F8FC] p-5 sm:p-6 space-y-3.5 text-left select-none">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl border border-sky-100 p-3.5">
            <p className="text-[11px] text-slate-500">Estabelecimentos</p>
            <p className="font-mono-tabular text-xl font-extrabold text-slate-900">1.482</p>
          </div>
          <div className="bg-white rounded-2xl border border-sky-100 p-3.5">
            <p className="text-[11px] text-slate-500">Com telefone ativo</p>
            <p className="font-mono-tabular text-xl font-extrabold text-[#0891B2]">94%</p>
          </div>
          <div className="bg-orange-50/80 rounded-2xl border border-orange-200 p-3.5">
            <p className="text-[11px] text-[#EA580C] font-bold">Sem website (Oport.)</p>
            <p className="font-mono-tabular text-xl font-extrabold text-[#EA580C]">518</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-sky-100 divide-y divide-slate-100 overflow-hidden">
          {[
            {
              name: "OdontoPrime Implantes & Estética",
              city: "Goiânia / GO · Setor Bueno",
              rating: "4.9",
              reviews: 214,
              phone: "(62) 99841-2210",
              noSite: true,
            },
            {
              name: "Clínica Sorriso Integrado",
              city: "Campinas / SP · Cambuí",
              rating: "4.8",
              reviews: 168,
              phone: "(19) 99214-8803",
              noSite: true,
            },
            {
              name: "Instituto Facial Lumina",
              city: "Belo Horizonte / MG · Savassi",
              rating: "5.0",
              reviews: 97,
              phone: "(31) 98712-4091",
              noSite: false,
            },
          ].map((biz) => (
            <div
              key={biz.name}
              className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-sky-50/40"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-slate-900 truncate">{biz.name}</p>
                  {biz.noSite && (
                    <span className="px-2 py-0.5 rounded-md bg-orange-50 border border-orange-200 text-[#EA580C] text-[10px] font-bold shrink-0">
                      Sem site
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                  <span>{biz.city}</span>
                  <span className="inline-flex items-center gap-0.5 text-amber-600 font-bold">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {biz.rating} ({biz.reviews})
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono-tabular font-semibold text-slate-700">
                  <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
                  {biz.phone}
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold inline-flex items-center gap-1">
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tabKey === "funil") {
    return (
      <div className="bg-[#F4F8FC] p-5 sm:p-6 space-y-4 text-left select-none">
        <div className="bg-white rounded-2xl border border-sky-100 p-4 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
              Meta semanal · Prospecção ativa
            </span>
            <p className="text-base font-display font-bold text-slate-900">
              112 / 120 empresas abordadas esta semana
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono-tabular text-sm font-extrabold">
            93%
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-sky-100 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="px-3 py-1 rounded-lg bg-[#2563EB] text-white text-xs font-bold">
                Todas
              </span>
              <span className="px-3 py-1 rounded-lg bg-sky-50 text-slate-600 text-xs font-semibold">
                Clínicas SP
              </span>
              <span className="px-3 py-1 rounded-lg bg-sky-50 text-slate-600 text-xs font-semibold">
                Solar MG
              </span>
            </div>
            <span className="text-xs font-bold text-emerald-600">Conversão: 19%</span>
          </div>

          <div className="space-y-2 flex flex-col items-center pt-1">
            {[
              { l: "Pendente", n: "320", w: "100%", c: "from-[#2563EB] to-[#3B82F6]" },
              { l: "Em contato", n: "218", w: "78%", c: "from-[#0284C7] to-[#0EA5E9]" },
              { l: "Reunião agendada", n: "94", w: "56%", c: "from-[#06B6D4] to-[#22D3EE]" },
              { l: "Qualificado / Fechado", n: "61", w: "38%", c: "from-[#10B981] to-[#34D399]" },
            ].map((s) => (
              <div
                key={s.l}
                style={{ width: s.w }}
                className={`h-10 rounded-xl bg-gradient-to-r ${s.c} text-white px-4 flex items-center justify-between shadow-sm`}
              >
                <span className="text-xs font-bold truncate">{s.l}</span>
                <span className="font-mono-tabular text-xs font-extrabold">{s.n}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F8FC] p-5 sm:p-6 space-y-3.5 text-left select-none">
      <div className="bg-white rounded-2xl border border-sky-100 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-brand-gradient text-white flex items-center justify-center">
            <Target className="w-4 h-4" />
          </span>
          <div>
            <p className="text-sm font-display font-bold text-slate-900">
              Clínicas Odontológicas · SP (84 leads)
            </p>
            <p className="text-[11px] text-slate-500">
              Funil: Outbound WhatsApp · 3 vendedores ativos
            </p>
          </div>
        </div>
        <span className="px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-[#2563EB] text-xs font-bold">
          Exportar CSV
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-sky-100 divide-y divide-slate-100 overflow-hidden">
        {[
          {
            company: "Clínica OdontoVida Ltda",
            status: "Qualificado",
            statusCls: "bg-emerald-50 text-emerald-700 border-emerald-200",
            tag: "ICP Ideal",
            owner: "AC",
          },
          {
            company: "Instituto Sorriso Prime",
            status: "Em contato",
            statusCls: "bg-blue-50 text-[#2563EB] border-blue-200",
            tag: "Ligar hoje",
            owner: "MR",
          },
          {
            company: "Centro Estético Bela Face",
            status: "Proposta enviada",
            statusCls: "bg-orange-50 text-[#EA580C] border-orange-200",
            tag: "Prioritário",
            owner: "AC",
          },
          {
            company: "DentalCare Paulista EPP",
            status: "Pendente",
            statusCls: "bg-slate-100 text-slate-600 border-slate-200",
            tag: "Sem site",
            owner: "LS",
          },
        ].map((lead) => (
          <div
            key={lead.company}
            className="px-4 py-3 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-7 h-7 rounded-full bg-brand-gradient text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                {lead.owner}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900 truncate">{lead.company}</p>
                <span className="inline-block mt-0.5 px-2 py-0.5 rounded bg-sky-50 text-[#0284C7] text-[10px] font-semibold">
                  {lead.tag}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`px-2.5 py-1 rounded-full border text-[11px] font-bold ${lead.statusCls}`}
              >
                {lead.status}
              </span>
              <span className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                <MessageCircle className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductShowcase3D() {
  const [activeKey, setActiveKey] = useState<ShowcaseKey>("ia");
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});

  const active =
    SHOWCASE_TABS.find((t) => t.key === activeKey) ?? SHOWCASE_TABS[0];

  const hasLoadedReal = Boolean(loadedMap[active.key]);
  const hasFailedReal = Boolean(failedMap[active.key]);

  return (
    <section id="produto" className="relative py-20 lg:py-28 bg-[#F4F8FC] bg-optical-grid">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Cabeçalho da seção */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sky-200 shadow-2xs text-xs sm:text-sm font-bold text-[#2563EB]">
            <Sparkles className="w-4 h-4 text-[#F97316]" />
            Veja a máquina por dentro
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] font-display font-extrabold tracking-tight text-slate-900">
            Tudo o que você precisa para{" "}
            <span className="bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#06B6D4] bg-clip-text text-transparent">
              lotar sua agenda de reuniões B2B
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Clique nos 5 módulos abaixo e veja como sair de zero leads para conversas comerciais em
            minutos.
          </p>
        </div>

        {/* Barra de seleção de módulos */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {SHOWCASE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.key === activeKey;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveKey(tab.key)}
                className={`h-12 px-5 rounded-2xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? "bg-brand-gradient text-white shadow-lg shadow-blue-600/25 scale-[1.02]"
                    : "bg-white border border-sky-200/90 text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] shadow-2xs"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Palco 3D assimétrico: Narrativa à esquerda (5 cols) + Janela 3D à direita (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                {active.eyebrow}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 leading-tight">
                {active.title}
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                {active.description}
              </p>
            </div>

            <ul className="space-y-3">
              {active.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 font-medium"
                >
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={getAppLink("/cadastro")}
                className="h-12 px-6 rounded-2xl bg-cta-gradient text-white text-sm sm:text-base font-bold inline-flex items-center gap-2 shadow-lg shadow-orange-500/20 hover:scale-[1.02] transition-all"
              >
                Testar grátis agora
                <ArrowRight className="w-4 h-4" />
              </a>
              <span className="text-xs sm:text-sm font-semibold text-slate-500">
                {active.badgeText}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 perspective-stage">
            <Tilt3DCard
              maxTilt={6}
              glareColor="rgba(37, 99, 235, 0.14)"
              className="rounded-3xl"
            >
              <div className="rounded-3xl bg-gradient-to-br from-white via-sky-50/70 to-blue-100/50 p-3 border border-sky-200/90 shadow-[0_28px_80px_rgba(37,99,235,0.14)]">
                <div className="rounded-2xl overflow-hidden bg-white border border-sky-100">
                  {/* Topbar da janela */}
                  <div className="h-11 px-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-rose-400" />
                      <span className="w-3 h-3 rounded-full bg-amber-400" />
                      <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                    <div className="px-4 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-500 truncate">
                      {active.urlPath}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-bold">
                      LocalLens
                    </span>
                  </div>

                  {/* Imagem real se existir em public/screenshots/*.png, senão fallback interativo */}
                  <div key={active.key} className="relative">
                    {!hasFailedReal && (
                      <img
                        src={active.screenshotSrc}
                        alt={`Tela real do módulo ${active.tabLabel} no LocalLens`}
                        onLoad={() =>
                          setLoadedMap((m) => ({ ...m, [active.key]: true }))
                        }
                        onError={() =>
                          setFailedMap((m) => ({ ...m, [active.key]: true }))
                        }
                        className={`w-full h-auto block object-cover ${
                          hasLoadedReal ? "opacity-100" : "hidden"
                        }`}
                      />
                    )}
                    {(!hasLoadedReal || hasFailedReal) && (
                      <FallbackMockup tabKey={active.key} />
                    )}
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </div>
    </section>
  );
}
