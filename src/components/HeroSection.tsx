"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { OpticalGlobe3D } from "./OpticalGlobe3D";
import { Tilt3DCard } from "./Tilt3DCard";
import { getAppLink } from "@/lib/plansData";

/**
 * Fallback visual de alta fidelidade para o Dashboard Funil 3D enquanto o print real
 * `/screenshots/dashboard.png` não for adicionado à pasta `public/screenshots/`.
 */
function HeroDashboardPreviewFallback() {
  const stages = [
    { label: "Empresas na lista", count: "240", pct: "100%", width: "100%", color: "from-[#2563EB] to-[#3B82F6]" },
    { label: "Em contato", count: "168", pct: "70%", width: "80%", color: "from-[#0284C7] to-[#0EA5E9]" },
    { label: "Proposta enviada", count: "74", pct: "31%", width: "58%", color: "from-[#06B6D4] to-[#22D3EE]" },
    { label: "Qualificados", count: "42", pct: "18%", width: "40%", color: "from-[#10B981] to-[#34D399]" },
  ];

  return (
    <div className="bg-[#F4F8FC] p-4 sm:p-5 space-y-3.5 text-left select-none">
      {/* Barra de Meta */}
      <div className="bg-white rounded-2xl border border-sky-100 px-4 py-3 flex items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-[3.5px] border-[#F97316] bg-orange-50 flex items-center justify-center font-mono-tabular text-xs font-extrabold text-[#EA580C]">
            80%
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Meta de hoje · Prospecção ativa
            </p>
            <p className="text-sm font-display font-bold text-slate-900">
              24 de 30 empresas abordadas
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#EA580C] text-xs font-bold">
          <Flame className="w-3.5 h-3.5" />
          Faltam 6
        </span>
      </div>

      {/* 3 Mini KPIs */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-white rounded-xl border border-sky-100 p-3">
          <p className="text-[11px] font-semibold text-slate-400">Em prospecção</p>
          <p className="font-mono-tabular text-lg font-extrabold text-slate-900 mt-0.5">1.284</p>
          <span className="text-[11px] font-bold text-[#2563EB]">4 listas ativas</span>
        </div>
        <div className="bg-white rounded-xl border border-sky-100 p-3">
          <p className="text-[11px] font-semibold text-slate-400">Taxa de ataque</p>
          <p className="font-mono-tabular text-lg font-extrabold text-slate-900 mt-0.5">70%</p>
          <span className="text-[11px] font-bold text-[#0891B2]">+18% esta sem.</span>
        </div>
        <div className="bg-white rounded-xl border border-sky-100 p-3">
          <p className="text-[11px] font-semibold text-slate-400">Qualificadas</p>
          <p className="font-mono-tabular text-lg font-extrabold text-emerald-600 mt-0.5">194</p>
          <span className="text-[11px] font-bold text-emerald-600">Prontas p/ fechar</span>
        </div>
      </div>

      {/* Funil 3D */}
      <div className="bg-white rounded-2xl border border-sky-100 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-[#2563EB] text-white text-[11px] font-bold">
              Todas as listas
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-sky-50 text-slate-600 text-[11px] font-semibold">
              Clínicas SP
            </span>
            <span className="hidden sm:inline px-2.5 py-1 rounded-lg bg-sky-50 text-slate-600 text-[11px] font-semibold">
              Indústrias MG
            </span>
          </div>
          <span className="text-[11px] font-bold text-[#0EA5E9]">Funil ao vivo</span>
        </div>

        <div className="space-y-2 flex flex-col items-center pt-1">
          {stages.map((st) => (
            <div
              key={st.label}
              style={{ width: st.width }}
              className={`h-9 rounded-xl bg-gradient-to-r ${st.color} text-white px-3.5 flex items-center justify-between shadow-sm`}
            >
              <span className="text-xs font-bold truncate">{st.label}</span>
              <span className="font-mono-tabular text-xs font-extrabold whitespace-nowrap">
                {st.count} · {st.pct}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [heroImgReady, setHeroImgReady] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="topo"
      className="relative min-h-[92vh] pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-br from-[#061428] via-[#0B2347] to-[#0F3260] text-white"
    >
      {/* Grade óptica sutil + halos atmosféricos */}
      <div className="absolute inset-0 bg-optical-grid-dark opacity-70 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[620px] h-[620px] rounded-full bg-[#2563EB]/25 blur-[130px] animate-pulse-halo"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 w-[520px] h-[520px] rounded-full bg-[#06B6D4]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 w-[280px] h-[280px] rounded-full bg-[#F97316]/15 blur-[110px]"
      />

      {/* Cena WebGL 3D em tempo real (Three.js) */}
      <OpticalGlobe3D className="absolute inset-0 w-full h-full z-0 opacity-95" />

      {/* Conteúdo principal */}
      <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Coluna Editorial Esquerda */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-sky-300/25 backdrop-blur-md text-xs sm:text-sm font-semibold text-sky-100">
              <span className="w-2 h-2 rounded-full bg-[#F97316] animate-ping" />
              <span>+28,6 milhões de empresas ativas · Receita Federal + Google + IA</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[58px] leading-[1.05] font-display font-extrabold tracking-tight text-white">
              Pare de pagar caro por leads frios. Tenha o{" "}
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#FDBA74] bg-clip-text text-transparent">
                Brasil inteiro pronto para ligar
              </span>{" "}
              em 60 segundos.
            </h1>

            <p className="text-base sm:text-lg text-sky-100/90 leading-relaxed max-w-xl">
              Enquanto seu concorrente queima verba em anúncio ou perde a manhã em planilhas, você
              filtra <strong className="text-white">28,6 milhões de CNPJs ativos</strong>, puxa
              negócios reais do Google (até os que não têm site), monta o pitch na IA e chama o
              decisor no WhatsApp em 1 clique.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href={getAppLink("/cadastro")}
                className="h-14 px-7 rounded-2xl bg-cta-gradient text-white text-base font-bold inline-flex items-center gap-2.5 shadow-xl shadow-orange-500/35 hover:scale-[1.02] transition-all"
              >
                Quero prospectar grátis agora
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#produto"
                className="h-14 px-6 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/20 backdrop-blur-md text-white text-base font-semibold inline-flex items-center gap-2.5 transition-all"
              >
                <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                  <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                </span>
                Ver a máquina funcionando
              </a>
            </div>

            {/* Sinais de confiança imediatos */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-sky-100/90 font-medium">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                30 contatos grátis sem cartão
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" />
                Zero cobrança dupla em CSV
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FDBA74] shrink-0" />
                R$ 0 por vendedor convidado
              </span>
            </div>
          </div>

          {/* Coluna Direita — Palco 3D Flutuante com Print Real da Plataforma */}
          <div className="lg:col-span-6 perspective-stage relative pt-4 lg:pt-0">
            <Tilt3DCard
              maxTilt={7}
              glareColor="rgba(56, 189, 248, 0.25)"
              className="rounded-3xl"
            >
              {/* Moldura de navegador 3D com glassmorphism */}
              <div className="rounded-3xl bg-white/12 p-2.5 border border-white/25 shadow-[0_32px_90px_rgba(2,12,27,0.65)] backdrop-blur-xl">
                <div className="rounded-2xl overflow-hidden bg-white border border-sky-100 shadow-inner">
                  {/* Barra superior estilo janela SaaS */}
                  <div className="h-10 px-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-500">
                      app.locallens.com.br/dashboard
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 inline-flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Ao vivo
                    </span>
                  </div>

                  {/* Imagem real se existir em /screenshots/dashboard.png, senão fallback rico */}
                  <div className="relative bg-[#F4F8FC]">
                    {!heroImgFailed && (
                      <img
                        src="/screenshots/dashboard.png"
                        alt="Dashboard LocalLens com Funil e Metas de Prospecção"
                        onLoad={() => setHeroImgReady(true)}
                        onError={() => setHeroImgFailed(true)}
                        className={`w-full h-auto block object-cover ${
                          heroImgReady ? "opacity-100" : "hidden"
                        }`}
                      />
                    )}
                    {(!heroImgReady || heroImgFailed) && <HeroDashboardPreviewFallback />}
                  </div>
                </div>
              </div>

              {/* Cards 3D flutuantes com profundidade real (translateZ) */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -left-6 -top-5 px-4 py-2.5 rounded-2xl bg-white text-slate-900 shadow-2xl shadow-blue-950/30 border border-sky-100 animate-float-slow">
                <span className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-mono-tabular text-sm font-extrabold text-slate-900 leading-tight">
                    28,6M+ CNPJs
                  </p>
                  <p className="text-[11px] font-semibold text-slate-500">
                    Mapa de calor em &lt;20ms
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2.5 absolute -right-5 -bottom-5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#0F2942] to-[#1E40AF] text-white shadow-2xl shadow-blue-950/45 border border-sky-300/30 animate-float-reverse">
                <span className="w-9 h-9 rounded-xl bg-[#F97316] text-white flex items-center justify-center shrink-0 shadow-md shadow-orange-500/30">
                  <Target className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-sm font-display font-bold leading-tight">
                    Consultor IA ativo
                  </p>
                  <p className="text-[11px] text-sky-200 font-medium inline-flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    ICP + CNAEs + Pitch WhatsApp
                  </p>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>

        {/* Faixa de Números de Impacto na base do Hero */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              value: "28,6M+",
              label: "Empresas ativas prontas para filtrar por cidade, porte, CNAE e faturamento",
              accent: "text-[#38BDF8]",
            },
            {
              value: "60 seg",
              label: "Do zero até uma lista segmentada com telefone, sócios e abordagem da IA",
              accent: "text-[#22D3EE]",
            },
            {
              value: "R$ 0",
              label: "Taxa extra por vendedor convidado ou por reexportar empresas já baixadas",
              accent: "text-[#FDBA74]",
            },
            {
              value: "1 clique",
              label: "Para sair da lista direto para uma conversa real no WhatsApp do decisor",
              accent: "text-emerald-400",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl glass-dark border border-white/12 p-5 hover:border-sky-300/35 transition-colors"
            >
              <p className={`font-mono-tabular text-3xl sm:text-4xl font-extrabold ${stat.accent}`}>
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-sky-100/80 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Transição suave para o canvas claro */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#F4F8FC] to-transparent" />
    </section>
  );
}
