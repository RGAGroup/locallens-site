"use client";

import React from "react";
import {
  BarChart3,
  Globe,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";

export function FeaturesBento3D() {
  return (
    <section id="recursos" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="max-w-3xl space-y-3.5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs sm:text-sm font-bold text-[#2563EB]">
            <Layers className="w-4 h-4 text-[#F97316]" />
            Arsenal completo de vendas B2B
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] font-display font-extrabold tracking-tight text-slate-900">
            Feito para quem vive de{" "}
            <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">
              fechar contrato — não de preencher planilha.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Seis diferenciais práticos que cortam horas de trabalho braçal e colocam seu comercial na
            frente do decisor certo todos os dias.
          </p>
        </div>

        {/* Bento Grid 3D Assimétrico (12 colunas) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1 — Destaque Largo (7 cols) */}
          <Tilt3DCard maxTilt={5} className="md:col-span-7 rounded-3xl">
            <div className="h-full rounded-3xl bg-gradient-to-br from-[#0B2347] via-[#133A63] to-[#1E40AF] text-white p-7 sm:p-9 shadow-xl shadow-blue-950/15 border border-blue-400/20 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-[#FDBA74]">
                  <Sparkles className="w-6 h-6" />
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold leading-tight">
                  Pare de perder tempo escolhendo filtro: a IA monta seu público e seu pitch em segundos
                </h3>
                <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed max-w-xl">
                  Escreva o que você vende e deixe o Consultor IA apontar os CNAEs mais rentáveis, o
                  porte com maior poder de compra e o texto pronto para abordar no WhatsApp. Salve a
                  resposta completa e reabra quando quiser sem gastar nova cota.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Geração de ICP", "CNAEs oficiais", "Pitch WhatsApp", "Histórico salvo"].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="px-3 py-1.5 rounded-xl bg-white/12 border border-white/15 text-xs font-semibold text-sky-100"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </div>
          </Tilt3DCard>

          {/* Card 2 — Destaque Complementar (5 cols) */}
          <Tilt3DCard maxTilt={6} className="md:col-span-5 rounded-3xl">
            <div className="h-full rounded-3xl bg-gradient-to-br from-sky-50 to-white p-7 sm:p-8 border border-sky-200/90 shadow-sm flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="w-12 h-12 rounded-2xl bg-brand-gradient text-white flex items-center justify-center shadow-md shadow-blue-500/25">
                  <MapPin className="w-6 h-6" />
                </span>
                <h3 className="text-2xl font-display font-bold text-slate-900">
                  +28,6 milhões de empresas com velocidade instantânea
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Filtre por estado, cidade, bairro, porte, faturamento estimado, capital social,
                  sócios e presença de telefone — com Mapa de Calor e rankings em milissegundos.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-2xl bg-white border border-sky-100 p-3.5">
                  <p className="font-mono-tabular text-2xl font-extrabold text-[#2563EB]">27 UFs</p>
                  <p className="text-xs text-slate-500 mt-0.5">Cobertura nacional</p>
                </div>
                <div className="rounded-2xl bg-white border border-sky-100 p-3.5">
                  <p className="font-mono-tabular text-2xl font-extrabold text-[#0891B2]">40+</p>
                  <p className="text-xs text-slate-500 mt-0.5">Filtros combináveis</p>
                </div>
              </div>
            </div>
          </Tilt3DCard>

          {/* Card 3 — 4 cols */}
          <Tilt3DCard maxTilt={6} className="md:col-span-4 rounded-3xl">
            <div className="h-full rounded-3xl bg-white p-7 border border-sky-200/80 shadow-sm hover:border-[#F97316]/50 transition-colors space-y-4">
              <span className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200/70 text-[#F97316] flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </span>
              <h3 className="text-xl font-display font-bold text-slate-900">
                Negócios no Google sem site (Oportunidade quente)
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Filtre estabelecimentos ativos da sua cidade com telefone real, boas avaliações e{" "}
                <strong>nenhum website</strong> — a isca perfeita para agências, consultores e
                empresas de software fecharem rápido.
              </p>
            </div>
          </Tilt3DCard>

          {/* Card 4 — 4 cols */}
          <Tilt3DCard maxTilt={6} className="md:col-span-4 rounded-3xl">
            <div className="h-full rounded-3xl bg-white p-7 border border-sky-200/80 shadow-sm hover:border-[#2563EB]/50 transition-colors space-y-4">
              <span className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200/70 text-[#2563EB] flex items-center justify-center">
                <BarChart3 className="w-6 h-6" />
              </span>
              <h3 className="text-xl font-display font-bold text-slate-900">
                Funil por Lista & Metas Diárias
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Crie modelos de status diferentes para cada campanha, acompanhe seu funil visual
                separando descartes e monitore metas de Hoje, Semana e Mês em tempo real.
              </p>
            </div>
          </Tilt3DCard>

          {/* Card 5 — 4 cols */}
          <Tilt3DCard maxTilt={6} className="md:col-span-4 rounded-3xl">
            <div className="h-full rounded-3xl bg-white p-7 border border-sky-200/80 shadow-sm hover:border-emerald-300 transition-colors space-y-4">
              <span className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/70 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </span>
              <h3 className="text-xl font-display font-bold text-slate-900">
                Nunca mais pague duas vezes pelo mesmo lead
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Cresceu sua lista e quer baixar o CSV atualizado? O LocalLens trava cobrança
                duplicada e desconta <strong>somente empresas inéditas</strong>. O contato que você
                já exportou continua seu para sempre.
              </p>
            </div>
          </Tilt3DCard>

          {/* Card 6 — Banner largo de colaboração em equipe (12 cols) */}
          <Tilt3DCard maxTilt={3} className="md:col-span-12 rounded-3xl">
            <div className="rounded-3xl bg-gradient-to-r from-sky-50/90 via-white to-orange-50/60 border border-sky-200/90 p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
              <div className="flex items-start gap-4 max-w-3xl">
                <span className="w-12 h-12 rounded-2xl bg-brand-gradient text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20">
                  <Users className="w-6 h-6" />
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                    Colaboração em equipe sem pagar assinatura separada para cada vendedor
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Nos planos Pro e Scale, você convida vendedores e SDRs direto para cada lista
                    com controle granular (<em>Admin, Editar ou Visualizar</em>). Todo o time
                    prospecta usando o saldo do proprietário, com histórico de atividades e ranking
                    de produtividade.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex -space-x-2.5">
                  {["AC", "MR", "LS", "JP"].map((init, idx) => (
                    <span
                      key={init}
                      className={`w-10 h-10 rounded-full border-2 border-white text-white text-xs font-bold flex items-center justify-center shadow-sm ${
                        idx % 2 === 0 ? "bg-brand-gradient" : "bg-cta-gradient"
                      }`}
                    >
                      {init}
                    </span>
                  ))}
                </div>
                <div className="text-xs font-semibold text-slate-600">
                  <strong className="block text-sm text-slate-900">Até 10 usuários</strong>
                  no mesmo workspace
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
