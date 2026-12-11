"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuArrowUpRight } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink, budgetMessage } from "@/lib/whatsapp";
import { projects, type Project } from "@/lib/projetos";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const n2 = (i: number) => String(i + 1).padStart(2, "0");

function rotuloAbrir(p: Project) {
  return p.category.startsWith("Site") || p.category === "Landing page" ? "Abrir o site" : "Abrir o sistema";
}

function endereco(p: Project) {
  if (!p.href.startsWith("http")) return `morphcode.com.br${p.href}`;
  return p.href.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function LinkProjeto({ p, className = "" }: { p: Project; className?: string }) {
  const externo = p.href.startsWith("http");
  return (
    <a
      href={p.href}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noopener noreferrer" : undefined}
      className={`btn-y2k ${className}`}
    >
      {rotuloAbrir(p)}
      <LuArrowUpRight className="h-4 w-4" aria-hidden />
      <span className="sr-only">
        : {p.title}
        {externo ? " (abre em nova aba)" : ""}
      </span>
    </a>
  );
}

/** Moldura de monitor cromada com barra de título de sistema */
function Monitor({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="rounded-[1.6rem] border border-[#3a4670] bg-[linear-gradient(180deg,#e9eee4_0%,#97a3c4_48%,#c6cebf_52%,#6f7a68_100%)] p-[7px] shadow-[0_40px_80px_-40px_rgba(129,240,2,0.35),inset_0_1px_0_#fff]">
      <div className="overflow-hidden rounded-[1.2rem] border border-black/60 bg-[#0b0d09]">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[linear-gradient(180deg,#111c45,#070f2c)] px-3.5 py-2" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff,#81f002_55%,#45a300)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="font-lcd ml-2 truncate text-xs text-lima/80">{titulo}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

/**
 * Sites no ar, como um terminal: a lista de arquivos à esquerda e um monitor cromado à direita.
 * No computador a seção fica fixa e a rolagem troca o site na tela (com uma varredura de
 * scanline). Clicar num item da lista leva direto a ele. No celular é uma lista de janelas.
 */
export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [ativo, setAtivo] = useState(0);
  const total = projects.length;
  const p = projects[ativo];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const pin = root.current?.querySelector<HTMLElement>(".pj-pin");
        const barra = root.current?.querySelector<HTMLElement>(".pj-progresso");
        if (!pin) return;
        stRef.current = ScrollTrigger.create({
          trigger: pin,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.75 * (total - 1)}`,
          pin: true,
          onUpdate: (self) => {
            setAtivo(Math.min(total - 1, Math.round(self.progress * (total - 1))));
            if (barra) gsap.set(barra, { scaleY: self.progress });
          },
        });
        return () => {
          stRef.current = null;
        };
      });
    },
    { scope: root }
  );

  // Com a seção fixa, escolher um item rola até o ponto dele; sem ela, só troca a tela.
  const escolher = (i: number) => {
    const st = stRef.current;
    if (st) window.scrollTo({ top: st.start + (i / (total - 1)) * (st.end - st.start) + 2, behavior: "smooth" });
    else setAtivo(i);
  };

  return (
    <section ref={root} id="projetos" className="tema-escuro relative isolate overflow-clip bg-background text-foreground">
      <div aria-hidden className="scanlines absolute inset-0 -z-10 opacity-30" />
      <div
        aria-hidden
        className="grade-chao absolute inset-x-0 bottom-0 -z-10 h-1/2 opacity-60"
        style={{ ["--grade-cor" as string]: "rgba(129,240,2,0.22)" }}
      >
        <i>
          <b />
        </i>
      </div>

      <div className="pj-pin mx-auto flex max-w-6xl flex-col justify-center px-5 py-24 sm:px-6 lg:h-[100svh] lg:py-0 lg:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-lcd cursor-terminal text-sm text-lima">&gt; /sites_no_ar</p>
            <h2 className="font-y2k cromado-claro mt-4 text-3xl font-extrabold uppercase leading-[1] sm:text-5xl lg:text-[2.6rem]">
              Não acredite.
              <br />
              Abra e teste.
            </h2>
          </div>
          <p className="font-lcd hidden text-5xl text-lima lg:block" aria-hidden>
            {n2(ativo)}
            <span className="text-2xl text-muted">/{n2(total - 1)}</span>
          </p>
        </div>

        {/* Computador: lista + monitor */}
        <div className="mt-8 hidden items-center gap-10 lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="relative pl-5">
            <div aria-hidden className="absolute left-0 top-0 h-full w-[2px] bg-white/10">
              <div className="pj-progresso h-full origin-top scale-y-0 bg-lima shadow-[0_0_12px_#81f002] motion-reduce:hidden" />
            </div>
            <ul className="space-y-1" aria-label="Projetos">
              {projects.map((proj, i) => (
                <li key={proj.title}>
                  <button
                    type="button"
                    onClick={() => escolher(i)}
                    aria-current={i === ativo ? "true" : undefined}
                    className={`flex w-full items-baseline gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      i === ativo ? "bg-lima/10 text-foreground" : "text-muted hover:text-foreground"
                    }`}
                  >
                    <span className={`font-lcd text-xs ${i === ativo ? "text-lima" : ""}`}>{n2(i)}</span>
                    <span className="min-w-0">
                      <span className="block truncate font-[var(--font-display)] text-[17px] font-bold">{proj.title}</span>
                      <span className="font-lcd block text-[11px] opacity-70">{proj.category}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <a href={whatsappLink(budgetMessage)} target="_blank" rel="noopener noreferrer" className="btn-cromo mt-8 ml-3">
              <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden />
              Quero um site assim
            </a>
          </div>

          <div>
            <Monitor titulo={endereco(p)}>
              <div className="relative aspect-[16/9] bg-black">
                {projects.map((proj, i) => (
                  <Image
                    key={proj.title}
                    src={proj.image}
                    alt={i === ativo ? `Tela de ${proj.title}` : ""}
                    aria-hidden={i !== ativo}
                    fill
                    quality={85}
                    sizes="(max-width: 1279px) 60vw, 720px"
                    className="object-cover object-top transition-[clip-path,opacity] duration-500 ease-out motion-reduce:transition-none"
                    style={{
                      clipPath: i === ativo ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
                      opacity: i === ativo ? 1 : 0.4,
                    }}
                  />
                ))}
                <div aria-hidden className="scanlines absolute inset-0 opacity-50" />
                {/* Varredura que passa a cada troca de tela */}
                <div
                  key={ativo}
                  aria-hidden
                  className="varredura absolute inset-x-0 top-0 h-16 bg-[linear-gradient(180deg,transparent,rgba(129,240,2,0.35),transparent)]"
                />
              </div>
            </Monitor>

            <div className="mt-5 flex items-end justify-between gap-8" aria-live="polite">
              <div className="min-w-0">
                <p className="font-lcd text-xs text-lima">{p.category}</p>
                <h3 className="mt-1 text-2xl font-bold">{p.title}</h3>
                <p className="mt-1.5 line-clamp-2 max-w-lg text-[15px] leading-relaxed text-muted">{p.description}</p>
              </div>
              <LinkProjeto p={p} className="shrink-0" />
            </div>
          </div>
        </div>

        {/* Celular: janelas empilhadas */}
        <ul className="mt-10 space-y-12 lg:hidden">
          {projects.map((proj, i) => (
            <li key={proj.title}>
              <Monitor titulo={endereco(proj)}>
                <div className="relative aspect-[16/10]">
                  <Image src={proj.image} alt={`Tela de ${proj.title}`} fill quality={80} sizes="92vw" className="object-cover object-top" />
                  <div aria-hidden className="scanlines absolute inset-0 opacity-40" />
                </div>
              </Monitor>
              <p className="font-lcd mt-5 text-xs text-lima">
                {n2(i)} · {proj.category}
              </p>
              <h3 className="mt-1 text-xl font-bold">{proj.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{proj.description}</p>
              <LinkProjeto p={proj} className="mt-5" />
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 lg:hidden">
          <p className="text-[15px] text-muted">Quer um site assim para o seu negócio?</p>
          <a href={whatsappLink(budgetMessage)} target="_blank" rel="noopener noreferrer" className="btn-cromo">
            <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden />
            Pedir orçamento
          </a>
        </div>
      </div>
    </section>
  );
}
