import { RevealItem } from "@/components/Reveal";
import { WHATSAPP_IA } from "@/lib/contato";

/* Ícones locais (public/images/ic-*.svg). O cdn.brandfetch.io estava bloqueado e quebrava os
   logos também na produção (T-009); sem ícone local, fica o nome em texto. */
const integrations: { name: string; icon: string | null; cta?: boolean }[] = [
  { name: "WhatsApp", icon: "/images/ic-whatsapp.svg" },
  { name: "HubSpot", icon: "/images/ic-hubspot.svg" },
  { name: "Salesforce", icon: "/images/ic-salesforce.svg" },
  { name: "RD Station", icon: "/images/ic-rdstation.svg" },
  { name: "Pipedrive", icon: "/images/ic-pipedrive.svg" },
  { name: "Zapier", icon: null },
  { name: "Make", icon: null },
  { name: "E muito mais", icon: null, cta: true },
];

export default function Integrations() {
  return (
    <section
      id="integracoes"
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--line)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="wrap">
        <div className="integrations">
          <div className="int-left">
            <span className="eyebrow" style={{ marginBottom: 18 }}>
              Integrações
            </span>
            <h3>
              Sem trocar nada.<br /><em>A IAlem se integra e automatiza seus sistemas.</em>
            </h3>
            <p>
              WhatsApp, CRMs, ERPs, planilhas, APIs. A IAlem se integra às ferramentas que sua
              operação já usa — sem migração, sem dor de cabeça.
            </p>
            <p className="int-note">
              * Integrações via API. Consulte disponibilidade no diagnóstico.
            </p>
          </div>
          <div className="int-grid">
            {integrations.map((t, i) =>
              !t.cta ? (
                <RevealItem key={t.name} delay={i * 0.08} className="int">
                  {t.icon && (
                    <span className="int-logo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={t.icon} alt="" width={28} height={28} />
                    </span>
                  )}
                  <span className="int-name">{t.name}</span>
                </RevealItem>
              ) : (
                <RevealItem key={t.name} delay={i * 0.08}>
                  <a
                    className="int int-cta"
                    href={`${WHATSAPP_IA}?text=Oi!%20Estou%20interessado%20na%20IAlem%20e%20gostaria%20de%20saber%20se%20integra%20com%20meus%20sistemas`}
                    target="_blank"
                  >
                    <span className="int-logo">
                      <span style={{ fontSize: 22, color: "var(--gold)" }}>+</span>
                    </span>
                    <span className="int-name">{t.name}</span>
                  </a>
                </RevealItem>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
