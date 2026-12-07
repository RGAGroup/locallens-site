"use client";

import React from "react";
import {
  Briefcase,
  Building2,
  Megaphone,
  MessageCircle,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";

const WORKFLOW_STEPS = [
  {
    num: "01",
    icon: Sparkles,
    title: "Aponte a mira em 10 segundos",
    description:
      "Digite o que você vende no Consultor IA ou cruze +40 filtros da Receita Federal e Google Meu Negócio para isolar só quem tem dinheiro e perfil para comprar.",
    accent: "from-[#2563EB] to-[#0EA5E9]",
  },
  {
    num: "02",
    icon: Search,
    title: "Monte sua lista de ataque",
    description:
      "Jogue dezenas ou centenas de empresas qualificadas para sua lista com telefone, celular, sócios, faturamento estimado e presença digital na mesma tela.",
    accent: "from-[#0EA5E9] to-[#06B6D4]",
  },
  {
    num: "03",
    icon: MessageCircle,
    title: "Chame no WhatsApp e bata meta",
    description:
      "Dispare a abordagem em 1 clique, mova cada empresa no seu funil customizado e acompanhe metas de Hoje, Semana e Mês no Funil com toda a equipe.",
    accent: "from-[#F97316] to-[#FB923C]",
  },
];

const PERSONAS = [
  {
    icon: Megaphone,
    title: "Agências de Marketing & Tráfego",
    description:
      "Chegue na reunião provando que o dono do negócio está perdendo clientes no Google e sem site profissional — e feche contratos recorrentes toda semana.",
    highlight: "Filtro 'Sem website' + WhatsApp",
  },
  {
    icon: Briefcase,
    title: "Consultores & Representantes B2B",
    description:
      "Pare de depender de indicação para bater meta. Monte listas diárias por cidade e porte e saia toda manhã sabendo exatamente para quem ligar.",
    highlight: "Listas por cidade + Metas diárias",
  },
  {
    icon: Users,
    title: "Times de SDR & Outbound",
    description:
      "Arme até 10 vendedores na mesma conta sem pagar por assento extra, com funis por campanha, histórico de atividades e ranking real de produtividade.",
    highlight: "R$ 0 por convidado + Funil",
  },
  {
    icon: Building2,
    title: "Energia Solar, Software & Serviços B2B",
    description:
      "Use o Consultor IA para achar os CNAEs de maior faturamento na sua região, identifique os sócios no dossiê e fale direto com quem decide.",
    highlight: "Consultor IA + 28,6M empresas",
  },
];

export function WorkflowAndPersonas() {
  return (
    <section
      id="como-funciona"
      className="py-20 lg:py-28 bg-gradient-to-b from-[#F4F8FC] via-white to-[#F4F8FC]"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Como funciona em 3 passos */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sky-200 text-xs sm:text-sm font-bold text-[#2563EB]">
              <TrendingUp className="w-4 h-4 text-[#F97316]" />
              Fluxo simples e direto ao ponto
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-display font-extrabold tracking-tight text-slate-900">
              De zero leads a agenda cheia de reuniões em{" "}
              <span className="text-[#2563EB]">3 movimentos</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
            {/* Linha conectora desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-14 left-[18%] right-[18%] h-0.5 bg-gradient-to-r from-[#2563EB]/30 via-[#06B6D4]/50 to-[#F97316]/40"
            />

            {WORKFLOW_STEPS.map((st) => {
              const Icon = st.icon;
              return (
                <Tilt3DCard key={st.num} maxTilt={5} className="rounded-3xl">
                  <div className="relative h-full bg-white rounded-3xl border border-sky-200/80 p-7 sm:p-8 shadow-sm space-y-5">
                    <div className="flex items-center justify-between">
                      <span
                        className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${st.accent} text-white flex items-center justify-center shadow-lg shadow-blue-900/10`}
                      >
                        <Icon className="w-6 h-6" />
                      </span>
                      <span className="font-mono-tabular text-4xl font-extrabold text-sky-100 select-none">
                        {st.num}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-display font-bold text-slate-900">
                        {st.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                        {st.description}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>

        {/* Para quem é o LocalLens */}
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900">
              Feito para quem precisa gerar{" "}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
                novos clientes B2B toda semana
              </span>
            </h2>
            <p className="text-base text-slate-600">
              Seja você consultor solo, agência digital ou líder de equipe comercial.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PERSONAS.map((item) => {
              const Icon = item.icon;
              return (
                <Tilt3DCard key={item.title} maxTilt={6} className="rounded-3xl">
                  <div className="h-full bg-white rounded-3xl border border-sky-200/80 p-6 shadow-xs flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      <span className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-200/80 text-[#2563EB] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <h3 className="text-lg font-display font-bold text-slate-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-blue-50/70 text-[#2563EB] text-xs font-bold self-start">
                      {item.highlight}
                    </span>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
