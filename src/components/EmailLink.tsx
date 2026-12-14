"use client";

import type { MouseEvent, SyntheticEvent } from "react";

// O endereço não aparece na página nem no HTML: o link só ganha o mailto
// quando a pessoa passa o mouse, foca ou toca nele (menos e-mail de robô).
const USUARIO = "ialemautomacao";
const DOMINIO = "gmail.com";

function mailto() {
  return `mailto:${USUARIO}@${DOMINIO}`;
}

function prepara(e: SyntheticEvent<HTMLAnchorElement>) {
  e.currentTarget.href = mailto();
}

export default function EmailLink({ children }: { children: React.ReactNode }) {
  function abre(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.location.href = mailto();
  }

  return (
    <a
      href="#"
      onMouseEnter={prepara}
      onFocus={prepara}
      onTouchStart={prepara}
      onClick={abre}
    >
      {children}
    </a>
  );
}
