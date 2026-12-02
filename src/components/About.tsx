import { RevealItem } from "@/components/Reveal";
import { ListaNumerada, CasoFaixa } from "@/components/Pagina";

/* "O estúdio" da versão completa sobre o componente Sobre original (.about-grid, .about-h2,
   .about-lede). Textos: home-completa.md, seção 3, e ajustes-completa-t008.md, T1 e T2. */
export default function About() {
  return (
    <section id="estudio" className="estudio">
      <span id="sobre" aria-hidden="true" />
      <span id="alem" aria-hidden="true" />
      <div className="wrap">
        <RevealItem className="about-grid">
          <div className="about-eyebrow-col">
            <span className="eyebrow">O estúdio</span>
          </div>
          <div className="about-copy">
            <h2 className="about-h2">
              Escrever o código ficou fácil. Difícil é acertar o que construir e manter de <em>pé</em>.
            </h2>
            <p className="about-lede">
              Na IAlem, a IA escreve o código. A gente decide o que vale construir, confere antes de
              ir ao ar e <em>responde</em> pelo que entregou.
            </p>
            <ListaNumerada
              itens={[
                {
                  n: "01",
                  titulo: "Entender antes de construir",
                  texto:
                    "Projeto de IA costuma falhar antes do código, no problema mal entendido. A gente começa pelo mapa: como a operação funciona hoje e que meta o projeto tem que mover.",
                },
                {
                  n: "02",
                  titulo: "Pôr no ar com segurança",
                  texto:
                    "Nada é dado como pronto sem prova de que funciona: dado conferido, acesso protegido, teste passando. Você recebe um sistema em que dá para confiar, não um protótipo bonito.",
                },
                {
                  n: "03",
                  titulo: "Manter de pé",
                  texto:
                    "Backup diário, certificado em dia e vigilância automática: se algo sai do normal, o sistema tenta se recuperar sozinho e avisa a equipe. A gente responde por ele.",
                },
                {
                  n: "04",
                  titulo: "Conhecer o negócio",
                  texto:
                    "Cobrança, conciliação, inadimplência, funil. A IA amplifica quem sabe o que está fazendo; para quem não sabe, amplifica o risco.",
                },
              ]}
            />
            <p className="estudio-pe">
              <b>O mesmo time do diagnóstico à operação.</b> Sem repassar para um suporte que não conhece a
              sua operação.
            </p>
          </div>
        </RevealItem>
        <CasoFaixa />
      </div>
    </section>
  );
}
