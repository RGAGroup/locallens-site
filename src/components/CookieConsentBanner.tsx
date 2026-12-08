"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck, X } from "lucide-react";
import {
  COOKIE_CONSENT_EVENT,
  getCookieConsent,
  OPEN_COOKIE_BANNER_EVENT,
  setCookieConsent,
  type CookieConsentChoice,
} from "@/lib/cookieConsent";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      const timer = window.setTimeout(() => setVisible(true), 450);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const onOpen = () => setVisible(true);
    const onChange = () => setVisible(false);
    window.addEventListener(OPEN_COOKIE_BANNER_EVENT, onOpen);
    window.addEventListener(COOKIE_CONSENT_EVENT, onChange);
    return () => {
      window.removeEventListener(OPEN_COOKIE_BANNER_EVENT, onOpen);
      window.removeEventListener(COOKIE_CONSENT_EVENT, onChange);
    };
  }, []);

  if (!visible) return null;

  const choose = (choice: CookieConsentChoice) => {
    setCookieConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de cookies e privacidade"
      className="fixed bottom-4 left-4 right-4 z-[85] max-w-4xl mx-auto"
    >
      <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-sky-200 shadow-2xl shadow-slate-950/20 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
            <Cookie className="w-4 h-4" />
          </span>
          <div className="space-y-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
            <p className="font-display font-bold text-slate-900 flex items-center gap-1.5">
              Sua privacidade e uso de cookies
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            </p>
            <p>
              Usamos cookies essenciais para segurança e funcionamento da plataforma, e cookies de
              medição (Meta e Google) para melhorar sua experiência. Veja nossa{" "}
              <Link
                href="/privacidade"
                className="font-semibold text-[#2563EB] hover:underline"
              >
                Política de Privacidade
              </Link>{" "}
              e{" "}
              <Link href="/termos" className="font-semibold text-[#2563EB] hover:underline">
                Termos de Uso
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 justify-end">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="h-9 px-3.5 rounded-xl border border-sky-200 bg-white hover:bg-sky-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            Apenas essenciais
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="h-9 px-4 rounded-xl bg-gradient-to-r from-[#F97316] to-[#FB923C] text-white text-xs font-bold shadow-sm shadow-orange-500/25 hover:opacity-95 transition-opacity cursor-pointer"
          >
            Aceitar todos
          </button>
          <button
            type="button"
            onClick={() => choose("essential")}
            aria-label="Fechar mantendo apenas cookies essenciais"
            title="Fechar (apenas essenciais)"
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
