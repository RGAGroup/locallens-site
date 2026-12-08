import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, Work_Sans } from "next/font/google";
import "./globals.css";

const META_PIXEL_ID = (
  process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1532035308745823"
).trim();
const GTM_ID = (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim();
const GA_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "").trim();
const GOOGLE_ADS_ID = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "").trim();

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
  const primaryGtagId = GA_ID || GOOGLE_ADS_ID;

  return (
    <html lang="pt-BR" className={`${outfit.variable} ${workSans.variable}`}>
      <body className="antialiased selection:bg-[#2563EB]/20 selection:text-[#1E3A8A]">
        {/* Meta Pixel Code */}
        {META_PIXEL_ID && (
          <>
            <Script
              id="locallens-site-meta-pixel"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`,
              }}
            />
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src={`https://www.facebook.com/tr?id=${encodeURIComponent(
                  META_PIXEL_ID
                )}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          </>
        )}

        {/* Google Tag Manager (opcional) */}
        {GTM_ID && (
          <Script
            id="locallens-site-gtm"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
            }}
          />
        )}

        {/* Google Analytics 4 / Google Ads (opcional) */}
        {primaryGtagId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
                primaryGtagId
              )}`}
              strategy="afterInteractive"
            />
            <Script
              id="locallens-site-gtag"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${GA_ID ? `gtag('config', '${GA_ID}');` : ""}
${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}`,
              }}
            />
          </>
        )}

        {children}
      </body>
    </html>
  );
}
