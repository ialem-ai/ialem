import { ogContentType, ogSize, renderOgCard } from "@/lib/og-card";

export const alt = "IAlem: Sistema sob medida";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgCard({
    eyebrow: "Sistema sob medida",
    title: "Junte o que está espalhado num sistema seu.",
  });
}
