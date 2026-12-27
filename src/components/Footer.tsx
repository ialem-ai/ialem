import Link from "next/link";
import IAlemLogo from "./IAlemLogo";
import EmailLink from "./EmailLink";
import { linkIA, MSG_DIAGNOSTICO } from "@/lib/contato";

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div style={{ color: "var(--gold)", marginBottom: 4 }}>
            <IAlemLogo height={22} />
          </div>
          <p className="footer-tag">
            Leve seu negócio <em>além</em>.
          </p>
        </div>
        <div>
          <h4>O que fazemos</h4>
          <ul>
            <li><Link href="/#solucao">Agentes de IA</Link></li>
            <li><Link href="/sistemas">Sistema sob medida</Link></li>
            <li><Link href="/segunda-opiniao">Segunda opinião</Link></li>
          </ul>
        </div>
        <div>
          <h4>Empresa</h4>
          <ul>
            <li><Link href="/#sobre">Sobre</Link></li>
            <li><Link href="/casos/atelie-do-brincar">Caso Ateliê do Brincar</Link></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Carreiras</a></li>
          </ul>
        </div>
        <div>
          <h4>Contato</h4>
          <ul>
            <li><EmailLink>E-mail</EmailLink></li>
            <li><a href={linkIA(MSG_DIAGNOSTICO)} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href="https://www.linkedin.com/company/ialem-ai" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 IAlem · Automação Inteligente</span>
        <nav className="footer-legal" aria-label="Documentos legais">
          <Link href="/privacidade">Política de privacidade</Link>
          <Link href="/exclusao-de-dados">Exclusão de dados</Link>
        </nav>
        <span>CNPJ 66.012.830/0001-47 · Brasil</span>
      </div>
    </footer>
  );
}
