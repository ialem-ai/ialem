import type { Metadata } from "next";
import { EMAIL_PRIVACIDADE } from "@/lib/contato";

const TITULO = "IAlem Arquivos";
const DESCRICAO =
  "O IAlem Arquivos liga o sistema feito pela IAlem ao Google Drive da sua empresa.";
const URL_PAGINA = "https://www.ialem.ai/arquivos";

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

/* Os links para páginas do site são <a> de propósito: endereço igual ao cadastrado no Google e
   carga completa da página, sem levar o Pixel da home junto. */
export default function ArquivosPage() {
  return (
    <main className="legal" id="conteudo">
      <div className="legal-head">
        <h1>IAlem Arquivos</h1>
        <p className="legal-lede">
          O IAlem Arquivos liga o sistema feito pela IAlem ao Google Drive da sua empresa. As fotos e
          os vídeos enviados pelo sistema ficam guardados na conta da própria empresa.
        </p>
      </div>

      <div className="legal-body">
        <section className="legal-sec" id="como-funciona" aria-labelledby="h-como-funciona">
          <h2 id="h-como-funciona">Como funciona</h2>
          <ol>
            <li>A pessoa autorizada entra em Ajustes, Google Drive, e escolhe uma pasta.</li>
            <li>O app cria a pasta dele dentro da escolhida.</li>
            <li>O sistema passa a guardar, mostrar e apagar ali os arquivos dele.</li>
          </ol>
          <p>
            <strong>O que pedimos ao Google:</strong> permissão para os arquivos que o app cria e
            para a pasta que você escolhe. O app também mostra o e-mail da conta e o espaço
            disponível. Ele não vê os seus outros arquivos.
          </p>
          <p>
            Para usar, é preciso ser cliente da IAlem. Dúvidas:{" "}
            <a className="legal-mail" href={`mailto:${EMAIL_PRIVACIDADE}`}>
              {EMAIL_PRIVACIDADE}
            </a>
            .
          </p>
          <p className="legal-policy">
            <a href="https://www.ialem.ai/arquivos/privacidade">
              Política de privacidade do IAlem Arquivos
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
