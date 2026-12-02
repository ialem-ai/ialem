import { linkIA, linkProjetos, MSG_TESTE, MSG_DIAGNOSTICO } from "@/lib/contato";

/* Fecho da home: o .cta-big sem foto, com o brilho dourado de cima, igual aos fechos internos
   (ajustes-completa-t013.md, seção 3). Texto da versão completa (home-completa.md, seção 13). */
export default function CTA() {
  return (
    <section id="cta" style={{ padding: "60px 0 120px" }}>
      <div className="wrap">
        <div className="cta-big">
          <span className="eyebrow">Próximo passo</span>
          <h2>
            Conte o que está <em>travando</em>.
          </h2>
          <p>
            Pode ser um atendimento que não dá conta, uma operação espalhada em cinco ferramentas ou
            um projeto feito com IA que você não tem coragem de pôr no ar. Diagnóstico gratuito de 30
            minutos com um especialista.
          </p>
          <div className="cta-buttons">
            <a href={linkIA(MSG_TESTE)} target="_blank" className="btn btn-primary">
              Testar o agente agora
            </a>
            <a href={linkProjetos(MSG_DIAGNOSTICO)} target="_blank" className="btn btn-ghost">
              Agendar diagnóstico
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
