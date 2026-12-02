"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { RevealItem } from "@/components/Reveal";

export type Faq = { q: string; a: ReactNode };

const faqs: Faq[] = [
  {
    q: "Qual a diferença entre a IAlem e uma ferramenta de chatbot pronta?",
    a: "Ferramenta pronta você assina, configura sozinho e adapta o seu negócio ao que ela faz. A IAlem é um estúdio: a gente entende a sua operação, desenha o agente sob medida, integra aos seus sistemas e opera junto. Você fala com o time que conhece a sua operação, não com um suporte por ticket. Por isso não é R$ 500/mês: é um projeto com implantação personalizada.",
  },
  {
    q: "O agente vai saber responder sobre a minha empresa?",
    a: "Sim. Treinamos o agente com todas as informações da sua empresa — produtos, serviços, preços, políticas e tom de voz. Ele atua como um funcionário capacitado que conhece o negócio de ponta a ponta, fala como a sua marca e funciona dia e noite.",
  },
  {
    q: "Funciona com os sistemas que eu já uso?",
    a: "Sim. A IAlem se integra via API com CRMs (HubSpot, Pipedrive, RD Station, Salesforce), ERPs, planilhas e ferramentas de automação como Zapier e Make. Não precisa trocar nada — a gente encaixa no que você já tem.",
  },
  {
    q: "A IAlem substitui meu time de atendimento?",
    a: "Depende da sua operação. Se você tem um time, a IAlem assume o primeiro contato, triagem e follow-up — liberando seu time para fechar negócio. Se você não tem equipe dedicada, a IAlem pode conduzir o atendimento completo de ponta a ponta, do primeiro contato ao agendamento. Ela se adapta ao tamanho e à realidade da sua empresa.",
  },
  {
    q: "Funciona só para vendas?",
    a: "Não. A IAlem atua em qualquer ponto de contato: agendamento, confirmação, pós-venda, NPS, mensagens transacionais, cobranças, onboarding de clientes e comunicação interna entre equipes. Onde houver conversa, a IAlem pode operar.",
  },
  {
    q: "A IAlem faz só agente de IA?",
    a: (
      <>
        Não. O agente costuma ser a porta de entrada. Quando a operação está
        espalhada (agenda num sistema, funil em outro, financeiro na planilha),
        a gente desenha e constrói um sistema sob medida que liga tudo isso, e o opera em produção. Veja como em{" "}
        <Link className="faq-link" href="/sistemas">Sistema sob medida</Link>.
      </>
    ),
  },
  {
    q: "Já construí um sistema com IA e travei. Vocês ajudam?",
    a: (
      <>
        Ajudamos. O Raio-X de segurança e escala revisa o que você construiu e
        responde, em português claro, se é seguro pôr no ar e se aguenta
        crescer. Valor combinado antes, relatório na mão, e o relatório é seu. Detalhes em{" "}
        <Link className="faq-link" href="/segunda-opiniao">Segunda opinião</Link>.
      </>
    ),
  },
  {
    q: "Como é o acompanhamento depois que entra no ar?",
    a: "O sistema continua com a IAlem: backup diário, certificados em dia, alerta quando algo sai do normal e ajustes com base no uso real. E um canal direto para pedir o próximo passo.",
  },
  {
    q: "E se o agente não souber responder algo?",
    a: "Ele escala para o time humano. Toda conversa que sai do escopo vai direto pro seu atendente, com o contexto completo do que já foi tratado. Seu cliente nunca fica sem resposta — e seu time recebe a bola com todo o histórico.",
  },
  {
    q: "Quanto tempo leva para começar a operar?",
    a: "Depende da complexidade, mas a maioria das operações entra em produção entre 1 e 3 semanas. Isso inclui treinamento da IA, integração com seus sistemas e ajuste fino do tom de voz. No diagnóstico já apresentamos o cronograma.",
  },
  {
    q: "Tem custo de implantação?",
    a: "Sim, existe um investimento inicial que varia conforme a complexidade do fluxo — número de integrações, canais e regras de negócio. No diagnóstico gratuito já apresentamos o escopo completo com valores transparentes.",
  },
  {
    q: "Funciona no meu segmento?",
    a: "Se sua operação tem atendimento, qualificação ou agendamento, a IAlem funciona. Já operamos com concessionária, rede de clínicas e empresa de serviços, do WhatsApp ao financeiro. No diagnóstico, avaliamos as oportunidades do seu setor.",
  },
];

export function FaqLista({ itens }: { itens: Faq[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
        <div className="faq-list">
          {itens.map((f, i) => (
            <RevealItem key={i} delay={i * 0.06} className={`faq-item${openIdx === i ? " open" : ""}`}>
              <button
                className="faq-q"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                aria-expanded={openIdx === i}
              >
                <span>{f.q}</span>
                <span className="faq-icon">{openIdx === i ? "−" : "+"}</span>
              </button>
              <div className="faq-a" inert={openIdx !== i}>
                <p>{f.a}</p>
              </div>
            </RevealItem>
          ))}
        </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Perguntas frequentes</span>
          <h2>
            O que você precisa <em>saber</em>.
          </h2>
        </div>
        <FaqLista itens={faqs} />
      </div>
    </section>
  );
}
