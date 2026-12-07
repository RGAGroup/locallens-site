"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  Crown,
  MessageCircle,
  Minus,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Tilt3DCard } from "./Tilt3DCard";
import {
  COMPARISON_SECTIONS,
  getAppLink,
  PLAN_CATALOG,
  type PlanCode,
} from "@/lib/plansData";

const MAIN_CARD_CODES: PlanCode[] = ["free", "starter", "pro", "scale"];
const TABLE_COLUMNS: PlanCode[] = ["free", "starter", "pro", "scale", "enterprise"];

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">("annual");

  const getPlanSignupHref = (code: PlanCode) => {
    const cycleLabel = billingCycle === "annual" ? "anual" : "mensal";
    return getAppLink(`/cadastro?plano=${code}&ciclo=${cycleLabel}`);
  };

  const enterprisePlan = PLAN_CATALOG.enterprise;

  return (
    <section
      id="planos"
      className="py-20 lg:py-28 bg-gradient-to-b from-[#F4F8FC] via-[#F7FBFF] to-white"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Cabeçalho + Toggle Mensal / Anual */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sky-200/90 shadow-2xs text-xs sm:text-sm font-semibold text-[#2563EB]">
            <Sparkles className="w-4 h-4 text-[#F97316]" />
            Sem fidelidade · Sem taxa por vendedor · Zero cobrança dupla em CSV
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[46px] leading-[1.08] font-display font-extrabold tracking-tight text-slate-900">
            Um único cliente fechado paga o{" "}
            <span className="bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#06B6D4] bg-clip-text text-transparent">
              LocalLens pelo ano inteiro.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Comece grátis agora sem colocar cartão. Quando quiser acelerar, pague menos que um café
            por dia no Starter ou arme sua equipe inteira no Pro com até 3.000 empresas por mês.
          </p>

          {/* Toggle de Ciclo de Cobrança */}
          <div className="pt-2 flex flex-col items-center gap-2">
            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-sky-200/90 shadow-sm">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Cobrança Mensal
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                  billingCycle === "annual"
                    ? "bg-brand-gradient text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Cobrança Anual
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wide ${
                    billingCycle === "annual"
                      ? "bg-white/20 text-white"
                      : "bg-emerald-100 text-emerald-700"
                  }`}
                >
                  2 meses grátis
                </span>
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              {billingCycle === "annual"
                ? "Economize até 18% no plano anual · Troque de plano quando precisar"
                : "Flexibilidade mês a mês · Mude para o anual quando quiser e ganhe 2 meses grátis"}
            </p>
          </div>
        </div>

        {/* Grade Principal de 4 Cards com elevação 3D */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch pt-2">
          {MAIN_CARD_CODES.map((code) => {
            const p = PLAN_CATALOG[code];
            const isPopular = Boolean(p.popular);
            const displayPrice =
              billingCycle === "annual"
                ? p.annualMonthlyPriceBrl ?? 0
                : p.monthlyPriceBrl ?? 0;
            const monthlyBase = p.monthlyPriceBrl ?? 0;
            const annualSavings =
              monthlyBase > 0
                ? monthlyBase * 12 - (p.annualMonthlyPriceBrl ?? 0) * 12
                : 0;

            return (
              <Tilt3DCard
                key={code}
                maxTilt={5}
                glareColor={
                  isPopular
                    ? "rgba(37, 99, 235, 0.14)"
                    : "rgba(14, 165, 233, 0.1)"
                }
                className={`rounded-3xl ${isPopular ? "xl:-translate-y-2.5" : ""}`}
              >
                <div
                  className={`relative h-full rounded-3xl bg-white p-6 flex flex-col justify-between transition-all ${
                    isPopular
                      ? "border-2 border-[#2563EB] shadow-2xl shadow-blue-900/12 ring-4 ring-blue-500/10"
                      : "border border-sky-200/80 shadow-[0_4px_20px_rgba(37,99,235,0.05)] hover:border-sky-300"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-cta-gradient text-white text-xs font-extrabold uppercase tracking-wider shadow-md shadow-orange-500/25">
                        <Crown className="w-3.5 h-3.5" />
                        Mais popular
                      </span>
                    </div>
                  )}
                  {!isPopular && p.badgeText && (
                    <div className="absolute -top-3 right-5">
                      <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider">
                        {p.badgeText}
                      </span>
                    </div>
                  )}

                  <div className="space-y-5">
                    <div className="space-y-1.5 pt-1">
                      <h3
                        className={`text-xl font-display font-extrabold ${
                          isPopular ? "text-[#2563EB]" : "text-slate-900"
                        }`}
                      >
                        {p.name}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed min-h-[42px]">
                        {p.tagline}
                      </p>
                    </div>

                    <div className="pb-4 border-b border-slate-100 space-y-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-bold text-slate-400">R$</span>
                        <span className="font-mono-tabular text-[44px] leading-none font-extrabold tracking-tight text-slate-900">
                          {displayPrice}
                        </span>
                        <span className="text-sm font-semibold text-slate-500">/mês</span>
                      </div>

                      {code === "free" ? (
                        <p className="text-xs font-semibold text-emerald-700">
                          Grátis para sempre · Sem cartão
                        </p>
                      ) : billingCycle === "annual" ? (
                        <p className="text-xs text-slate-500">
                          <span className="line-through text-slate-400 mr-1.5">
                            R$ {monthlyBase}
                          </span>
                          <span className="font-semibold text-emerald-700">
                            Economize R$ {annualSavings}/ano
                          </span>
                        </p>
                      ) : (
                        <p className="text-xs text-slate-400">
                          Ou R$ {p.annualMonthlyPriceBrl}/mês no plano anual
                        </p>
                      )}
                    </div>

                    <a
                      href={getPlanSignupHref(code)}
                      className={`w-full h-12 rounded-xl text-[15px] font-bold inline-flex items-center justify-center gap-2 transition-all ${
                        isPopular
                          ? "bg-cta-gradient text-white shadow-md shadow-orange-500/25 hover:opacity-95"
                          : code === "free"
                          ? "border border-sky-200 bg-sky-50/50 hover:bg-sky-100/70 text-[#2563EB]"
                          : "bg-brand-gradient text-white shadow-sm shadow-blue-600/15 hover:opacity-95"
                      }`}
                    >
                      {code === "free"
                        ? "Começar grátis agora"
                        : code === "pro"
                        ? "Quero escalar no Pro"
                        : `Ativar plano ${p.name}`}
                      <ArrowRight className="w-4 h-4" />
                    </a>

                    <ul className="space-y-2.5 pt-1">
                      {p.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] sm:text-sm text-slate-700 leading-snug"
                        >
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isPopular
                                ? "bg-blue-100 text-[#2563EB]"
                                : "bg-emerald-50 text-emerald-600"
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[2.8]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-100 text-xs text-slate-400">
                    {code === "free"
                      ? "Ideal para validar a base antes de assinar"
                      : "* Reexportação de empresas já baixadas tem custo zero"}
                  </div>
                </div>
              </Tilt3DCard>
            );
          })}
        </div>

        {/* Faixa Corporativo */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0F2942] via-[#133A63] to-[#1E40AF] p-7 sm:p-9 text-white shadow-xl shadow-blue-950/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-wider text-sky-100">
              <Building2 className="w-3.5 h-3.5 text-[#F97316]" />
              Plano Corporativo · Sob medida
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold">
              Operação com mais de 10 vendedores ou alto volume de exportações?
            </h3>
            <p className="text-sm sm:text-base text-sky-100/85 leading-relaxed">
              Montamos cotas personalizadas de exportação CSV, Consultor IA, usuários sob demanda,
              onboarding dedicado e faturamento via NF-e corporativa.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm text-sky-100">
              {enterprisePlan.highlights.map((h) => (
                <span key={h} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  {h}
                </span>
              ))}
            </div>
          </div>

          <a
            href={getPlanSignupHref("enterprise")}
            className="h-13 px-7 rounded-2xl bg-white hover:bg-sky-50 text-slate-900 font-display font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg shrink-0 transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-[#2563EB]" />
            Falar com especialista
          </a>
        </div>

        {/* 3 Garantias */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-sky-100 p-5 flex items-start gap-3.5 shadow-2xs">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Zero cobrança duplicada em CSV
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-relaxed">
                Atualizou uma lista e quer exportar de novo? Só descontamos as empresas inéditas.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-sky-100 p-5 flex items-start gap-3.5 shadow-2xs">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Equipe sem custo extra por convidado
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-relaxed">
                Nos planos Pro e Scale, vendedores convidados prospectam usando as cotas do proprietário.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-sky-100 p-5 flex items-start gap-3.5 shadow-2xs">
            <div className="w-11 h-11 rounded-xl bg-orange-50 text-[#F97316] flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Upgrade ou cancelamento a qualquer hora
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-relaxed">
                Sem multa e sem burocracia. Mude de plano em poucos cliques conforme sua operação cresce.
              </p>
            </div>
          </div>
        </div>

        {/* Tabela Comparativa Completa com Checks */}
        <div className="bg-white rounded-3xl border border-sky-100/90 shadow-[0_8px_36px_rgba(37,99,235,0.06)] overflow-hidden">
          <div className="px-6 py-6 border-b border-sky-100 bg-gradient-to-r from-sky-50/70 via-white to-orange-50/30 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                Compare todos os recursos em detalhe
              </h3>
              <p className="text-sm text-slate-500 mt-0.5">
                Veja exatamente o que está incluso em cada plano antes de começar.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-semibold">
              <Check className="w-4 h-4" />
              Sem fidelidade
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-sky-100 bg-slate-50/70">
                  <th className="py-4 pl-6 pr-4 w-[34%] text-xs font-bold uppercase tracking-wider text-slate-500 align-bottom">
                    Recursos inclusos
                  </th>
                  {TABLE_COLUMNS.map((code) => {
                    const p = PLAN_CATALOG[code];
                    const price =
                      billingCycle === "annual"
                        ? p.annualMonthlyPriceBrl
                        : p.monthlyPriceBrl;
                    const isPopular = Boolean(p.popular);
                    return (
                      <th
                        key={code}
                        className={`py-4 px-3 text-center align-bottom w-[13.2%] ${
                          isPopular ? "bg-blue-50/60 border-x border-blue-100" : ""
                        }`}
                      >
                        <div className="flex flex-col items-center gap-1">
                          {isPopular && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cta-gradient text-white text-[11px] font-bold uppercase tracking-wide">
                              <Crown className="w-3 h-3" />
                              Popular
                            </span>
                          )}
                          <span
                            className={`text-[15px] font-display font-bold ${
                              isPopular ? "text-[#2563EB]" : "text-slate-900"
                            }`}
                          >
                            {p.name}
                          </span>
                          <span className="font-mono-tabular text-[13px] font-extrabold text-slate-600">
                            {price === null
                              ? "Sob consulta"
                              : price === 0
                              ? "R$ 0"
                              : `R$ ${price}/mês`}
                          </span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody>
                {COMPARISON_SECTIONS.map((section) => (
                  <React.Fragment key={section.title}>
                    <tr className="bg-sky-50/45 border-y border-sky-100/90">
                      <td
                        colSpan={6}
                        className="py-3 px-6 text-xs font-extrabold uppercase tracking-wider text-[#2563EB]"
                      >
                        {section.title}
                      </td>
                    </tr>
                    {section.rows.map((row) => (
                      <tr
                        key={row.label}
                        className="border-b border-slate-100 hover:bg-sky-50/25 transition-colors"
                      >
                        <td className="py-4 pl-6 pr-4">
                          <p className="text-sm font-semibold text-slate-800">
                            {row.label}
                          </p>
                          {row.helper && (
                            <p className="text-xs text-slate-500 mt-0.5">
                              {row.helper}
                            </p>
                          )}
                        </td>
                        {TABLE_COLUMNS.map((code) => {
                          const val = row.values[code];
                          const isPopular = Boolean(PLAN_CATALOG[code].popular);
                          return (
                            <td
                              key={code}
                              className={`py-3.5 px-3 text-center align-middle ${
                                isPopular
                                  ? "bg-blue-50/35 border-x border-blue-100/70"
                                  : ""
                              }`}
                            >
                              {val === true ? (
                                <span
                                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center ${
                                    isPopular
                                      ? "bg-[#2563EB] text-white shadow-2xs"
                                      : "bg-emerald-50 border border-emerald-200 text-emerald-600"
                                  }`}
                                >
                                  <Check className="w-4 h-4 stroke-[2.5]" />
                                </span>
                              ) : val === false ? (
                                <span className="inline-flex items-center justify-center text-slate-300">
                                  <Minus className="w-4 h-4" />
                                </span>
                              ) : (
                                <span
                                  className={`text-[13px] font-semibold whitespace-nowrap ${
                                    isPopular
                                      ? "text-[#2563EB] font-bold"
                                      : val === "Ilimitadas" || val === "Ilimitados"
                                      ? "text-emerald-700 font-bold"
                                      : "text-slate-700"
                                  }`}
                                >
                                  {val}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}

                {/* Linha final de CTAs */}
                <tr className="bg-slate-50/70">
                  <td className="py-5 pl-6 pr-4 text-sm text-slate-500">
                    Escolha seu plano e comece em menos de 1 minuto.
                  </td>
                  {TABLE_COLUMNS.map((code) => {
                    const p = PLAN_CATALOG[code];
                    const isPopular = Boolean(p.popular);
                    return (
                      <td
                        key={code}
                        className={`py-5 px-2.5 text-center ${
                          isPopular ? "bg-blue-50/50 border-x border-blue-100" : ""
                        }`}
                      >
                        <a
                          href={getPlanSignupHref(code)}
                          className={`w-full h-10 px-3 rounded-xl text-[13px] font-bold inline-flex items-center justify-center transition-all whitespace-nowrap ${
                            isPopular
                              ? "bg-cta-gradient text-white shadow-sm shadow-orange-500/20 hover:opacity-95"
                              : code === "enterprise"
                              ? "border border-slate-300 bg-white hover:bg-slate-100 text-slate-800"
                              : code === "free"
                              ? "border border-sky-200 bg-white hover:bg-sky-50 text-[#2563EB]"
                              : "bg-brand-gradient text-white hover:opacity-95"
                          }`}
                        >
                          {code === "free"
                            ? "Começar grátis"
                            : code === "enterprise"
                            ? "Falar c/ vendas"
                            : `Escolher ${p.name}`}
                        </a>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
