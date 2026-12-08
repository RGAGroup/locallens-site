"use client";

import React, { useState } from "react";
import { ArrowRight, ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { getAppLink } from "@/lib/plansData";

const FAQ_ITEMS = [
  {
    q: "Os telefones e contatos realmente funcionam ou é só número morto?",
    a: "Você tem duas fontes combinadas no mesmo lugar: na base da Receita Federal você filtra especificamente empresas ativas com celular cadastrado, e na aba Google (GBP) você puxa o telefone e WhatsApp que o próprio dono do negócio mantém atualizado no perfil do Google para receber clientes todos os dias.",
  },
  {
    q: "E se eu exportar uma lista hoje e depois precisar baixar a mesma lista atualizada?",
    a: "Você nunca paga duas vezes pela mesma empresa. O LocalLens memoriza cada CNPJ ou estabelecimento já exportado pelo seu workspace e, nas próximas exportações, desconta da sua cota mensal apenas as empresas inéditas.",
  },
  {
    q: "Meus vendedores convidados precisam pagar uma assinatura separada?",
    a: "Não! Nos planos Pro (até 3 usuários) e Scale (até 10 usuários), você convida seus vendedores e SDRs para trabalhar nas listas com controle de permissão (Admin, Editar ou Visualizar) — todo mundo usa o saldo do proprietário sem nenhum centavo extra por assento.",
  },
  {
    q: "Preciso colocar cartão de crédito para testar a plataforma?",
    a: "Zero cartão. Você cria sua conta gratuita em menos de 1 minuto e já sai pesquisando a base oficial, testando o Consultor IA e revelando até 30 contatos reais por mês para validar seu retorno antes de assinar.",
  },
  {
    q: "Não sei quais CNAEs procurar para o meu serviço. Vou ficar travado?",
    a: "De jeito nenhum. Basta escrever em português simples o que você vende no Consultor IA — em segundos ele seleciona os CNAEs certos, mostra quantas empresas ativas existem e já entrega o pitch de abordagem pronto (que você pode salvar para reabrir sem gastar nova cota).",
  },
  {
    q: "Existe fidelidade ou multa se eu quiser mudar de plano ou cancelar?",
    a: "Nenhuma fidelidade e nenhuma burocracia. Você faz upgrade, downgrade ou cancela quando quiser diretamente nas Configurações da sua conta.",
  },
];

export function FaqAndFooter() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* FAQ */}
      <section id="faq" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs sm:text-sm font-bold text-[#2563EB]">
              <HelpCircle className="w-4 h-4 text-[#F97316]" />
              Perguntas frequentes
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900">
              Sem letras miúdas: respostas diretas para quem compra resultado
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? "border-[#2563EB]/40 bg-sky-50/40 shadow-sm"
                      : "border-sky-100 bg-white hover:border-sky-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-display font-bold text-slate-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#2563EB] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Banner Final CTA 3D Escuro */}
      <section className="px-5 sm:px-8 pb-20 bg-white">
        <div className="max-w-[1260px] mx-auto rounded-[32px] relative overflow-hidden bg-gradient-to-br from-[#061428] via-[#0F2942] to-[#1D4ED8] text-white p-10 sm:p-14 lg:p-16 shadow-2xl shadow-blue-950/20">
          <div className="absolute inset-0 bg-optical-grid-dark opacity-70 pointer-events-none" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#06B6D4]/25 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 w-[360px] h-[360px] rounded-full bg-[#F97316]/20 blur-[110px]"
          />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 border border-white/20 text-xs sm:text-sm font-bold text-sky-100">
              <Sparkles className="w-4 h-4 text-[#FDBA74]" />
              Sem cartão · 30 contatos grátis todo mês
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold leading-[1.08] tracking-tight">
              Seu concorrente já está chamando os clientes da sua cidade. Chegue antes.
            </h2>

            <p className="text-base sm:text-lg text-sky-100/90 max-w-2xl mx-auto leading-relaxed">
              Crie sua conta gratuita agora, rode sua primeira busca em 60 segundos e saia hoje
              mesmo com empresas reais prontas para abordar no WhatsApp.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <a
                href={getAppLink("/cadastro")}
                className="h-14 px-8 rounded-2xl bg-cta-gradient text-white text-base font-bold inline-flex items-center gap-2.5 shadow-xl shadow-orange-500/35 hover:scale-[1.02] transition-all"
              >
                Criar minha conta grátis agora
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href={getAppLink("/login")}
                className="h-14 px-7 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/20 text-white text-base font-semibold inline-flex items-center transition-colors"
              >
                Já tenho conta · Entrar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Executivo */}
      <footer className="bg-[#07172E] text-sky-100/80 border-t border-white/10">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <BrandMark className="w-9 h-9" />
              <span className="font-display font-extrabold text-lg text-white">
                Local<span className="text-[#38BDF8]">Lens</span>
              </span>
            </div>
            <p className="text-sm text-sky-200/70 max-w-sm leading-relaxed">
              Plataforma de inteligência de mercado B2B e prospecção ativa sobre dados oficiais da
              Receita Federal, Google Meu Negócio e IA.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <a href="#produto" className="hover:text-white transition-colors">
              Plataforma
            </a>
            <a href="#recursos" className="hover:text-white transition-colors">
              Recursos
            </a>
            <a href="#planos" className="hover:text-white transition-colors">
              Planos
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <a
              href={getAppLink("/login")}
              className="text-[#38BDF8] hover:text-white font-bold transition-colors"
            >
              Acessar plataforma →
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 px-5 sm:px-8">
          <div className="max-w-[1260px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200/60">
            <span>
              © {new Date().getFullYear()} LocalLens · Inteligência Comercial B2B. Todos os
              direitos reservados.
            </span>
            <div className="flex flex-wrap items-center gap-5">
              <a href="/privacidade" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="/termos" className="hover:text-white transition-colors">
                Termos de Uso
              </a>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.dispatchEvent(new CustomEvent("locallens:open-cookie-banner"));
                  }
                }}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Preferências de cookies
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
