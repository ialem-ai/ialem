import Link from "next/link";
import type { ReactNode } from "react";
import Simbolo from "@/components/Simbolo";

/* Peças das páginas internas do estúdio. Desde a T-009 (docs/design/estudio/ajustes-completa-t008.md,
   seção 2) todas usam os componentes da home original: .hero, .sec-head, .steps, .cta-big.
   Server components: sem estado, sem Reveal (páginas de leitura). */

/* Abertura de página: o .hero original (centrado, 140/72, brilho radial), sem hero-visual. */
export function Abertura({
  rotulo,
  titulo,
  children,
  acoes,
  linha,
  visual,
}: {
  rotulo: string;
  titulo: ReactNode;
  children: ReactNode;
  acoes?: ReactNode;
  linha?: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <header className="hero">
      <Simbolo className="simbolo-agua" />
      <div className="wrap">
        <span className="eyebrow hero-eyebrow">{rotulo}</span>
        <h1>{titulo}</h1>
        <p>{children}</p>
        {acoes && <div className="hero-cta">{acoes}</div>}
        {linha}
        {visual}
      </div>
    </header>
  );
}

/* Cabeça de seção: o .sec-head (à esquerda, H2 56, apoio 17). */
export function SecHead({
  rotulo,
  titulo,
  children,
}: {
  rotulo: string;
  titulo: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="sec-head">
      <span className="eyebrow">{rotulo}</span>
      <h2>{titulo}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export type ItemNumerado = { n: string; titulo: string; texto: string };

/* Cartões numerados: o .steps (número em mono 11, h3 22, texto 16). */
export function Passos({ itens }: { itens: ItemNumerado[] }) {
  return (
    <div className="steps">
      {itens.map((i) => (
        <div className="step" key={i.n}>
          <div className="step-num">{i.n}</div>
          <h3>{i.titulo}</h3>
          <p>{i.texto}</p>
        </div>
      ))}
    </div>
  );
}

/* Lista editorial sem cartão: "O estúdio" da home (2 colunas, dentro da .about-grid), "O que muda
   para o dono" em /sistemas e "A marca do cliente" no caso (col3: três colunas). */
export function ListaNumerada({ itens, col3 = false }: { itens: ItemNumerado[]; col3?: boolean }) {
  return (
    <ol className={col3 ? "lista-num col3" : "lista-num"}>
      {itens.map((i) => (
        <li key={i.n}>
          <span className="n">{i.n}</span>
          <h3>{i.titulo}</h3>
          <p>{i.texto}</p>
        </li>
      ))}
    </ol>
  );
}

export function CasoFaixa() {
  return (
    <Link className="caso-faixa" href="/casos/atelie-do-brincar">
      <span className="eyebrow">Caso</span>
      <p>
        Ateliê do Brincar: do anúncio ao painel da direção, sem trocar o sistema antigo.
      </p>
      <span className="link-seta">Ler o caso →</span>
    </Link>
  );
}

/* Fecho das páginas internas: o .cta-big original sem foto (fica o brilho dourado de cima). */
export function Fecho({
  titulo,
  children,
  acoes,
}: {
  titulo: ReactNode;
  children: ReactNode;
  acoes: ReactNode;
}) {
  return (
    <section className="fecho">
      <div className="wrap">
        <div className="cta-big">
          <span className="eyebrow">Próximo passo</span>
          <h2>{titulo}</h2>
          <p>{children}</p>
          <div className="cta-buttons">{acoes}</div>
        </div>
      </div>
    </section>
  );
}
