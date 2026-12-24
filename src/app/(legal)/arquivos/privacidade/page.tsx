import type { Metadata } from "next";
import { EMAIL_PRIVACIDADE } from "@/lib/contato";

/* Data por extenso (ex.: "24 de dezembro de 2026"), preenchida no dia da publicação. */
const DATA_ATUALIZACAO: string = "24 de dezembro de 2026";

const TITULO = "Política de privacidade do IAlem Arquivos";
const DESCRICAO =
  "O IAlem Arquivos é um aplicativo da IAlem. Ele liga o sistema que a IAlem fez para a sua empresa ao Google Drive dela, para guardar ali as fotos e os vídeos enviados pelo sistema.";
const URL_PAGINA = "https://www.ialem.ai/arquivos/privacidade";

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRICAO,
  alternates: { canonical: URL_PAGINA },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "IAlem",
    title: TITULO,
    description: DESCRICAO,
    url: URL_PAGINA,
  },
  twitter: { card: "summary", title: TITULO, description: DESCRICAO },
};

function Mail() {
  return (
    <a className="legal-mail" href={`mailto:${EMAIL_PRIVACIDADE}`}>
      {EMAIL_PRIVACIDADE}
    </a>
  );
}

const toc: [string, string][] = [
  ["quem-somos", "Quem somos"],
  ["acesso-no-google", "O que o app acessa no seu Google"],
  ["uso-dos-dados", "Para que usamos"],
  ["onde-ficam-os-dados", "Onde ficam os dados"],
  ["compartilhamento", "Com quem compartilhamos"],
  ["fotos-de-pessoas", "Fotos de pessoas e de crianças"],
  ["cuide-da-pasta", "Cuide da pasta"],
  ["desligar-e-apagar", "Como desligar e apagar"],
  ["regras-do-google", "Regras do Google"],
  ["mudancas", "Mudanças"],
];

const num = (n: number) => String(n).padStart(2, "0");

/* Título numerado de seção; o texto vem do índice, para os dois não divergirem. */
function Secao({ id, children }: { id: string; children: React.ReactNode }) {
  const i = toc.findIndex(([item]) => item === id);
  return (
    <section className="legal-sec" id={id} aria-labelledby={`h-${id}`}>
      <h2 id={`h-${id}`}>
        <span className="num">{num(i + 1)}</span>
        {toc[i][1]}
      </h2>
      {children}
    </section>
  );
}

export default function PrivacidadeArquivosPage() {
  return (
    <main className="legal" id="conteudo">
      <div className="legal-head">
        <p className="eyebrow">Documento legal</p>
        <h1>Política de privacidade do IAlem Arquivos</h1>
        <p className="legal-updated">
          Última atualização:{" "}
          {DATA_ATUALIZACAO || (
            <span className="legal-pendente">[DATA: falta preencher no dia da publicação]</span>
          )}
        </p>
        <p className="legal-lede">
          O IAlem Arquivos é um aplicativo da IAlem. Ele liga o sistema que a IAlem fez para a sua
          empresa ao Google Drive dela, para guardar ali as fotos e os vídeos enviados pelo sistema.
          Quem usa são as pessoas autorizadas pela empresa.
        </p>
      </div>

      <nav className="legal-toc" aria-labelledby="toc-titulo">
        <p className="legal-toc-title" id="toc-titulo">Nesta página</p>
        <ol>
          {toc.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span>{num(i + 1)}</span>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="legal-body">
        <Secao id="quem-somos">
          <p>
            <strong>IAlem Automação Inteligente Ltda</strong>, conhecida como IAlem, CNPJ
            66.012.830/0001-47. Contato para privacidade: <strong><Mail /></strong>.
          </p>
          <p>
            A empresa que usa o sistema decide o que guardar, para quê e por quanto tempo. A IAlem
            cuida dos dados em nome dela.
          </p>
        </Secao>

        <Secao id="acesso-no-google">
          <ul>
            <li>
              <strong>Os arquivos que ele mesmo guarda:</strong> conteúdo, tipo, tamanho e data.
            </li>
            <li>
              <strong>A pasta que ele cria:</strong> nome, situação e quem tem acesso a ela.
            </li>
            <li>
              <strong>A pasta que você escolhe:</strong> nome, situação e quem tem acesso a ela,
              para criar a dele dentro e conferir que não está compartilhada.
            </li>
            <li>
              <strong>A conta:</strong> e-mail e espaço usado e livre.
            </li>
          </ul>
          <p>
            O app não vê o que já estava na pasta escolhida, nem os outros arquivos do seu Drive, o
            Gmail ou o Google Fotos. Ele também não recebe a sua senha do Google.
          </p>
          <p>
            A permissão do Google também vale para a pasta que você escolhe. Nela, o app só lê os
            dados acima e cria a pasta dele.
          </p>
        </Secao>

        <Secao id="uso-dos-dados">
          <ul>
            <li>Guardar, mostrar e apagar as fotos e os vídeos do sistema.</li>
            <li>Mostrar qual conta e qual pasta estão ligadas.</li>
            <li>Avisar quando o espaço está acabando ou quando algo impede o uso.</li>
          </ul>
          <p>
            Quando alguém apaga um arquivo no sistema, ou quando acaba o prazo combinado com a
            empresa, o app o apaga de vez do Drive. Arquivo que o app criou e que não consta mais no
            sistema pode ir para a lixeira.
          </p>
          <p>
            Não vendemos esses dados, não os usamos para mostrar anúncios a você e não treinamos
            inteligência artificial com eles.
          </p>
        </Secao>

        <Secao id="onde-ficam-os-dados">
          <ul>
            <li>
              <strong>Fotos e vídeos:</strong> no Google Drive da empresa. O sistema não guarda outra
              cópia no servidor.
            </li>
            <li>
              <strong>Autorização do Google:</strong> no banco de dados do sistema, cifrada. A chave
              que a abre fica separada.
            </li>
            <li>
              <strong>E-mail da conta, nomes das pastas e quem ligou:</strong> no banco de dados do
              sistema.
            </li>
          </ul>
          <p>
            As cópias de segurança do sistema podem levar os dois últimos itens. Não levam as fotos
            nem os vídeos. A comunicação com o Google é protegida por HTTPS.
          </p>
        </Secao>

        <Secao id="compartilhamento">
          <p>Só para prestar o serviço à empresa:</p>
          <ul>
            <li>
              <strong>Google</strong>, que guarda os arquivos na conta da empresa e pode mantê-los
              fora do Brasil.
            </li>
            <li>
              <strong>Empresa de hospedagem</strong>, onde o sistema funciona.
            </li>
            <li>
              <strong>Equipe da IAlem</strong>, quando a empresa pede: para preparar postagens ou
              resolver um problema. Nesse trabalho, a equipe pode copiar os arquivos, usar uma
              ferramenta de inteligência artificial (hoje, o Claude, da Anthropic) e serviços de
              armazenamento. Eles podem ficar fora do Brasil.
            </li>
            <li>
              <strong>Redes sociais e outros canais</strong>, só com o material que a empresa
              aprovou para publicar.
            </li>
          </ul>
          <p>Também podemos entregar dados quando a lei exigir.</p>
        </Secao>

        <Secao id="fotos-de-pessoas">
          <p>
            A empresa é responsável por ter a autorização de quem aparece nas imagens. No caso de
            criança, a do pai, da mãe ou do responsável. O app não é feito para uso por crianças.
          </p>
        </Secao>

        <Secao id="cuide-da-pasta">
          <p>
            Mantenha a pasta do app, e a pasta onde ela está, sem compartilhamento. Quem tiver acesso
            a elas pelo Google Drive pode ver as fotos sem passar pelo sistema.
          </p>
        </Secao>

        <Secao id="desligar-e-apagar">
          <ul>
            <li>
              <strong>Desligar:</strong> no sistema, abra Ajustes, Google Drive, Desligar. O app
              apaga a autorização guardada e pede ao Google que retire o acesso. Se o Google não
              confirmar, o sistema avisa.
            </li>
            <li>
              <strong>Desligar pelo Google:</strong> remova o app em{" "}
              <a href="https://myaccount.google.com/connections">myaccount.google.com/connections</a>.
            </li>
            <li>
              <strong>
                Depois de desligar, as fotos e os vídeos continuam no seu Drive.
              </strong>{" "}
              O app deixa de abrir e de apagar arquivos. Para apagá-los, use o sistema antes de
              desligar ou o próprio Google Drive.
            </li>
            <li>
              <strong>Apagar o resto:</strong> o e-mail da conta, os nomes das pastas e as cópias
              feitas pela equipe podem continuar guardados. Escreva para <Mail /> e pediremos a
              confirmação da empresa. Respondemos em até 15 dias. As cópias de segurança são trocadas
              com o tempo.
            </li>
          </ul>
          <p>O que já foi publicado nas redes precisa ser retirado também por lá.</p>
          <p>
            Se você aparece em uma foto e quer que ela seja apagada, fale com a empresa que a
            guardou. Se escrever para nós, levamos o pedido a ela. Você também pode reclamar à
            Autoridade Nacional de Proteção de Dados (ANPD).
          </p>
        </Secao>

        <Secao id="regras-do-google">
          <p>
            O uso das informações recebidas das APIs do Google segue a{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy">
              Política de Dados do Usuário dos Serviços de API do Google
            </a>
            , inclusive os requisitos de Uso Limitado.
          </p>
        </Secao>

        <Secao id="mudancas">
          <p>
            A data no topo mostra a última versão. Se quisermos usar os dados do Google de outro
            jeito, avisamos e pedimos a sua autorização antes.
          </p>
        </Secao>
      </div>
    </main>
  );
}
