"use client";

import { useRef } from "react";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight, LuCheck, LuDownload } from "react-icons/lu";
import Reveal from "../Reveal";
import { GradeChao, Rotulo } from "../y2k";
import Magnetic from "../Magnetic";
import SlideCarousel from "./SlideCarousel";
import { APRESENTACAO_PDF, DEMO, PRODUTO } from "@/lib/clinica";

const pontos = [
  "Ficha de anamnese assinada no celular da paciente",
  "Estoque com regra FEFO (baixa automática do lote que vence antes)",
  "Controle financeiro com taxas de maquininha e sinal de reserva",
  "Alertas clínicos de alergia e contraindicações no prontuário",
  "Novo estilo caderno de bem-estar com o monograma da sua clínica",
];

export default function ProdutoDestaque() {
  const root = useRef<HTMLElement>(null);
  return (
    <section ref={root} id="produto" className="tema-eucalipto relative isolate overflow-hidden bg-background py-24 text-foreground md:py-32">
      <div aria-hidden className="scanlines absolute inset-0 -z-10 opacity-25" />
      <GradeChao className="h-1/2 opacity-70" cor="rgba(159,209,196,0.25)" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Reveal>
          <Rotulo className="text-nevoa!">/produtos/morph_clinica</Rotulo>
          <h2 className="font-y2k mt-4 text-[1.9rem] font-extrabold uppercase leading-[1.02] sm:text-[2.6rem]">
            <span className="clinic-gradient-text">{PRODUTO}</span><span className="cromado-claro">: gestão estética sem complicação.</span>
          </h2>
          <p className="mt-5 max-w-lg text-muted leading-relaxed">
            Feito para clínicas de estética: a paciente preenche a anamnese no celular, o estoque protege suas ampolas com a regra FEFO e o financeiro calcula o lucro líquido real com taxas de maquininha.
          </p>

          <ul className="mt-7 space-y-3">
            {pontos.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-foreground/90">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-eucalipto text-white">
                  <LuCheck className="h-3 w-3" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-7 text-sm text-muted">
            A partir de <span className="font-[var(--font-display)] text-2xl text-foreground">R$ 149</span>/mês
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Magnetic strength={0.25}>
              <Link
                href="/clinicas"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-nevoa px-7 py-3.5 text-sm font-semibold text-eucalipto-escuro transition-colors hover:bg-white"
              >
                Conhecer o sistema completo <LuArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link
                href="/clinicas#planos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-nevoa/40 px-7 py-3.5 text-sm font-medium text-nevoa transition-colors hover:border-nevoa hover:bg-eucalipto/20"
              >
                Ver planos
              </Link>
            </Magnetic>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={DEMO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-xs text-muted transition-colors hover:text-nevoa"
            >
              <LuArrowUpRight className="h-3.5 w-3.5" aria-hidden /> Explorar a demonstração (usuário {DEMO.usuario}, senha {DEMO.senha})
            </a>
            <a
              href={APRESENTACAO_PDF}
              download
              className="inline-flex min-h-11 items-center gap-2 text-xs text-muted transition-colors hover:text-nevoa"
            >
              <LuDownload className="h-3.5 w-3.5" aria-hidden /> Baixar a apresentação em PDF
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <SlideCarousel tema="escuro" autoplay miniaturas={false} />
          <p className="mt-3 text-center text-[11px] text-muted/70">Slides da apresentação comercial · passe o mouse para pausar</p>
        </Reveal>
      </div>
    </section>
  );
}
