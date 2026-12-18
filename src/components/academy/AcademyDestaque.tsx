import Link from "next/link";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import Reveal from "../Reveal";
import Magnetic from "../Magnetic";
import Mascote from "../Mascote";
import MorphLogo from "../MorphLogo";
import { Rotulo } from "../y2k";

const ACADEMY_URL = "https://morph-academy.vercel.app/?utm_source=morphcode&utm_medium=site&utm_campaign=home";

const pontos = [
  "10 módulos, do primeiro comando até automações rodando sozinhas",
  "Aulas curtas, com passo a passo ilustrado e prompts prontos para copiar",
  "30 questões com correção na hora e certificado no final",
  "Kit de skills Morph pronto para instalar no seu Claude Code",
];

const NIVEIS: [string, string, string][] = [
  ["Nível 1", "Fundamentos", "00 a 03"],
  ["Nível 2", "Profissional", "04 a 06"],
  ["Nível 3", "Avançado", "07 a 09"],
];

const NUMEROS: [string, string][] = [
  ["10", "módulos"],
  ["6h", "de aula e prática"],
  ["30", "questões"],
];

// Apresentação do curso na página inicial, no mesmo papel do Morph Clínica e do Morph Leads.
export default function AcademyDestaque() {
  return (
    <section id="academy" className="tema-floresta relative isolate overflow-hidden bg-background py-24 text-foreground md:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 opacity-[0.07]">
        <MorphLogo glow={false} className="size-[28rem]" label="" />
      </div>
      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Reveal>
          <p className="mb-4 inline-flex items-center gap-2 rounded-md bg-[#D8F24A] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#111412]">
            Novo
          </p>
          <Rotulo className="mb-4">/produtos/morph_academy</Rotulo>
          <h2 className="font-y2k text-[1.9rem] font-extrabold uppercase leading-[1.02] sm:text-[2.6rem]">
            <span className="cromado">Morph Academy: Claude Code </span>
            <span className="lima-gradient-text">do zero ao avançado.</span>
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-muted">
            Curso online para aprender a usar o Claude Code, o agente de IA que cria sites, planilhas e automações a partir de um pedido em
            português. Você estuda no seu ritmo e sai com projetos prontos. Não precisa saber programar.
          </p>

          <ul className="mt-7 space-y-3">
            {pontos.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-foreground/90">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#d97757] text-[#111412]">
                  <LuCheck className="h-3 w-3" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-7 text-sm text-muted">
            A partir de{" "}
            <span className="font-[var(--font-display)] text-3xl font-bold tabular-nums text-foreground">R$&nbsp;97</span>. Pagamento único, 3
            planos. O plano Mentoria inclui 4 encontros online com o Lucas.
          </p>

          <div className="mt-6">
            <Magnetic strength={0.25}>
              <Link href={ACADEMY_URL} className="btn-y2k">
                Conhecer o curso <LuArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative">
            <div className="overflow-hidden rounded-xl border border-[#111412] bg-[#050d26] text-white shadow-[8px_8px_0_0_#d97757]">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1637] px-4 py-2.5 font-mono text-xs">
                <span className="flex items-center gap-2">
                  <span aria-hidden className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span aria-hidden className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span aria-hidden className="size-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-2 text-white/70">morph-academy: claude</span>
                </span>
                <span className="text-white/50">3 níveis</span>
              </div>
              <div className="space-y-4 p-5 font-mono text-[13px] leading-relaxed">
                <p>
                  <span className="text-[#d97757]">&gt;</span> crie uma landing page para a minha cafeteria
                </p>
                <p className="text-white/60">Lendo CLAUDE.md e as skills de design…</p>
                <p className="text-[#d97757]">✓ index.html criado e publicado na Vercel</p>
                <ul className="space-y-2 border-t border-white/10 pt-4">
                  {NIVEIS.map(([nivel, nome, mods]) => (
                    <li key={nivel} className="flex items-center justify-between gap-3 rounded-lg bg-white/5 px-3 py-2.5">
                      <span>
                        <span className="text-white/50">{nivel} · </span>
                        {nome}
                      </span>
                      <span className="text-white/50">módulos {mods}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-3 border-t border-white/10 text-center">
                {NUMEROS.map(([n, rotulo]) => (
                  <div key={rotulo} className="px-2 py-4">
                    <p className="font-[var(--font-display)] text-2xl font-bold text-[#d97757]">{n}</p>
                    <p className="mt-0.5 text-[11px] text-white/60">{rotulo}</p>
                  </div>
                ))}
              </div>
            </div>
            <Mascote className="absolute -right-2 -top-[3.75rem] w-20 sm:-right-5 sm:-top-16 sm:w-24" titulo="Bit, o mascote do curso" piscando />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
