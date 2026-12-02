"use client";

import Image from "next/image";
import { useCallback, useRef, useSyncExternalStore, type ReactNode } from "react";

/* Tela de computador em moldura de janela (T-013, ajustes-completa-t013.md, 1.5).
   A partir de 981 px vira botão que abre um <dialog> modal com a tela inteira: Esc, botão
   "Fechar (Esc)" e clique fora fecham; o foco volta ao botão de origem. Até 980 px não é botão
   (o toque não amplia) e a legenda traz o link "Ver a tela inteira". */

const QUERY = "(min-width: 981px)";

function useLargo() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(QUERY);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(QUERY).matches,
    () => true,
  );
}

type Forma = "janela" | "tv";

/* Tela com o botão de ampliar e o <dialog>; sem <figure>, para servir ao par de TVs. */
function Ampliavel({
  src,
  width,
  height,
  alt,
  rotulo,
  sizes,
  forma = "janela",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  rotulo: string;
  sizes: string;
  forma?: Forma;
}) {
  const largo = useLargo();
  const dialogo = useRef<HTMLDialogElement>(null);
  const origem = useRef<HTMLButtonElement>(null);

  const abrir = useCallback(() => dialogo.current?.showModal(), []);
  const fechar = useCallback(() => dialogo.current?.close(), []);

  const dica = largo && (
    <span className="dica" aria-hidden="true">
      Ampliar
    </span>
  );
  /* "tv": aro e tela inteira (16:9), sem barra de janela e sem .corte (T-015, 2.2) */
  const moldura =
    forma === "tv" ? (
      <div className="tv">
        <div className="tela-img">
          <Image src={src} width={width} height={height} alt={alt} sizes={sizes} />
          {dica}
        </div>
      </div>
    ) : (
      <div className="janela">
        <div className="barra" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="tela-img corte">
          <Image src={src} width={width} height={height} alt={alt} sizes={sizes} />
          {dica}
        </div>
      </div>
    );

  return (
    <>
      {largo ? (
        <button ref={origem} className="ampliar" type="button" aria-label={rotulo} onClick={abrir}>
          {moldura}
        </button>
      ) : (
        moldura
      )}
      <dialog
        ref={dialogo}
        className="amplia"
        aria-label="Tela ampliada"
        onClick={(e) => {
          const t = e.target as HTMLElement;
          if (t === e.currentTarget || t.classList.contains("caixa")) fechar();
        }}
        onClose={() => origem.current?.focus()}
      >
        <button className="fechar" type="button" onClick={fechar}>
          Fechar (Esc)
        </button>
        <div className="caixa">
          <Image src={src} width={width} height={height} alt={alt} sizes="(max-width: 1440px) 100vw, 1440px" />
        </div>
      </dialog>
    </>
  );
}

export default function TelaAmpliavel({
  src,
  width,
  height,
  alt,
  rotulo,
  sizes,
  className = "fig-larga",
  verInteira = false,
  forma = "janela",
  children,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** aria-label do botão de ampliar */
  rotulo: string;
  sizes: string;
  className?: string;
  /** mostra o link "Ver a tela inteira" (só até 980 px) */
  verInteira?: boolean;
  forma?: Forma;
  children: ReactNode;
}) {
  return (
    <figure className={`tela-m ${className}`}>
      <Ampliavel src={src} width={width} height={height} alt={alt} rotulo={rotulo} sizes={sizes} forma={forma} />
      <figcaption>
        {children}
        {verInteira && (
          <a className="link-seta ver-inteira" href={src} target="_blank" rel="noopener">
            Ver a tela inteira →
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export type TvItem = { src: string; alt: string; rotulo: string };

/* Duas TVs lado a lado com uma legenda só embaixo (T-015, 2.2). Link "Ver a tela inteira" (até
   980 px) abre a segunda tela, a de nomes pequenos. */
export function TelaTvs({
  tvs,
  titulo,
  verInteira,
  children,
}: {
  tvs: [TvItem, TvItem];
  titulo: string;
  verInteira: string;
  children: ReactNode;
}) {
  return (
    <figure className="tela-m fig-tvs">
      <div className="tv-par">
        {tvs.map((t) => (
          <div key={t.src}>
            <Ampliavel
              src={t.src}
              width={1920}
              height={1080}
              alt={t.alt}
              rotulo={t.rotulo}
              sizes="(max-width: 760px) 100vw, 474px"
              forma="tv"
            />
          </div>
        ))}
      </div>
      <figcaption>
        <span className="leg-t">{titulo}</span>
        <span className="leg-p">
          {children}
          <a className="link-seta ver-inteira" href={verInteira} target="_blank" rel="noopener">
            Ver a tela inteira →
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
