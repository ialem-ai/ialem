import { RevealItem } from "@/components/Reveal";
import { linkIA, MSG_DIAGNOSTICO } from "@/lib/contato";

const pairs = [
  {
    hoje: "Clientes esperam horas — ou dias — por respostas que poderiam ser instantâneas. No WhatsApp, no e-mail, no site.",
    ialem: "Responde na hora, a qualquer hora, inclusive à noite, no domingo e no feriado, na voz da sua marca. O agente resolve o que pode e passa para a pessoa certa da equipe quando precisa.",
  },
  {
    hoje: "Seu time repete as mesmas tarefas todo dia: confirmar agenda, enviar boleto, responder dúvidas básicas, copiar dados entre sistemas.",
    ialem: "Automação inteligente dos fluxos repetitivos. Seu time foca no que exige criatividade e decisão — o resto roda sozinho.",
  },
  {
    hoje: "Leads chegam fora do horário, esfriam esperando resposta, e o time comercial perde tempo com contatos que não convertem.",
    ialem: "Qualificação automática na porta. O agente responde na hora, filtra quem tem interesse real e entrega o lead pronto para fechar.",
  },
  {
    hoje: "Depois da venda, o cliente some. Ninguém tem tempo de acompanhar satisfação, recompra ou renovação.",
    ialem: "Relacionamento contínuo e natural — NPS, follow-up de recompra, renovação — sem parecer robô.",
  },
  {
    hoje: "Informação espalhada entre CRM, planilha, WhatsApp e e-mail. Cada atendente recomeça do zero.",
    ialem: "Agente integrado aos seus sistemas, com memória do histórico completo do cliente desde o primeiro contato.",
  },
];

export default function Solution() {
  return (
    <section id="solucao">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Degrau 01 · Agente de IA</span>
          <h2>
            Atendimento de qualidade.<br />
            Processos eficientes.<br />
            Muito mais <em>resultados</em>.
          </h2>
          <p>
            Atendimento lento, tarefas repetitivas, leads perdidos — não é falta de vontade do time,
            é falta de escala. A IAlem resolve isso.
          </p>
        </div>

        {/* Quadro único: uma entrada só, para o quadro inteiro */}
        <RevealItem className="pairs quadro">
          {pairs.map((p, i) => (
            <div key={i} className="pair">
              <div className="pair-cell pair-l hoje">
                <span className="tag">Hoje</span>
                <div className="pair-txt">{p.hoje}</div>
              </div>
              <div className="pair-arrow" aria-hidden="true">→</div>
              <div className="pair-cell destrava">
                <span className="tag">Com a IAlem</span>
                <div className="pair-txt">{p.ialem}</div>
              </div>
            </div>
          ))}
        </RevealItem>

        {/* Prova do degrau 1 (ajustes-completa-t013.md, seção 7) */}
        <div className="prova">
          <div>
            <div className="num">953</div>
            <p className="num-l">pacientes tiveram resposta no WhatsApp com a clínica fechada. Só em novembro.</p>
          </div>
          <div>
            <span className="eyebrow">Na prática</span>
            <h3>Na COS, quem decide quando a IA responde é a clínica.</h3>
            <p>
              A COS é uma rede de clínicas odontológicas com quatro unidades. Por escolha da clínica,
              a IA assume o WhatsApp à noite, no domingo e no feriado: responde na hora, só com as
              informações que a clínica autorizou, e deixa registrado o que a equipe precisa para
              confirmar o horário no dia seguinte.
            </p>
          </div>
        </div>

        <div className="section-cta">
          <a href={linkIA(MSG_DIAGNOSTICO)} target="_blank" className="btn btn-ghost btn-sm">
            Quero isso na minha empresa →
          </a>
        </div>
      </div>
    </section>
  );
}
