"use client";

import { LuGlobe, LuMessageCircle, LuPenTool, LuSearch, LuSmartphone, LuWrench } from "react-icons/lu";
import Link from "next/link";
import Reveal from "./Reveal";
import { Estrela, Rotulo, TituloY2K, fundoCromo } from "./y2k";

// O que vem no site, escrito pelo lado de quem compra: o que cada item faz pelo negócio.
const itens = [
  { icon: LuMessageCircle, arquivo: "whatsapp.exe", title: "WhatsApp em todas as páginas", text: "O cliente aperta um botão e já cai na sua conversa, sem formulário." },
  { icon: LuSearch, arquivo: "google.sys", title: "Estrutura para o Google", text: "Páginas organizadas para aparecer para quem busca o seu serviço." },
  { icon: LuSmartphone, arquivo: "mobile.app", title: "Rápido no celular", text: "Feito primeiro para a tela onde o seu cliente está." },
  { icon: LuPenTool, arquivo: "marca.psd", title: "Design da sua marca", text: "Sem template pronto. Cores, fotos e textos do seu negócio." },
  { icon: LuGlobe, arquivo: "dominio.net", title: "Domínio e publicação", text: "Cuidamos do endereço, da hospedagem e de colocar o site no ar." },
  { icon: LuWrench, arquivo: "suporte.cfg", title: "Suporte depois da entrega", text: "O site no ar não é o fim: você segue falando com quem fez para ajustes." },
];

const links = [
  { href: "/criacao-de-sites", label: "Criação de sites" },
  { href: "/landing-page", label: "Landing page" },
  { href: "/sistemas-web", label: "Sistemas web sob medida" },
];

/** O que vem incluso, como uma área de trabalho Y2K: cada item é um "arquivo" com ícone de vidro */
export default function Services() {
  return (
    <section id="servicos" className={`relative isolate overflow-hidden ${fundoCromo} py-24 md:py-32`}>
      <Estrela className="right-[6%] top-[12%] h-10 w-10" />
      <Estrela className="left-[3%] bottom-[14%] h-6 w-6" style={{ animationDelay: "1.6s" }} />

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-3xl">
          <Rotulo>/o_que_vem_incluso</Rotulo>
          <TituloY2K>Tudo para trazer cliente, já incluso</TituloY2K>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {itens.map((s, i) => (
            <li key={s.title}>
              <Reveal
                delay={i * 0.06}
                className="h-full overflow-hidden rounded-2xl border border-[#b9c3dd] bg-white/70 shadow-[0_24px_50px_-36px_rgba(5,13,38,0.55),inset_0_1px_0_#fff] backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 border-b border-[#cbd3e8] bg-[linear-gradient(180deg,#ffffff,#e4e9f5)] px-3.5 py-2" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full border border-[#4fb800] bg-[radial-gradient(circle_at_35%_30%,#ffffff,#81f002_55%,#45a300)]" />
                  <span className="font-lcd text-xs text-muted">{s.arquivo}</span>
                </div>
                <div className="flex gap-4 p-5">
                  {/* Ícone de vidro, como os botões do Windows XP e do iMac */}
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#0035b8] bg-[linear-gradient(180deg,#9dbaff_0%,#3d7bff_45%,#0047f7_55%,#2a63ff_100%)] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.6),0_8px_16px_-8px_rgba(0,40,140,0.7)]">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span className="font-lcd text-[13px] text-foreground/70">Ver em detalhe //</span>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="btn-cromo min-h-11! px-5! py-2! text-[11px]!">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
