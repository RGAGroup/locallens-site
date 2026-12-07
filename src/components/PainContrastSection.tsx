"use client";

import React from "react";
import { ArrowRight, Check, Flame, ShieldAlert, X } from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";
import { getAppLink } from "@/lib/plansData";

const OLD_WAY = [
  "Queima verba todo mês em tráfego pago esperando curioso responder no WhatsApp",
  "Perde 2 a 3 horas por dia garimpando telefone um por um no Google Maps e planilhas soltas",
  "Paga caro em ferramentas que cobram por vendedor e descontam crédito de novo ao reexportar a mesma lista",
  "Aborda empresas no escuro — sem saber porte, sócio, faturamento ou se o negócio já tem site",
  "Deixa dinheiro na mesa porque ninguém sabe quem ligou, quem respondeu ou qual lista converte mais",
];

const LOCALLENS_WAY = [
  "Ataque direto em 60 segundos: escreva o que vende na IA e receba CNAEs exatos, lista pronta e pitch de WhatsApp",
  "Ouro escondido na sua cidade: puxe negócios reais do Google e filtre em 1 clique quem ainda não tem website",
  "Equipe inteira sem taxa por assento: convide até 10 vendedores usando o saldo do proprietário",
  "Proteção anti-duplicidade em CSV: reexporte listas atualizadas pagando apenas pelas empresas inéditas",
  "Previsibilidade total no Funil: metas diárias, semanais e mensais para bater meta toda semana",
];

export function PainContrastSection() {
  return (
    <section id="comparativo" className="py-20 lg:py-24 bg-[#F4F8FC] relative overflow-hidden">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Headline de aversão à perda (custo real da inação) */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-xs sm:text-sm font-bold text-[#EA580C]">
            <Flame className="w-4 h-4 text-[#F97316]" />
            O custo invisível de prospectar no braço
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] font-display font-extrabold tracking-tight text-slate-900">
            Cada dia garimpando lead na mão custa{" "}
            <span className="text-[#EA580C]">contratos que vão para o concorrente.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            O mercado não está sem clientes. Quem fecha mais hoje é quem descobre o decisor certo e
            chega primeiro no WhatsApp dele.
          </p>
        </div>

        {/* Contraste 3D lado a lado */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Lado Esquerdo — Jeito Velho (custo e fricção) */}
          <div className="rounded-3xl bg-white/80 border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                    O jeito lento e caro
                  </span>
                  <h3 className="text-xl font-display font-bold text-slate-900">
                    Prospecção manual ou ferramentas travadas
                  </h3>
                </div>
              </div>

              <ul className="space-y-3.5">
                {OLD_WAY.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed"
                  >
                    <span className="w-6 h-6 rounded-full bg-rose-50 border border-rose-200 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 stroke-[2.6]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs sm:text-sm font-semibold text-slate-400">
              Resultado: muito esforço operacional, custo alto por reunião e faturamento imprevisível.
            </div>
          </div>

          {/* Lado Direito — Jeito LocalLens (elevado em 3D) */}
          <Tilt3DCard
            maxTilt={5}
            glareColor="rgba(56, 189, 248, 0.22)"
            className="rounded-3xl"
          >
            <div className="h-full rounded-3xl bg-gradient-to-br from-[#0B2347] via-[#133A63] to-[#1E40AF] text-white p-7 sm:p-8 border border-sky-400/30 shadow-2xl shadow-blue-950/20 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-2xl bg-cta-gradient text-white flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/30">
                    <Check className="w-6 h-6 stroke-[2.8]" />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FDBA74]">
                      Vantagem desleal no B2B
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                      Prospecção em escala com o LocalLens
                    </h3>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {LOCALLENS_WAY.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-sky-50 leading-relaxed font-medium"
                    >
                      <span className="w-6 h-6 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-semibold text-sky-200">
                  Teste grátis hoje sem cartão de crédito.
                </span>
                <a
                  href={getAppLink("/cadastro")}
                  className="h-11 px-5 rounded-xl bg-cta-gradient text-white text-sm font-bold inline-flex items-center gap-2 shadow-lg shadow-orange-500/25 hover:scale-[1.02] transition-all"
                >
                  Sair do modo manual agora
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
