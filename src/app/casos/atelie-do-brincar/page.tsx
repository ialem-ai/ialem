import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Abertura, Fecho, ListaNumerada, SecHead } from "@/components/Pagina";
import { TelaDupla, TelaLado } from "@/components/Tela";
import TelaAmpliavel, { TelaTvs } from "@/components/TelaAmpliavel";
import { linkProjetos, MSG_DIAGNOSTICO } from "@/lib/contato";

/* Caso Ateliê, v3 (T-013/T-014): docs/design/estudio/ajustes-completa-t013.md.
   Pares só onde há "Antes"; "Agora" sozinho vira texto com fio (.fios); telas em moldura
   (janela ou aparelho); depoimento sem cartão. Depoimento validado pela Ana (02/12/2026); página indexável. */
const TITULO = "Caso Ateliê do Brincar";
const DESCRICAO =
  "Como a IAlem virou a área de tecnologia e dados de uma empresa: do anúncio ao painel do dono, sem trocar o sistema antigo.";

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
  alternates: { canonical: "/casos/atelie-do-brincar" },
};

const WHATS_DIAGNOSTICO = linkProjetos(MSG_DIAGNOSTICO);

type Frente = { antes?: string; nome: string; agora: string; quem?: string };

type Grupo = {
  id: string;
  titulo: string;
  quem: string;
  frentes: Frente[];
};

const grupos: Grupo[] = [
  {
    id: "gestao",
    titulo: "Gestão e dinheiro",
    quem: "Para o sócio, a CEO e o administrativo",
    frentes: [
      {
        antes:
          "Os números da empresa saíam de uma planilha montada à mão. O painel que a direção queria ver nunca rodava.",
        nome: "Painel de gestão.",
        // REAL R1: atelie-ponte/CLAUDE.md (atualização a cada 15 min), conferido pelo designer em 01/12/2026
        agora:
          "Uma frase diz como a empresa está; cada turma mostra ocupação e ritmo da meta; entradas, saídas e renovações mês a mês. Os números saem do sistema antigo e se renovam sozinhos a cada 15 minutos.",
        quem: "No computador, no celular e na TV da sala da direção",
      },
      {
        antes:
          "Turma lotando, inadimplência subindo ou caixa ficando curto apareciam quando alguém percebia.",
        nome: "Alertas e caixa.",
        // REAL R2: atelie-ponte/docs/guia/escola.md (seis alertas), conferido pelo designer em 01/12/2026
        agora:
          "Seis alertas avisam antes, com limites que a direção ajusta. O caixa mostra como a semana fecha e marca o primeiro dia que ficaria negativo; o resumo do dia chega à direção.",
      },
      {
        antes: "Cada boleto pago era baixado à mão, um por um, olhando um relatório impresso.",
        nome: "Baixa de boletos.",
        agora: "O arquivo do banco entra e todos os boletos pagos são baixados de uma vez.",
        quem: "Administrativo",
      },
    ],
  },
  {
    id: "vendas",
    titulo: "Vendas e atendimento",
    quem: "Para a equipe de atendimento e para quem chega pelo anúncio",
    frentes: [
      {
        // "Antes" confirmado pelo Junior em 02/12/2026
        antes:
          "Anúncio, conversa no WhatsApp e matrícula ficavam em lugares diferentes. Dizer qual anúncio virava visita era palpite.",
        nome: "Marketing medido.",
        agora:
          "O custo de cada conversa vem da Meta e é cruzado com o funil: quanto custou cada visita e cada matrícula, por campanha e por anúncio.",
        quem: "A CEO acompanha toda semana, sem esperar relatório",
      },
      {
        nome: "Atendimento com IA no WhatsApp oficial.",
        agora:
          "Responde na hora, tira dúvidas, agenda e remarca visita e passa para a equipe quando é a vez dela. O contato já entra no funil.",
        quem: "Famílias interessadas",
      },
      {
        nome: "Funil e assistente no WhatsApp Web.",
        agora:
          "Cada família vira um cartão, da primeira mensagem à matrícula, com a próxima ação e a data; venceu, o cartão avisa. Ao lado da conversa, a equipe muda a etapa, agenda a visita e lê o resumo sem trocar de tela.",
        quem: "Equipe de atendimento",
      },
    ],
  },
  {
    id: "familia",
    titulo: "A experiência da família",
    quem: "Para quem vem conhecer o espaço e para quem já é do Ateliê",
    frentes: [
      {
        nome: "O filme da recepção, com o Ateliê ao vivo.",
        agora:
          "Quem vem conhecer o Ateliê é recebido por um filme sobre o espaço, a proposta e o dia a dia, com os ambientes ao vivo. A equipe comanda pelo celular: troca o conteúdo, pausa e escolhe uma ou mais câmeras para mostrar em tela cheia o ambiente que a família quer ver. A apresentação começa e para sozinha no horário programado.",
        quem: "Quem chega à recepção; a equipe, pelo celular",
      },
      {
        antes:
          "As famílias viam as câmeras pelo app do fabricante do gravador, com poucas conexões e acessos que se perdiam quando faltava energia.",
        nome: "App de câmeras com a marca do Ateliê.",
        agora:
          "Instala no Android e no iPhone, respeita o horário de cada perfil e encerra o acesso sozinho quando a criança sai. A imagem sai do servidor do próprio Ateliê; nada fica gravado no celular.",
        quem: "Famílias e equipe",
      },
      {
        nome: "Servidor próprio, que se vigia.",
        agora:
          "Câmeras, app e TV saem de um servidor do próprio Ateliê. Se algo cai, volta sozinho e avisa.",
      },
    ],
  },
];

/* Telas de cada grupo, depois dos pares e dos textos com fio (ajustes-completa-t013.md, 1.2 e 1.3) */
const SIZES_LARGA = "(max-width: 1040px) 100vw, 980px";

function Telas({ id }: { id: string }) {
  if (id === "gestao")
    return (
      <>
        <TelaAmpliavel
          src="/images/caso/caso-painel-computador.webp"
          width={1960}
          height={1334}
          sizes={SIZES_LARGA}
          rotulo="Ampliar o painel de gestão no computador"
          alt="Painel de gestão do Ateliê no computador: a frase “46 crianças no Ateliê. Matrículas no ritmo da meta” no topo e, abaixo, cada turma com ocupação de manhã e à tarde e o ritmo das matrículas, ao lado dos avisos."
          verInteira
        >
          Painel de gestão no computador: uma frase diz como a empresa está, e cada turma mostra
          ocupação e ritmo da meta. Números de exemplo.{" "}
        </TelaAmpliavel>
        <TelaLado
          forma="aparelho"
          src="/images/caso/caso-painel-celular.webp"
          width={750}
          height={1624}
          alt="O mesmo painel no celular: matrículas novas, 5 de 23 da meta, no ritmo; abaixo, a turma do Berçário com 10 crianças."
          titulo="No celular"
        >
          O mesmo painel, com a hora da última leitura no topo. A direção olha a empresa de onde
          estiver, sem pedir relatório a ninguém. Números de exemplo.
        </TelaLado>
      </>
    );
  if (id === "vendas")
    return (
      <>
        <TelaAmpliavel
          src="/images/caso/caso-funil.webp"
          width={1960}
          height={926}
          sizes={SIZES_LARGA}
          rotulo="Ampliar o funil comercial"
          alt="Funil comercial em quadro, com as etapas lead recebido, primeiro contato, visita agendada, visita realizada e em acompanhamento, e cartões com a próxima ação de cada família."
          verInteira
        >
          Funil comercial: cada família num cartão, com a próxima ação e a data. Nomes fictícios.{" "}
        </TelaAmpliavel>
        <TelaLado
          forma="janela"
          src="/images/caso/caso-assistente-whatsapp.webp"
          width={720}
          height={575}
          alt="Painel do assistente ao lado da conversa: etapa “Primeiro contato”, botões para mudar etapa e agendar visita, e a próxima ação “Ligar para marcar a visita”."
          titulo="Ao lado da conversa"
        >
          O assistente abre dentro do WhatsApp Web: etapa, próxima ação e o botão de agendar a visita,
          sem sair da conversa com a família. Nomes fictícios.
        </TelaLado>
      </>
    );
  return (
    <>
      <TelaDupla
        titulo="App de câmeras"
        telas={[
          {
            src: "/images/caso/caso-app-abertura.webp",
            alt: "Abertura do app Câmeras Ateliê no celular: o símbolo e o nome do Ateliê do Brincar e, no pé, “Desenvolvido por IAlem Automação Inteligente”.",
          },
          {
            src: "/images/caso/caso-app-vivo-v2.webp",
            alt: "A câmera Gramado 1 aberta no app, no celular: o gramado vazio diante do muro pintado, o botão “Marcar como favorita” e, abaixo, as câmeras para trocar, com Maternal 2 nas favoritas.",
          },
        ]}
      >
        A abertura, com a marca do Ateliê, e uma câmera ao vivo: a família marca as favoritas e
        abre num toque.
      </TelaDupla>
      <TelaTvs
        titulo="Na TV da recepção"
        verInteira="/images/caso/caso-tv-agora-v2.webp"
        tvs={[
          {
            src: "/images/caso/caso-tv-abertura-v2.webp",
            rotulo: "Ampliar a abertura do filme da recepção",
            alt: "Abertura do filme na TV da recepção: a logo do Ateliê do Brincar em destaque, a câmera do parquinho recortada em forma arredondada e, no canto de baixo, a câmera do refeitório interno.",
          },
          {
            src: "/images/caso/caso-tv-agora-v2.webp",
            rotulo: "Ampliar a cena Agora no Ateliê",
            alt: "Cena “Agora no Ateliê” na TV da recepção: as câmeras Gramado 1, Gramado 2, Refeitório externo e Parquinho 1 e, no canto, a do Refeitório interno, todas com os ambientes vazios.",
          },
        ]}
      >
        O filme abre com a marca do Ateliê e, entre uma cena e outra, mostra os ambientes ao vivo.{" "}
      </TelaTvs>
    </>
  );
}

function Par({ f }: { f: Frente }) {
  return (
    <div className="pair">
      <div className="pair-cell hoje pair-l">
        <span className="tag">Antes</span>
        <p className="pair-txt">{f.antes}</p>
      </div>
      <div className="pair-arrow" aria-hidden="true">
        →
      </div>
      <div className="pair-cell destrava">
        <span className="tag">Agora</span>
        <p className="pair-txt">
          <b>{f.nome}</b> {f.agora}
        </p>
        {f.quem && <span className="pair-quem">{f.quem}</span>}
      </div>
    </div>
  );
}

export default function CasoAteliePage() {
  return (
    <>
      <Navbar />
      <main className="pagina caso">
        <Abertura
          rotulo="Caso · Ateliê do Brincar"
          titulo={
            <>
              A empresa <em>inteira</em> conectada, sem trocar o sistema de gestão.
            </>
          }
          linha={
            <div className="meta-linha">
              <span>
                <b>Sistema antigo</b>mantido
              </span>
              <span>
                <b>Do anúncio</b>ao caixa
              </span>
            </div>
          }
        >
          O Ateliê do Brincar tem os mesmos sócios da IAlem, por isso as telas e as decisões ficam
          abertas aqui. O efeito em matrículas a gente mede e publica quando houver período para
          comparar.
        </Abertura>

        <section id="rotina">
          <div className="wrap">
            <SecHead
              rotulo="O que mudou na rotina"
              titulo={
                <>
                  Da planilha ao painel, sem trocar o <em>sistema</em>.
                </>
              }
            >
              Sem trocar o sistema que usa há anos, a empresa passou a ver os números no dia, a baixar
              os boletos de uma vez e a atender na hora quem chega pelo anúncio.
            </SecHead>

            {grupos.map((g) => {
              const pares = g.frentes.filter((f) => f.antes);
              const fios = g.frentes.filter((f) => !f.antes);
              return (
                <div className="grupo" key={g.id}>
                  <div className="grupo-head">
                    <h3>{g.titulo}</h3>
                    <p>{g.quem}</p>
                  </div>
                  <div className="pairs">
                    {pares.map((f) => (
                      <Par f={f} key={f.nome} />
                    ))}
                  </div>
                  {fios.length > 0 && (
                    <ul className="fios">
                      {fios.map((f) => (
                        <li key={f.nome}>
                          <span className="tag">Agora</span>
                          <p>
                            <b>{f.nome}</b> {f.agora}
                          </p>
                          {f.quem && <span className="quem">{f.quem}</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Telas id={g.id} />
                </div>
              );
            })}

            <p className="nota-telas">
              As telas desta página usam números de exemplo e nomes fictícios. Nenhuma imagem de
              criança ou conversa de atendimento real vai a público.
            </p>
          </div>
        </section>

        <section
          id="marca"
          style={{
            background: "var(--surface)",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div className="wrap">
            <SecHead
              rotulo="A marca do cliente"
              titulo={
                <>
                  A cara do Ateliê, com a <em>seriedade</em> de um sistema.
                </>
              }
            >
              Os sistemas são do Ateliê, não da IAlem: têm o logo, as cores e o jeito de falar da
              marca. Como a marca é infantil e os números pedem sobriedade, ela entra contida.
            </SecHead>
            <ListaNumerada
              col3
              itens={[
                {
                  n: "01",
                  titulo: "A marca aparece, o resto é sóbrio",
                  texto:
                    "Fundo claro, o violeta da marca nos números e títulos e o filete de oito cores do manual sob cada título. A cor de cada turma vem da paleta.",
                },
                {
                  n: "02",
                  titulo: "Alerta não usa cor da marca",
                  texto:
                    "O laranja e o magenta do Ateliê nunca viram sinal de problema. As cores de alerta são outras, para ninguém confundir a marca com um erro.",
                },
                {
                  n: "03",
                  titulo: "O tom do manual nos textos",
                  texto:
                    "“Estamos com 41 crianças”, não “Total de registros: 41”. “Servidor fora do ar, mostrando os números das 14:30”, não “Erro 503”.",
                },
              ]}
            />
            <p className="pe-marca">
              Para quem contrata, isso quer dizer um sistema que parece da sua empresa desde o primeiro
              dia, e uma equipe que usa sem estranhar.
            </p>
          </div>
        </section>

        <section id="depoimento">
          <div className="wrap">
            <SecHead
              rotulo="Quem usa"
              titulo={
                <>
                  O que mudou, nas palavras de quem <em>usa</em>.
                </>
              }
            />
            {/* Depoimento validado pela Ana em 02/12/2026 */}
            <figure className="testimonial-card">
              <div className="testimonial-top">
                <div className="testimonial-author">
                  <Image
                    className="testimonial-photo"
                    src="/images/ana-flavia.jpg"
                    alt="Ana Flávia"
                    width={72}
                    height={72}
                  />
                  <figcaption className="testimonial-author-meta">
                    <span className="testimonial-name">Ana Flávia</span>
                    <span className="testimonial-role">CEO · Ateliê do Brincar</span>
                  </figcaption>
                </div>
                <blockquote>
                  <p>
                    “Antes, os números da empresa estavam numa planilha e a cobrança dependia de alguém
                    dar baixa boleto por boleto. Hoje eu abro o celular e vejo como estamos, com a hora
                    da última atualização, e a baixa sai do arquivo do banco de uma vez. O sistema antigo
                    continua lá; a IAlem fez ele trabalhar para a gente, com a cara do Ateliê.”
                  </p>
                </blockquote>
              </div>
              <div className="testimonial-metric">Do anúncio ao caixa, num painel só</div>
            </figure>
          </div>
        </section>

        <Fecho
          titulo={
            <>
              A sua operação também está <em>espalhada</em>?
            </>
          }
          acoes={
            <>
              <a className="btn btn-primary" href={WHATS_DIAGNOSTICO} target="_blank" rel="noopener">
                Agendar diagnóstico
              </a>
              <Link className="btn btn-ghost" href="/sistemas">
                Ver o sistema sob medida
              </Link>
            </>
          }
        >
          Conte como ela funciona hoje. Diagnóstico gratuito de 30 minutos com um especialista, e você
          sai com o primeiro passo desenhado.
        </Fecho>
      </main>
      <Footer />
    </>
  );
}
