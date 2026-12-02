import Image from "next/image";
import type { ReactNode } from "react";

/* Tela estreita com a legenda ao lado (T-013, ajustes-completa-t013.md, 1.1 e 1.2):
   "aparelho" (celular inteiro, 280) ou "janela" (assistente do WhatsApp Web, 340). Não amplia. */
export function TelaLado({
  forma,
  src,
  width,
  height,
  alt,
  titulo,
  children,
}: {
  forma: "aparelho" | "janela";
  src: string;
  width: number;
  height: number;
  alt: string;
  titulo: string;
  children: ReactNode;
}) {
  const img = (
    <div className="tela-img">
      <Image src={src} width={width} height={height} alt={alt} sizes={forma === "aparelho" ? "280px" : "340px"} />
    </div>
  );
  return (
    <figure className={`tela-m fig-lado${forma === "janela" ? " painel" : ""}`}>
      {forma === "aparelho" ? (
        <div className="aparelho">{img}</div>
      ) : (
        <div className="janela">
          <div className="barra" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          {img}
        </div>
      )}
      <figcaption>
        <span className="leg-t">{titulo}</span>
        <span className="leg-p">{children}</span>
      </figcaption>
    </figure>
  );
}

/* Dois celulares lado a lado com a legenda ao lado (T-015, 2.1). Não ampliam. */
export function TelaDupla({
  telas,
  titulo,
  children,
}: {
  telas: [{ src: string; alt: string }, { src: string; alt: string }];
  titulo: string;
  children: ReactNode;
}) {
  return (
    <figure className="tela-m fig-dupla">
      {telas.map((t) => (
        <div key={t.src} className="aparelho">
          <div className="tela-img">
            <Image src={t.src} width={750} height={1624} alt={t.alt} sizes="280px" />
          </div>
        </div>
      ))}
      <figcaption>
        <span className="leg-t">{titulo}</span>
        <span className="leg-p">{children}</span>
      </figcaption>
    </figure>
  );
}
