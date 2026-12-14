import type { Metadata } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* Fontes da marca servidas pelo próprio site (baixadas no build). */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-fraunces",
});
const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
});
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

/* Resolve metadataBase automatically from Vercel env or fallback */
const getBaseUrl = () => {
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
};

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: "IAlem · Estúdio de software e automação com IA",
    template: "%s | IAlem",
  },
  description:
    "Todo mundo tem acesso à IA. Pouca gente tem um sistema rodando com ela. A IAlem é um estúdio que entende o problema, constrói, põe no ar com segurança e opera junto: do agente de WhatsApp ao sistema sob medida.",
  keywords: [
    "inteligência artificial",
    "agentes de IA",
    "atendimento automatizado",
    "automação WhatsApp",
    "chatbot inteligente",
    "qualificação de leads",
    "automação comercial",
    "CRM",
    "agendamento automático",
    "atendimento fora do horário",
    "IA para empresas",
    "automação de vendas",
    "sistema sob medida",
    "software sob medida com IA",
    "revisão de código gerado por IA",
  ],
  authors: [{ name: "IAlem" }],
  creator: "IAlem",
  publisher: "IAlem",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "IAlem",
    title: "IAlem · Estúdio de software e automação com IA",
    description:
      "Todo mundo tem acesso à IA. Pouca gente tem um sistema rodando com ela. A IAlem é um estúdio que entende o problema, constrói, põe no ar com segurança e opera junto: do agente de WhatsApp ao sistema sob medida.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IAlem · Estúdio de software e automação com IA",
    description:
      "Todo mundo tem acesso à IA. Pouca gente tem um sistema rodando com ela. Estúdio de software e automação com IA.",
  },
  alternates: {
    canonical: "/",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${interTight.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
