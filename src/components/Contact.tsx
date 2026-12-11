import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink, budgetMessage } from "@/lib/whatsapp";
import MorphLogo from "./MorphLogo";
import Reveal from "./Reveal";
import { Estrela, GradeChao, Rotulo } from "./y2k";

const servicos = [
  { href: "/criacao-de-sites", label: "Criação de sites" },
  { href: "/landing-page", label: "Landing page" },
  { href: "/sistemas-web", label: "Sistemas web" },
  { href: "/clinicas", label: "Sistema para clínicas de estética" },
];

/** Pedido final e rodapé: terminal floresta com grade neon e título cromado gigante. */
export default function Contact() {
  return (
    <section id="contato" className="tema-floresta relative isolate overflow-hidden bg-background text-foreground">
      <div aria-hidden className="scanlines absolute inset-0 -z-10 opacity-25" />
      <GradeChao className="h-[60%]" cor="rgba(129,240,2,0.3)" />
      <Estrela className="right-[8%] top-[18%] h-12 w-12" />
      <Estrela className="right-[22%] top-[44%] h-6 w-6" style={{ animationDelay: "1.4s" }} />
      <div className="mx-auto max-w-6xl px-5 pt-24 pb-24 sm:px-6 md:pt-32">
        <Reveal>
          <Rotulo className="text-lima">/iniciar_projeto</Rotulo>
          <h2 className="font-y2k mt-5 max-w-4xl text-[2.2rem] font-extrabold uppercase leading-[1] sm:text-6xl lg:text-7xl">
            <span className="cromado-claro">Seu projeto no ar. </span>
            <span className="pilula-lima mt-2 inline-block">Começa aqui.</span>
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
            Conte o que você precisa: site, landing page ou sistema. Você recebe valor e prazo antes de fechar, sem compromisso.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink(budgetMessage)} target="_blank" rel="noopener noreferrer" className="btn-y2k">
            <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden />
            Pedir orçamento no WhatsApp
          </a>
          <a href="mailto:morphcode.dev@gmail.com" className="btn-cromo normal-case!">
            morphcode.dev@gmail.com
          </a>
        </Reveal>
      </div>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <MorphLogo glow={false} className="h-8 w-8" label="" />
            <span className="font-y2k text-sm font-extrabold uppercase">Morph Code</span>
          </div>
          <nav aria-label="Serviços">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {servicos.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-5 text-sm text-muted">
            <a href={whatsappLink(budgetMessage)} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              WhatsApp
            </a>
            <a href="https://www.instagram.com/morphcode.dev" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Instagram
            </a>
          </div>
        </div>
        <p className="font-lcd mx-auto max-w-6xl px-5 pb-10 text-xs text-muted sm:px-6">
          © {new Date().getFullYear()} Morph Code · São Bernardo do Campo, SP · Atende todo o Brasil
        </p>
      </footer>
    </section>
  );
}
