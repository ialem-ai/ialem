import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Abertura, CasoFaixa, Fecho, ListaNumerada, Passos, SecHead } from "@/components/Pagina";
import { FaqLista } from "@/components/FAQ";
import { linkProjetos, MSG_DIAGNOSTICO } from "@/lib/contato";

const TITULO = "Sistema sob medida";
const DESCRICAO =
  "Agenda num sistema, funil em outro, financeiro na planilha. A IAlem junta o que está espalhado num sistema seu: desenha, constrói, põe no ar e opera junto.";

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
  alternates: { canonical: "/sistemas" },
};

const WHATS_DIAGNOSTICO = linkProjetos(MSG_DIAGNOSTICO);

const perguntasComeco = [
  {
    q: "Preciso trocar o sistema que já uso?",
    a: "Não. O que já funciona continua; a gente faz ele conversar com o resto.",
  },
  {
    q: "Quanto custa?",
    a: "Depende do que entra primeiro. Você recebe a proposta por escrito, com o investimento de cada parte, antes de qualquer começo.",
  },
];

const pares = [
  [
    "O dono pergunta no grupo quanto entrou hoje e espera alguém abrir três planilhas.",
    "Um painel com receita, custo e funil, conferido com o sistema da empresa. No computador, no celular e na TV.",
  ],
  [
    "O boleto é pago, mas alguém precisa dar baixa à mão, um por um.",
    "A baixa acontece sozinha, todo dia, direto do banco, sem ninguém digitar nada.",
  ],
  [
    "O anúncio traz contato, mas ninguém sabe qual anúncio virou venda.",
    "Gasto de anúncio cruzado com o funil: quanto custou cada visita e cada venda, anúncio por anúncio.",
  ],
  [
    "Trocar o sistema antigo dá medo: anos de dado e uma equipe inteira acostumada.",
    "O sistema antigo fica. A gente faz ele conversar com o resto.",
  ],
];

export default function SistemasPage() {
  return (
    <>
      <Navbar />
      <main className="pagina">
        <Abertura
          rotulo="Sistema sob medida"
          titulo={
            <>
              Junte o que está espalhado num sistema <em>seu</em>.
            </>
          }
          acoes={
            <>
              <a className="btn btn-primary" href={WHATS_DIAGNOSTICO} target="_blank" rel="noopener">
                Agendar diagnóstico
              </a>
              <Link className="btn btn-ghost" href="/casos/atelie-do-brincar">
                Ver o caso do Ateliê
              </Link>
            </>
          }
        >
          Agenda num sistema, funil em outro, financeiro na planilha, a
          conversa espalhada no celular de cada um. Cada peça funciona sozinha;
          juntas, ninguém sabe dizer quanto entrou hoje. A gente desenha,
          constrói e opera um sistema que liga tudo isso.
        </Abertura>

        <section id="colcha">
          <div className="wrap">
            <SecHead
              rotulo="A colcha de retalhos"
              titulo={
                <>
                  Cada ferramenta resolve um pedaço. Ninguém enxerga o{" "}
                  <em>todo</em>.
                </>
              }
            >
              É a mesma dor em negócios bem diferentes. Numa empresa com várias
              unidades: agenda num sistema, funil em outro, financeiro em
              planilhas, a conversa espalhada no celular de cada um. Muda o
              setor, a colcha é igual.
            </SecHead>
            <div className="numbers-image colcha-imagem">
              <img
                src="/images/sistemas-colcha.webp"
                alt="Planilha, celular, boletos e agenda soltos sobre uma mesa, sem nada ligando um ao outro"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="pairs">
              {pares.map(([hoje, com]) => (
                <div className="pair" key={hoje}>
                  <div className="pair-cell hoje">
                    <span className="tag">Hoje</span>
                    <div className="pair-txt">{hoje}</div>
                  </div>
                  <div className="pair-arrow" aria-hidden="true">→</div>
                  <div className="pair-cell destrava">
                    <span className="tag">Com o sistema</span>
                    <div className="pair-txt">{com}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="o-que-muda"
          style={{
            background: "var(--surface)",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div className="wrap">
            <SecHead
              rotulo="O que muda para o dono"
              titulo={
                <>
                  Menos ferramenta para abrir. Mais <em>resposta</em> na mão.
                </>
              }
            />
            <ListaNumerada col3
              itens={[
                {
                  n: "01",
                  titulo: "Não troque o seu sistema",
                  texto:
                    "O que já funciona continua. A gente mapeia o sistema que a empresa usa há anos e faz ele falar com o WhatsApp, o banco e os anúncios.",
                },
                {
                  n: "02",
                  titulo: "Ponta a ponta medido",
                  texto:
                    "Anúncio, conversa, venda e recebimento no mesmo painel. Você vê onde o dinheiro entra e onde ele escapa.",
                },
                {
                  n: "03",
                  titulo: "O mesmo time do começo ao fim",
                  texto:
                    "Quem desenha é quem constrói e opera depois. Você não repete a história para três fornecedores.",
                },
              ]}
            />
          </div>
        </section>

        <section id="como">
          <div className="wrap">
            <SecHead
              rotulo="Como o estúdio entrega"
              titulo={
                <>
                  Antes, durante e <em>depois</em> do código.
                </>
              }
            >
              Qualquer assinatura de IA escreve código. O trabalho que faz um
              sistema funcionar está em volta dele.
            </SecHead>
            <Passos
              itens={[
                {
                  n: "01",
                  titulo: "Antes: entender",
                  texto:
                    "Como a operação funciona hoje, onde trava e que meta de negócio o projeto tem que mover. Só depois disso, a primeira linha.",
                },
                {
                  n: "02",
                  titulo: "Durante: construir em partes",
                  texto:
                    "Cada parte vai ao ar e passa a ser usada antes da próxima começar. Você vê funcionando, não um cronograma de seis meses.",
                },
                {
                  n: "03",
                  titulo: "Depois: operar",
                  texto:
                    "Backup diário, certificado em dia, alerta quando algo sai do normal e os seus dados num servidor só seu. A gente responde pelo sistema.",
                },
              ]}
            />
            <CasoFaixa />
          </div>
        </section>

        <section id="para-quem" style={{ borderTop: "1px solid var(--line-soft)" }}>
          <div className="wrap">
            <SecHead
              rotulo="Quando faz sentido"
              titulo={
                <>
                  Sinais de que é <em>hora</em>.
                </>
              }
            />
            <div className="serve">
              <div className="sim">
                <h3>É hora se</h3>
                <ul>
                  <li>A operação já roda e cresce com atrito, presa entre ferramentas que não se falam.</li>
                  <li>Alguém da empresa decide junto e conhece o dia a dia.</li>
                  <li>Você quer um sistema que continue de pé daqui a dois anos, com um time operando.</li>
                </ul>
              </div>
              <div className="sim">
                <h3>Ainda não? Começamos por aqui</h3>
                <ul>
                  <li>Precisa de algo no ar já: começamos pelo agente de IA, e o sistema cresce a partir dele.</li>
                  <li>Já tem um sistema feito com IA que travou: a <Link className="faq-link" href="/segunda-opiniao">segunda opinião</Link> mostra o caminho.</li>
                  <li>Ainda não sabe por onde começar: o diagnóstico desenha o primeiro passo.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="como-comeca">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">Como começa</span>
              <h2>
                Do primeiro contato à <em>proposta</em>.
              </h2>
              <p>
                Uma conversa de 30 minutos com um especialista, sem custo. Depois você recebe uma
                proposta por escrito, com o que entra primeiro e o investimento. Nada começa antes
                disso combinado.
              </p>
            </div>
            <FaqLista itens={perguntasComeco} />
          </div>
        </section>

        <Fecho
          titulo={
            <>
              Conte como a sua operação funciona <em>hoje</em>.
            </>
          }
          acoes={
            <a className="btn btn-primary" href={WHATS_DIAGNOSTICO} target="_blank" rel="noopener">
              Agendar diagnóstico
            </a>
          }
        >
          Diagnóstico gratuito de 30 minutos com um especialista. A gente volta
          com um desenho do sistema e o que dá para pôr no ar primeiro.
        </Fecho>
      </main>
      <Footer />
    </>
  );
}
