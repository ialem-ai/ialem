"use client";

import Link from "next/link";
import { HeroReveal, HeroChild } from "@/components/Reveal";
import Simbolo from "@/components/Simbolo";
import { linkIA, linkProjetos, MSG_TESTE, MSG_DIAGNOSTICO } from "@/lib/contato";

/* Hero da versão completa (docs/design/estudio/home-completa.md, seção 1). */
export default function Hero() {
  return (
    <header className="hero-c" id="hero">
      <Simbolo className="simbolo" />
      <div className="wrap">
        <HeroReveal className="hero-c-corpo">
          <HeroChild>
            <span className="eyebrow">Estúdio de software e automação com IA</span>
          </HeroChild>
          <HeroChild>
            <h1>
              Todo mundo tem acesso à IA.<br className="br-desk" /> Pouca gente tem um sistema <em>rodando</em> com ela.
            </h1>
          </HeroChild>
          <div className="hero-c-grid">
            <div>
              <HeroChild>
                <p className="lede">
                  A IAlem entende o problema antes de construir, põe no ar com segurança e opera junto depois. Do agente que atende no WhatsApp ao sistema que junta a operação inteira.
                </p>
              </HeroChild>
              <HeroChild>
                <div className="acoes">
                  <a href={linkIA(MSG_TESTE)} target="_blank" className="btn btn-primary">
                    Testar o agente na prática
                  </a>
                  <a href={linkProjetos(MSG_DIAGNOSTICO)} target="_blank" className="btn btn-ghost">
                    Agendar diagnóstico
                  </a>
                </div>
              </HeroChild>
              <HeroChild>
                <Link className="caso-link" href="/casos/atelie-do-brincar">
                  <b>Caso aberto</b> Uma empresa inteira conectada, sem trocar o sistema antigo →
                </Link>
              </HeroChild>
            </div>
            <HeroChild>
              <nav aria-labelledby="por-onde">
                <span className="mini-escada-t" id="por-onde">Por onde começar</span>
                <ol className="mini-escada">
                  <li>
                    <a href="#solucao">
                      <span className="n">01</span>
                      <span>
                        <b>Agente de IA<span className="porta-tag">porta de entrada</span></b>
                        <span className="d">Atende, qualifica e agenda no WhatsApp.</span>
                      </span>
                      <span className="seta" aria-hidden="true">→</span>
                    </a>
                  </li>
                  <li>
                    <Link href="/sistemas">
                      <span className="n">02</span>
                      <span>
                        <b>Sistema sob medida</b>
                        <span className="d">Junta a operação espalhada num sistema seu.</span>
                      </span>
                      <span className="seta" aria-hidden="true">→</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/segunda-opiniao">
                      <span className="n">03</span>
                      <span>
                        <b>Segunda opinião</b>
                        <span className="d">Revisa o que você já construiu com IA.</span>
                      </span>
                      <span className="seta" aria-hidden="true">→</span>
                    </Link>
                  </li>
                </ol>
              </nav>
            </HeroChild>
          </div>
        </HeroReveal>
      </div>
    </header>
  );
}
