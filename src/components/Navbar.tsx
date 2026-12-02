"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import IAlemLogo from "./IAlemLogo";
import { linkIA, linkProjetos, MSG_TESTE, MSG_DIAGNOSTICO, MSG_RAIOX } from "@/lib/contato";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/#estudio", label: "O estúdio" },
    { href: "/#solucao", label: "Agentes" },
    { href: "/sistemas", label: "Sistemas" },
    { href: "/segunda-opiniao", label: "Segunda opinião" },
    { href: "/casos/atelie-do-brincar", label: "Caso Ateliê" },
  ];
  const topo = pathname.startsWith("/segunda-opiniao")
    ? { href: linkProjetos(MSG_RAIOX), label: "Pedir o Raio-X" }
    : pathname === "/sistemas" || pathname.startsWith("/casos")
      ? { href: linkProjetos(MSG_DIAGNOSTICO), label: "Agendar diagnóstico" }
      : { href: linkIA(MSG_TESTE), label: "Testar na Prática" };
  const atual = (href: string) => (href === pathname ? "page" : undefined);

  return (
    <nav className={`top${scrolled ? " scrolled" : ""}`}>
      <Link href="/" className="logo" style={{ color: "var(--gold)" }} aria-label="IAlem, início">
        <IAlemLogo height={24} />
      </Link>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} aria-current={atual(l.href)}>{l.label}</Link>
          </li>
        ))}
      </ul>
      <button
        className="nav-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Menu"
      >
        {mobileOpen ? "✕" : "☰"}
      </button>
      <a href={topo.href} target="_blank" className="btn btn-primary btn-sm">
        {topo.label}
      </a>

      <div className={`nav-links-mobile${mobileOpen ? " open" : ""}`}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={atual(l.href)} onClick={() => setMobileOpen(false)}>
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
