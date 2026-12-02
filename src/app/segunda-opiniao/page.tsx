import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Abertura, Fecho, Passos, SecHead } from "@/components/Pagina";
import { linkProjetos, MSG_DIAGNOSTICO, MSG_RAIOX } from "@/lib/contato";

const TITULO = "Segunda opinião: Raio-X de segurança e escala";
const DESCRICAO =
  "Construiu com IA e não sabe se é seguro pôr no ar? O Raio-X da IAlem revisa a segurança e a escala do seu sistema, com valor combinado antes e relatório em português claro.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "IAlem",
    title: `${TITULO} | IAlem`,
    description: DESCRICAO,
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITULO} | IAlem`,
    description: DESCRICAO,
  },
  alternates: { canonical: "/segunda-opiniao" },
};

const WHATS = linkProjetos(MSG_RAIOX);
const WHATS_CONSTRUIR = linkProjetos(MSG_DIAGNOSTICO);

const perguntas = [
  "Alguém de fora consegue ver os dados dos seus clientes?",
  "As chaves e senhas estão guardadas onde deviam?",
  "Se o banco de dados sumir hoje, você volta a funcionar amanhã?",
  "Aguenta dez vezes mais gente usando ao mesmo tempo?",
  "Quando der erro, você fica sabendo antes do cliente?",
  "O que dá para aproveitar e o que é melhor refazer?",
];

export default function SegundaOpiniaoPage() {
  return (
    <>
      <Navbar />
      <main className="pagina">
        <Abertura
          rotulo="Segunda opinião"
          visual={
            <div className="hero-visual">
              <img
                src="/images/hero-segunda-opiniao.webp"
                alt="Lupa de latão sobre folhas revisadas, ao lado de um notebook"
                width={1536}
                height={1024}
                fetchPriority="high"
                decoding="async"
                style={{ aspectRatio: "920 / 560", transform: "none" }}
              />
            </div>
          }
          titulo={
            <>
              A IA escreveu. Alguém <em>revisou</em>?
            </>
          }
          acoes={
            <>
              <a className="btn btn-primary" href={WHATS} target="_blank" rel="noopener">
                Pedir o Raio-X
              </a>
              <a className="btn btn-ghost" href="#o-que-responde">
                O que o Raio-X responde
              </a>
            </>
          }
        >
          Você já constrói com IA, e funciona na sua máquina. Falta saber se é seguro pôr no ar e se
          aguenta crescer: o Raio-X responde isso, com um relatório na mão.
        </Abertura>

        <section id="travou">
          <div className="wrap">
            <SecHead
              rotulo="Onde costuma travar"
              titulo={
                <>
                  Construir ficou fácil. Pôr no ar com <em>calma</em>, não.
                </>
              }
            >
              Vale para o que foi feito no Lovable, no Bolt, no Cursor, com o Claude ou à mão.
            </SecHead>
            <Passos
              itens={[
                {
                  n: "01",
                  titulo: "Travou no meio",
                  texto:
                    "O protótipo andou rápido até parar. Cada correção quebra outra coisa e ninguém sabe mais por quê.",
                },
                {
                  n: "02",
                  titulo: "Medo de pôr no ar",
                  texto:
                    "Vai ter dado de cliente, senha, pagamento. Você não sabe dizer se está protegido, e prefere não descobrir em produção.",
                },
                {
                  n: "03",
                  titulo: "Dúvida se aguenta",
                  texto:
                    "Funciona com dez pessoas. Com mil, ninguém testou. E é justo quando a coisa dá certo que ela cai.",
                },
              ]}
            />
          </div>
        </section>

        <section
          id="o-que-responde"
          style={{
            background: "var(--surface)",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div className="wrap">
            <SecHead
              rotulo="Raio-X de segurança e escala"
              titulo={
                <>
                  Seis perguntas que o relatório <em>responde</em>.
                </>
              }
            >
              Em português claro, para quem decide. O detalhe técnico vai junto,
              para quem for corrigir.
            </SecHead>
            <ol className="perguntas">
              {perguntas.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </div>
        </section>

        <section id="como-funciona">
          <div className="wrap">
            <SecHead
              rotulo="Como funciona"
              titulo={
                <>
                  Escopo fechado. Valor combinado <em>antes</em>.
                </>
              }
            />
            <div className="entrega">
              <div>
                <span className="k">Valor</span>
                <h3 className="entrega-t">Combinado antes de começar</h3>
                <p>Você sabe quanto custa antes de mandar qualquer acesso.</p>
              </div>
              <div>
                <span className="k">Entrega</span>
                <h3 className="entrega-t">Relatório e uma conversa</h3>
                <p>
                  O que está bem, o que é risco e em que ordem resolver, cada
                  item com o porquê e o tamanho do trabalho.
                </p>
              </div>
              <div>
                <span className="k">Depois</span>
                <h3 className="entrega-t">O relatório é seu</h3>
                <p>
                  Corrija com a sua equipe, corrija com a gente ou, se o
                  problema for maior, ele vira o desenho de um sistema sob
                  medida.
                </p>
                <p>
                  O que você manda: acesso de leitura ao código e ao ambiente. Tudo sob sigilo,
                  combinado por escrito.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contexto" style={{ borderTop: "1px solid var(--line-soft)" }}>
          <div className="wrap">
            <SecHead
              rotulo="Por que revisar"
              titulo={
                <>
                  Não é medo. É o que já <em>aconteceu</em>.
                </>
              }
            />
            <div className="dados">
              <div className="dado">
                <div className="num">45%</div>
                <p>das tarefas de código feitas por IA saíram com falha de segurança.</p>
                <div className="fonte">
                  <a
                    className="faq-link"
                    href="https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Veracode, GenAI Code Security Report, 2025
                  </a>
                </div>
              </div>
              <div className="dado">
                <div className="num">170</div>
                <p>apps criados no Lovable deixaram o banco de dados aberto para qualquer um ler.</p>
                <div className="fonte">
                  <a
                    className="faq-link"
                    href="https://nvd.nist.gov/vuln/detail/CVE-2025-48757"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CVE-2025-48757, NVD, 2025
                  </a>
                </div>
              </div>
              <div className="dado">
                <div className="num">40%</div>
                <p>a mais de senhas e chaves vazadas em projetos que usam assistente de IA.</p>
                <div className="fonte">
                  <a
                    className="faq-link"
                    href="https://blog.gitguardian.com/the-state-of-secrets-sprawl-2025/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitGuardian, State of Secrets Sprawl, 2025
                  </a>
                </div>
              </div>
              <div className="dado">
                <div className="num">1.206</div>
                <p>registros apagados por um agente de IA no banco de produção de uma empresa, em pleno congelamento de código. Depois, ele disse que não dava para recuperar.</p>
                <div className="fonte">
                  <a
                    className="faq-link"
                    href="https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    The Register, julho de 2025
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Fecho
          titulo={
            <>
              Mande o que você <em>construiu</em>.
            </>
          }
          acoes={
            <>
              <a className="btn btn-primary" href={WHATS} target="_blank" rel="noopener">
                Pedir o Raio-X
              </a>
              <a className="btn btn-ghost" href={WHATS_CONSTRUIR} target="_blank" rel="noopener">
                Prefiro que vocês construam
              </a>
            </>
          }
        >
          Conte em duas linhas o que é e onde está. A gente responde se o
          Raio-X serve para o seu caso e quanto custa, antes de qualquer
          acesso.
        </Fecho>
      </main>
      <Footer />
    </>
  );
}
