import { ogContentType, ogSize, renderOgCard } from "@/lib/og-card";

export const alt = "IAlem: Segunda opinião";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgCard({
    eyebrow: "Segunda opinião",
    title: "A IA escreveu. Alguém revisou?",
  });
}
