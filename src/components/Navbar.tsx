"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { getAppLink } from "@/lib/plansData";

const NAV_LINKS = [
  { href: "#comparativo", label: "Por que trocar" },
  { href: "#produto", label: "Plataforma" },
  { href: "#recursos", label: "Recursos" },
  { href: "#planos", label: "Planos" },
  { href: "#faq", label: "Dúvidas" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-lg border-b border-sky-100/90 shadow-[0_6px_30px_rgba(15,23,42,0.06)]"
          : "bg-transparent border-b border-white/10"
      }`}
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#topo" className="flex items-center gap-3 group">
          <div className="rounded-xl shadow-md shadow-blue-900/15 transition-transform duration-300 group-hover:scale-105">
            <BrandMark className="w-10 h-10" />
          </div>
          <div className="leading-tight">
            <span
              className={`font-display font-extrabold text-xl tracking-tight transition-colors ${
                scrolled ? "text-slate-900" : "text-white"
              }`}
            >
              Local
              <span className={scrolled ? "text-[#2563EB]" : "text-[#38BDF8]"}>
                Lens
              </span>
            </span>
            <span
              className={`block text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                scrolled ? "text-slate-400" : "text-sky-200/75"
              }`}
            >
              Inteligência B2B
            </span>
          </div>
        </a>

        {/* Navegação desktop */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                scrolled
                  ? "text-slate-600 hover:text-[#2563EB] hover:bg-sky-50/80"
                  : "text-sky-100/85 hover:text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTAs desktop */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={getAppLink("/login")}
            className={`h-11 px-4 rounded-xl text-sm font-semibold inline-flex items-center transition-colors ${
              scrolled
                ? "text-slate-700 hover:text-[#2563EB] hover:bg-sky-50"
                : "text-white/90 hover:text-white hover:bg-white/10"
            }`}
          >
            Entrar
          </a>
          <a
            href={getAppLink("/cadastro")}
            className="h-11 px-5 rounded-xl bg-cta-gradient text-white text-sm font-bold inline-flex items-center gap-2 shadow-lg shadow-orange-500/25 hover:scale-[1.02] transition-all"
          >
            Prospectar grátis
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Botão mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Abrir menu"
          className={`lg:hidden w-11 h-11 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
            scrolled
              ? "text-slate-800 bg-sky-50 hover:bg-sky-100"
              : "text-white bg-white/10 hover:bg-white/20"
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-sky-100 shadow-2xl px-6 py-5 space-y-4">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 hover:bg-sky-50 hover:text-[#2563EB]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href={getAppLink("/login")}
              className="h-11 rounded-xl border border-sky-200 text-slate-800 text-sm font-bold flex items-center justify-center"
            >
              Entrar na minha conta
            </a>
            <a
              href={getAppLink("/cadastro")}
              className="h-11 rounded-xl bg-cta-gradient text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-orange-500/20"
            >
              Prospectar grátis agora
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
