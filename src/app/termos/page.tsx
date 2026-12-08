import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export const metadata = {
  title: "Termos de Uso — LocalLens",
};

export default function TermosPage() {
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
            <Link href="/privacidade" className="text-slate-500 hover:text-[#2563EB]">
              Política de Privacidade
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
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] text-xs font-bold">
              <FileText className="w-3.5 h-3.5" />
              Condições Gerais de Uso
            </span>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900">
              Termos de Uso do LocalLens
            </h1>
            <p className="text-xs text-slate-500">
              Última atualização: Dezembro de 2026 · <strong>locallens.com.br</strong>
            </p>
          </div>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              1. Objeto e Aceite
            </h2>
            <p>
              Ao acessar ou criar conta no <strong>LocalLens</strong>, você concorda com estes
              Termos de Uso e com nossa{" "}
              <Link href="/privacidade" className="font-semibold text-[#2563EB] hover:underline">
                Política de Privacidade
              </Link>
              . A plataforma oferece inteligência comercial B2B, pesquisa de empresas, gestão de
              listas de prospecção e Consultor Estratégico IA.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              2. Planos, Assinaturas e Cancelamento
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Disponibilizamos o plano <strong>Grátis</strong> (com limites mensais e sem exigir
                cartão) e os planos pagos recorrentes (<strong>Starter</strong>,{" "}
                <strong>Pro</strong>, <strong>Scale</strong> e <strong>Corporativo</strong>) nos
                ciclos mensal ou anual.
              </li>
              <li>
                Os pagamentos são processados com segurança pela <strong>Stripe</strong>. Você pode
                alterar de plano, atualizar cartão, baixar faturas ou cancelar a qualquer momento
                sem multa pelo portal em Configurações.
              </li>
              <li>
                Ao cancelar, o acesso pago continua válido até o final do período já pago,
                retornando ao plano Grátis após o encerramento do ciclo.
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              3. Uso Responsável e Conformidade
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                O usuário é responsável pelas abordagens comerciais realizadas a partir das
                informações consultadas, devendo observar a LGPD e boas práticas de comunicação B2B.
              </li>
              <li>
                É proibido revender acesso à plataforma ou redistribuir bases exportadas de forma
                comercial não autorizada, bem como realizar extração automatizada abusiva.
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="text-base font-display font-bold text-slate-900">
              4. Propriedade Intelectual e Contato
            </h2>
            <p>
              A marca <strong>LocalLens</strong>, identidade visual, textos e software pertencem
              exclusivamente ao LocalLens. Para suporte ou dúvidas jurídicas, escreva para{" "}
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
