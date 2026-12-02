import Link from "next/link";
import { RevealItem } from "@/components/Reveal";
import TelaAmpliavel from "@/components/TelaAmpliavel";

/* Números da home: a tela do funil do Ateliê na moldura (clica e amplia) e, embaixo, a faixa de
   três números (T-013, ajustes-completa-t013.md, seção 3). */
export default function Numbers() {
  const stats = [
    { value: "24", unit: "/7", label: "presença sem pausa" },
    { value: "< 1", unit: "min", label: "até a primeira resposta" },
    { value: "100", unit: "%", label: "das conversas registradas" },
  ];

  return (
    <section style={{ padding: "80px 0 120px" }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Resultado</span>
          <h2>O que o agente garante desde o primeiro <em>dia</em>.</h2>
          <p>
            O ganho em conversão varia por operação: medimos com você a
            partir do diagnóstico.
          </p>
        </div>

        <div className="numbers-col">
          <RevealItem delay={0}>
            <TelaAmpliavel
              className=""
              src="/images/caso/caso-funil.webp"
              width={1960}
              height={926}
              sizes="(max-width: 1220px) 100vw, 1100px"
              rotulo="Ampliar o funil do Ateliê do Brincar"
              alt="Funil comercial do Ateliê do Brincar em quadro: cada família interessada num cartão, com a próxima ação e a data, da primeira mensagem à visita."
            >
              <span>
                No Ateliê do Brincar, quem a IA atende já entra no funil, com a próxima ação para a
                equipe. Nomes fictícios.
              </span>
              <Link className="link-seta" href="/casos/atelie-do-brincar">
                Ver o caso →
              </Link>
            </TelaAmpliavel>
          </RevealItem>

          <div className="numbers">
            {stats.map((s, i) => (
              <RevealItem key={i} delay={0.15 + i * 0.1} className="num-cell">
                <div className="num-big">
                  {s.value}
                  <em>{s.unit}</em>
                </div>
                <div className="num-label">{s.label}</div>
              </RevealItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
