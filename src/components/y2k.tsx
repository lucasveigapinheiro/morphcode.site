import type { CSSProperties, ReactNode } from "react";

/*
 * Peças do visual Y2K + cibercore usadas em todas as seções: rótulo de terminal, título
 * cromado, janela de sistema, estrela de brilho e chão de grade. Só marcação e CSS.
 */

/** Rótulo de terminal: "> /caminho_" em fonte de matriz de pontos */
export function Rotulo({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-lcd cursor-terminal text-sm text-destaque ${className}`}>&gt; {children}</p>;
}

/** Título largo e cromado. `escuro` usa o cromo claro, para faixas escuras. */
export function TituloY2K({
  children,
  escuro = false,
  className = "",
  as: Tag = "h2",
}: {
  children: ReactNode;
  escuro?: boolean;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <Tag
      className={`font-y2k ${escuro ? "cromado-claro" : "cromado"} mt-4 text-[1.9rem] font-extrabold uppercase leading-[1.02] sm:text-5xl ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Janela de sistema dos anos 2000: barra de título com bolhas e o nome do arquivo */
export function Janela({
  titulo,
  children,
  escuro = false,
  className = "",
  corpo = "",
}: {
  titulo: string;
  children: ReactNode;
  escuro?: boolean;
  className?: string;
  corpo?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        escuro
          ? "border-white/15 bg-[#060f2e] shadow-[0_30px_60px_-36px_rgba(129,240,2,0.35)]"
          : "border-[#b9c3dd] bg-[#fbfcff] shadow-[0_24px_50px_-32px_rgba(5,13,38,0.5),inset_0_1px_0_#fff]"
      } ${className}`}
    >
      <div
        aria-hidden
        className={`flex items-center gap-2 border-b px-3.5 py-2 ${
          escuro
            ? "border-white/10 bg-[linear-gradient(180deg,#111c45,#070f2c)]"
            : "border-[#b9c3dd] bg-[linear-gradient(180deg,#ffffff,#dde4f3)]"
        }`}
      >
        <span className="h-2.5 w-2.5 rounded-full border border-[#4fb800] bg-[radial-gradient(circle_at_35%_30%,#ffffff,#81f002_55%,#45a300)]" />
        <span className={`h-2.5 w-2.5 rounded-full ${escuro ? "bg-white/20" : "border border-[#97a3c4] bg-[radial-gradient(circle_at_35%_30%,#ffffff,#cfd6ea_55%,#8a97ba)]"}`} />
        <span className={`h-2.5 w-2.5 rounded-full ${escuro ? "bg-white/20" : "border border-[#97a3c4] bg-[radial-gradient(circle_at_35%_30%,#ffffff,#cfd6ea_55%,#8a97ba)]"}`} />
        <span className={`font-lcd ml-2 truncate text-xs ${escuro ? "text-lima/80" : "text-muted"}`}>{titulo}</span>
      </div>
      <div className={corpo}>{children}</div>
    </div>
  );
}

/** Estrela de quatro pontas cromada (precisa do degradê #estrela-cromo, definido em DegradesY2K) */
export function Estrela({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" className={`estrela pointer-events-none absolute ${className}`} style={style} aria-hidden>
      <path d="M20 0C21.5 13 27 18.5 40 20 27 21.5 21.5 27 20 40 18.5 27 13 21.5 0 20 13 18.5 18.5 13 20 0Z" fill="url(#estrela-cromo)" />
    </svg>
  );
}

/** Degradês cromados usados pelos SVGs da página. Renderizar uma vez, no hero. */
export function DegradesY2K() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <linearGradient id="estrela-cromo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.48" stopColor="#97a3c4" />
          <stop offset="0.52" stopColor="#f2f5fc" />
          <stop offset="1" stopColor="#6b789c" />
        </linearGradient>
        <linearGradient id="anel-cromo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#aeb8d4" />
          <stop offset="0.5" stopColor="#f4f7fd" />
          <stop offset="0.7" stopColor="#7a87ab" />
          <stop offset="1" stopColor="#dfe5f3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Chão de grade em perspectiva. `cor` muda a cor das linhas (ex.: limão nas faixas escuras). */
export function GradeChao({ className = "", cor }: { className?: string; cor?: string }) {
  return (
    <div
      aria-hidden
      className={`grade-chao absolute inset-x-0 bottom-0 -z-10 ${className}`}
      style={cor ? ({ "--grade-cor": cor } as CSSProperties) : undefined}
    >
      <i>
        <b />
      </i>
    </div>
  );
}

/** Fundo claro cromado (prata esverdeada) das faixas claras */
export const fundoCromo = "bg-[radial-gradient(120%_80%_at_70%_0%,#ffffff_0%,#eef2fb_45%,#dfe5f3_100%)]";
