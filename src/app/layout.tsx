import type { Metadata } from "next";
import { Outfit, Work_Sans } from "next/font/google";
import "./globals.css";
import { SiteTrackingScripts } from "@/components/SiteTrackingScripts";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800"],
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LocalLens — Prospecte Empresas B2B no Brasil Inteiro em 60 Segundos",
  description:
    "Pare de pagar caro por leads frios. Acesse +28,6 milhões de CNPJs ativos da Receita Federal, negócios do Google sem site, Consultor IA que monta sua abordagem e WhatsApp em 1 clique. Comece grátis sem cartão.",
  openGraph: {
    title: "LocalLens — Tenha o Brasil Inteiro Pronto Para Ligar em 60 Segundos",
    description:
      "+28,6 milhões de empresas ativas, filtro de negócios sem site no Google, Consultor Estratégico IA, Funil com metas e WhatsApp em 1 clique. Teste grátis.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${workSans.variable}`}>
      <body className="antialiased selection:bg-[#2563EB]/20 selection:text-[#1E3A8A]">
        <SiteTrackingScripts />
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
