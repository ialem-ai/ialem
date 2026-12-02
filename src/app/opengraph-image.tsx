import { ogContentType, ogSize, renderOgCard } from "@/lib/og-card";

export const alt = "IAlem · Estúdio de software e automação com IA";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgCard({
    eyebrow: "Estúdio de software e automação com IA",
    title: "Pouca gente tem um sistema rodando com IA.",
    subtitle: "Do agente ao sistema sob medida.",
  });
}
