/* Destinos de WhatsApp do site. IA = agente que atende (teste, demo, chat). Projetos = diagnóstico, Raio-X,
   construir. Desde 20/12/2026 os dois vão para a linha da IA, (69) 99207-4081 (Junior: "Vamos trocar o telefone
   no site também"); a IA reconhece a origem pelo texto da mensagem, por isso as mensagens de projetos ficam. */
const NUMERO_IA = "5569992074081";
const NUMERO_PROJETOS = NUMERO_IA;

export const WHATSAPP_IA = `https://wa.me/${NUMERO_IA}`;
export const WHATSAPP_PROJETOS = `https://wa.me/${NUMERO_PROJETOS}`;

export const MSG_TESTE = "Oi! Vim pelo site e quero fazer um teste da IAlem na prática";
export const MSG_DIAGNOSTICO = "Oi! Quero agendar um diagnóstico gratuito para minha empresa";
export const MSG_RAIOX = "Oi! Quero saber do Raio-X de segurança e escala para o meu sistema";

export const linkIA = (msg: string) => `${WHATSAPP_IA}?text=${encodeURIComponent(msg)}`;
export const linkProjetos = (msg: string) => `${WHATSAPP_PROJETOS}?text=${encodeURIComponent(msg)}`;

/* E-mail de privacidade das páginas do app IAlem Arquivos; o mesmo endereço de /privacidade. */
export const EMAIL_PRIVACIDADE = "ialemautomacao@gmail.com";
