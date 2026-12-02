"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { WHATSAPP_IA } from "@/lib/contato";

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: string; type: "bot" | "cta"; text: string }>>([]);
  const [showCTA, setShowCTA] = useState(false);
  /* Depois que a pessoa fecha, o chat não reabre sozinho na mesma visita. */
  const fechadoPeloUsuario = useRef(false);
  /* Aberto pela rolagem (não por clique): recolhe se o hero voltar à tela. */
  const abertoSozinho = useRef(false);

  const fechar = useCallback(() => {
    fechadoPeloUsuario.current = true;
    abertoSozinho.current = false;
    setIsOpen(false);
    setMessages([]);
    setShowCTA(false);
  }, []);

  /* Esc fecha o chat (achado da T-005; ajustes-completa-t008.md, seção 3). */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, fechar]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Simulate bot response with typing
      const timer = setTimeout(() => {
        setMessages([
          {
            id: "1",
            type: "bot",
            text: "Oi! 👋 Somos a IAlem. Quer ver como a IA pode automatizar seu atendimento e operação?",
          },
        ]);

        const ctaTimer = setTimeout(() => {
          setShowCTA(true);
        }, 2500);

        return () => clearTimeout(ctaTimer);
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    const handleScroll = () => {
      /* Só abre sozinho depois que o hero saiu da tela: a 1440 o balão cobria
         "Por onde começar" (ajustes-completa-t008.md, seção 3). */
      const hero = document.getElementById("hero");
      const heroNaTela = !!hero && hero.getBoundingClientRect().bottom > 0;
      if (heroNaTela) {
        if (abertoSozinho.current && isOpen) {
          abertoSozinho.current = false;
          setIsOpen(false);
          setMessages([]);
          setShowCTA(false);
        }
        return;
      }

      const faqSection = document.getElementById("faq");
      if (!faqSection) return;
      if (fechadoPeloUsuario.current) return;

      const faqRect = faqSection.getBoundingClientRect();
      const faqBottom = faqRect.bottom;
      const windowHeight = window.innerHeight;

      // Open chat when user scrolls to the FAQ section (bottom of FAQ near top of viewport)
      if (faqBottom < windowHeight * 0.4 && !isOpen) {
        abertoSozinho.current = true;
        setIsOpen(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  const handleWhatsApp = () => {
    const text = "Oi! Vim pelo site e quero fazer um teste da IAlem na prática";
    const encodedText = encodeURIComponent(text);
    window.open(
      `${WHATSAPP_IA}?text=${encodedText}`,
      "_blank"
    );
  };

  return (
    <>
      {/* Botão flutuante */}
      <button
        onClick={() => {
          if (isOpen) return fechar();
          abertoSozinho.current = false;
          setIsOpen(true);
        }}
        className="floating-chat-btn"
        aria-label="Abrir chat com IAlem"
        title="Abrir chat"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      {/* Chat window */}
      {isOpen && (
        <div className="floating-chat-container">
          <div className="floating-chat-header">
            <div className="floating-chat-title">
              <img
                src="/brand/ialem-icon-gold.svg"
                alt="IAlem"
                className="floating-chat-avatar"
              />
              <div className="floating-chat-title-text">
                <span className="floating-chat-name">IAlem</span>
                <div className="floating-chat-status">
                  <div className="online-dot" />
                  <span>Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={fechar}
              className="floating-chat-close"
              aria-label="Fechar chat"
            >
              ✕
            </button>
          </div>

          <div className="floating-chat-content">
            {messages.map((msg) => (
              <div key={msg.id} className={`floating-chat-msg floating-chat-msg-${msg.type}`}>
                {msg.type === "bot" ? (
                  <div className="floating-chat-bubble">
                    <span className="typing-animation">{msg.text}</span>
                  </div>
                ) : null}
              </div>
            ))}

            {showCTA && (
              <div className="floating-chat-cta">
                <button onClick={handleWhatsApp} className="floating-chat-action">
                  Ver na prática
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
