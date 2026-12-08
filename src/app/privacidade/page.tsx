"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cookie, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { openCookiePreferencesBanner } from "@/lib/cookieConsent";

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen w-full bg-[#F4F8FC] text-slate-800 flex flex-col">
      <header className="bg-white/95 backdrop-blur-md border-b border-sky-100 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <BrandMark className="w-9 h-9" />
            <span className="font-display font-extrabold text-base text-slate-900">
              Local<span className="text-[#2563EB]">Lens</span>
            </span>
          </Link>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <Link href="/termos" className="text-slate-500 hover:text-[#2563EB]">
              Termos de Uso
            </Link>
            <Link
              href="/"
              className="h-9 px-3.5 rounded-xl border border-sky-200 bg-white hover:bg-sky-50 text-slate-700 inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar ao site
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-8 py-10">
        <article className="bg-white rounded-3xl border border-sky-100 shadow-sm p-7 sm:p-10 space-y-7">
          <div className="space-y-2 border-b border-sky-100 pb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Conformidade LGPD (Lei nº 13.709/2018)
            </span>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Política de Privacidade e Cookies
            </h1>
            <p className="text-xs text-slate-500">
              Última atualização: Dezembro de 2026 · Aplica-se a{" "}
              <strong>locallens.com.br</strong> e <strong>app.locallens.com.br</strong>
            </p>
          </div>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              1. Quem somos e escopo
            </h2>
            <p>
              O <strong>LocalLens</strong> é uma plataforma brasileira de inteligência comercial
              B2B e prospecção ativa. Esta política descreve como coletamos, utilizamos e protegemos
              os dados pessoais de visitantes e usuários cadastrados em conformidade com a Lei Geral
              de Proteção de Dados (LGPD — Lei nº 13.709/2018).
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              2. Dados coletados dos usuários
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Conta e autenticação:</strong> nome completo, e-mail, nome da
                empresa/workspace e credenciais protegidas por criptografia.
              </li>
              <li>
                <strong>Uso da plataforma:</strong> pesquisas salvas, listas de prospecção, notas
                comerciais, perfil da oferta para o Consultor IA e controle de cotas do plano.
              </li>
              <li>
                <strong>Pagamentos:</strong> processados integralmente pela{" "}
                <strong>Stripe</strong> com padrões internacionais PCI-DSS (não armazenamos dados
                de cartão de crédito em nossos servidores).
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              3. Origem dos dados empresariais (B2B)
            </h2>
            <p>
              As informações sobre empresas exibidas no LocalLens provêm de registros públicos
              oficiais de pessoas jurídicas (Receita Federal do Brasil) e de perfis comerciais
              publicamente disponibilizados pelos estabelecimentos no Google. A utilização deve
              ocorrer exclusivamente para prospecção B2B lícita e abordagem consultiva respeitando a
              LGPD.
            </p>
          </section>

          <section className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-display font-bold text-slate-900">
                4. Política de Cookies
              </h2>
              <button
                type="button"
                onClick={openCookiePreferencesBanner}
                className="h-8 px-3 rounded-xl border border-sky-200 bg-sky-50/70 hover:bg-sky-100 text-xs font-bold text-[#2563EB] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Cookie className="w-3.5 h-3.5" />
                Alterar preferências de cookies
              </button>
            </div>
            <p>Utilizamos duas categorias de cookies em nossos domínios:</p>
            <div className="overflow-x-auto rounded-2xl border border-sky-100">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-sky-50/80 text-slate-700 font-bold border-b border-sky-100">
                    <th className="py-2.5 px-4">Categoria</th>
                    <th className="py-2.5 px-4">Finalidade</th>
                    <th className="py-2.5 px-4">Controle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-100">
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-800">Estritamente necessários</td>
                    <td className="py-3 px-4">
                      Manter sua sessão autenticada, proteger formulários contra fraudes, processar
                      assinaturas na Stripe e salvar sua escolha de cookies.
                    </td>
                    <td className="py-3 px-4 font-semibold text-emerald-700">Sempre ativos</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-slate-800">
                      Medição e Marketing (Opcional)
                    </td>
                    <td className="py-3 px-4">
                      Medir desempenho de páginas e campanhas (Meta Pixel e tags do Google) para
                      melhorar a experiência e comunicação.
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#2563EB]">
                      Somente com seu consentimento
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              5. Compartilhamento e Segurança
            </h2>
            <p>
              Não vendemos nem compartilhamos dados pessoais dos usuários com terceiros para fins
              alheios ao serviço. Utilizamos criptografia HTTPS/TLS e parceiros de infraestrutura e
              pagamentos de padrão enterprise.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              6. Direitos do Titular (Art. 18 da LGPD) e Contato
            </h2>
            <p>
              Para exercer seus direitos de acesso, correção, exclusão ou revogação de
              consentimento, entre em contato pelo e-mail{" "}
              <a
                href="mailto:contato@locallens.com.br"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                contato@locallens.com.br
              </a>
              .
            </p>
          </section>
        </article>
      </main>
    </div>
  );
}
