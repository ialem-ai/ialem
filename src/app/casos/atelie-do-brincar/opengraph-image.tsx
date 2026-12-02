import { ogContentType, ogSize, renderOgCard } from "@/lib/og-card";

export const alt = "IAlem: Caso · Ateliê do Brincar";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgCard({
    eyebrow: "Caso · Ateliê do Brincar",
    title: "Uma empresa inteira conectada, sem trocar o sistema antigo.",
  });
}
