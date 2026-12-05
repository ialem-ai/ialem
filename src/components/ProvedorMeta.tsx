import Image from "next/image";

/* Provedor de Tecnologia da Meta (T-017). Segue o carrossel do marketing de 05/12
   (marketing-ialem/pecas/2026-12-10-provedor-meta): selo dourado, rótulo em mono, título em
   Fraunces com "aprovou" em itálico dourado, as três coisas que a Meta conferiu e o recorte do
   painel. Sem logo da Meta nem do WhatsApp. */

const conferidos = ["Empresa verificada", "Sistema analisado", "Uso dos dados conferido"];

function Selo() {
  return (
    <svg className="provedor-selo" viewBox="0 0 220 220" fill="none" aria-hidden="true">
      <circle cx="110" cy="110" r="104" stroke="var(--gold)" strokeWidth="2" />
      <circle cx="110" cy="110" r="86" stroke="var(--gold-soft)" strokeWidth="1.5" strokeDasharray="3 9" />
      <circle cx="110" cy="110" r="68" fill="var(--surface)" stroke="var(--gold)" strokeWidth="2" />
      <path d="M80 112 L102 134 L142 88" stroke="var(--gold)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg className="provedor-check" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" stroke="var(--gold)" strokeWidth="1.5" />
      <path d="M12.5 20.5 L18 26 L28 14.5" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProvedorMeta() {
  return (
    <section className="provedor" aria-labelledby="provedor-meta-titulo">
      <div className="wrap provedor-grid">
        <div className="provedor-texto">
          <Selo />
          <span className="eyebrow">Provedor de Tecnologia da Meta</span>
          <h2 id="provedor-meta-titulo">
            A Meta analisou a IAlem. E <em>aprovou</em>.
          </h2>
          <p>A Meta é a empresa do WhatsApp, do Instagram e do Facebook.</p>
          <p>A IAlem pode ligar o WhatsApp da sua empresa na IA direto pela via oficial.</p>
        </div>

        <div className="provedor-prova">
          <span className="eyebrow">O que ela conferiu</span>
          <ul className="provedor-lista">
            {conferidos.map((item) => (
              <li key={item}>
                <Check />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <figure className="provedor-print">
            <Image
              src="/images/provedor/painel-meta.webp"
              width={960}
              height={346}
              sizes="(max-width: 980px) 100vw, 520px"
              alt="Painel da Meta de 04/12/2026: Parabéns! Agora você é um Provedor de Tecnologia. 2 de 2 etapas concluídas."
            />
            <figcaption>Painel da Meta, 04/12/2026</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
