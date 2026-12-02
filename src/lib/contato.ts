/* Destinos de WhatsApp do site. IA = agente que atende (teste, demo, chat). Projetos = conversa com o Junior
   (diagnóstico, Raio-X, construir). */
const NUMERO_IA = "5569992074081";
// WhatsApp do Junior (02/12/2026); trocar pelo número comercial exclusivo quando existir (backlog)
const NUMERO_PROJETOS = "5569992710094";

export const WHATSAPP_IA = `https://wa.me/${NUMERO_IA}`;
export const WHATSAPP_PROJETOS = `https://wa.me/${NUMERO_PROJETOS}`;

export const MSG_TESTE = "Oi! Vim pelo site e quero fazer um teste da IAlem na prática";
export const MSG_DIAGNOSTICO = "Oi! Quero agendar um diagnóstico gratuito para minha empresa";
export const MSG_RAIOX = "Oi! Quero saber do Raio-X de segurança e escala para o meu sistema";

export const linkIA = (msg: string) => `${WHATSAPP_IA}?text=${encodeURIComponent(msg)}`;
export const linkProjetos = (msg: string) => `${WHATSAPP_PROJETOS}?text=${encodeURIComponent(msg)}`;
