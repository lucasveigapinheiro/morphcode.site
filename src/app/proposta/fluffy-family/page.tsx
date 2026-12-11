import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import {
  LuCheck,
  LuExternalLink,
  LuStar,
  LuMapPin,
  LuSmartphone,
  LuSearch,
  LuMessageCircle,
  LuImages,
  LuSparkles,
  LuGlobe,
} from "react-icons/lu";
import Reveal from "@/components/Reveal";
import { whatsappDireto } from "@/lib/whatsapp";

// Proposta individual enviada pelo WhatsApp. Fora do Google e do sitemap.
export const metadata: Metadata = {
  title: "Proposta: site da Fluffy Family | Morph Code",
  description: "Os três planos para colocar no ar o site da Fluffy Family, feito pela Morph Code.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/proposta/fluffy-family" },
};

const PREVIA = "https://fluffy-family-previa.vercel.app";

const escolher = (plano: string) =>
  whatsappDireto(`Oi, Lucas! Vi a proposta do site da Fluffy Family e quero seguir com o plano ${plano}.`);
const duvida = whatsappDireto("Oi, Lucas! Vi a proposta do site da Fluffy Family e fiquei com uma dúvida.");

const noSite = [
  { icone: LuMessageCircle, titulo: "Botão direto pro WhatsApp", texto: "O cliente toca e a conversa abre com a mensagem de agendamento pronta." },
  { icone: LuStar, titulo: "Nota 5,0 do Google em destaque", texto: "A primeira coisa que o tutor vê é que vocês são bem avaliados." },
  { icone: LuSparkles, titulo: "Todos os serviços explicados", texto: "Banho, tosa, hidratação, cromoterapia, colorimetria, hospedagem e creche." },
  { icone: LuImages, titulo: "Fotos reais dos clientes", texto: "Galeria com os pets da Fluffy Family e o antes e depois do trimming." },
  { icone: LuMapPin, titulo: "Endereço, horário e rota", texto: "Mapa da Av. Guapira e botão que abre o caminho no celular." },
  { icone: LuSmartphone, titulo: "Feito para o celular", texto: "Quase todo mundo vai abrir pelo celular, então ele nasceu por lá." },
  { icone: LuSearch, titulo: "Pronto para o Google", texto: "Título, descrição e estrutura que o Google lê para mostrar a loja na busca." },
];

type Plano = {
  id: string;
  nome: string;
  preco: string;
  /** Preço antigo, mostrado riscado ao lado do atual. */
  de?: string;
  periodo: string;
  extra?: string;
  resumo: string;
  ideal: string;
  inclui: string[];
  fica: string;
  destaque?: boolean;
};

const planos: Plano[] = [
  {
    id: "compra",
    nome: "Compra",
    preco: "R$ 500",
    de: "R$ 750",
    periodo: "à vista, uma vez só",
    resumo: "O site é todo seu. Sem mensalidade nenhuma.",
    ideal: "Para quem já tem alguém de confiança para hospedar e cuidar do site.",
    inclui: [
      "Site completo, igual à prévia",
      "Todos os arquivos e o código entregues para vocês",
      "Eu ajudo a publicar na primeira vez",
      "Liberdade para hospedar onde quiser",
    ],
    fica: "Hospedagem e alterações ficam por conta de vocês. Se precisar de mim, cada ajuste custa R$ 50.",
  },
  {
    id: "mensal",
    nome: "Mensal",
    preco: "R$ 70",
    periodo: "por mês",
    extra: "Sem pagar nada para começar",
    resumo: "Eu cuido de tudo e o site fica sempre atualizado.",
    ideal: "Para quem quer o site no ar hoje, sem investimento e sem dor de cabeça.",
    inclui: [
      "Site completo, igual à prévia",
      "Hospedagem rápida com cadeado de segurança",
      "1 alteração por mês: preço, horário, foto ou promoção",
      "Suporte direto comigo pelo WhatsApp",
      "Se algo sair do ar, eu resolvo",
      "Sem fidelidade depois de 3 meses",
    ],
    fica: "O site continua sendo da Morph Code. Se cancelar, ele sai do ar.",
    destaque: true,
  },
  {
    id: "entrada",
    nome: "Entrada + manutenção",
    preco: "R$ 350",
    de: "R$ 500",
    periodo: "uma vez",
    extra: "+ R$ 25 por mês",
    resumo: "Paga a maior parte de uma vez e a mensalidade fica baixa.",
    ideal: "Para quem prefere um pagamento maior agora e quase nada depois.",
    inclui: [
      "Site completo, igual à prévia",
      "Hospedagem rápida com cadeado de segurança",
      "1 alteração por mês: preço, horário, foto ou promoção",
      "Suporte direto comigo pelo WhatsApp",
    ],
    fica: "Alterações além da mensal são cobradas à parte.",
  },
];

// Quanto cada plano custa no total, para comparar com honestidade.
const totais = [
  { nome: "Compra", m12: 500, m24: 500 },
  { nome: "Mensal", m12: 70 * 12, m24: 70 * 24 },
  { nome: "Entrada + manutenção", m12: 350 + 25 * 12, m24: 350 + 25 * 24 },
];
const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const duvidas = [
  {
    p: "O site vai ficar igual à prévia?",
    r: "Sim. E antes de ir para o ar dá para trocar fotos, textos ou qualquer detalhe que vocês quiserem.",
  },
  {
    p: "O que é o domínio?",
    r: "É o endereço do site, tipo fluffyfamily.com.br. Custa cerca de R$ 40 por ano no registro.br e fica registrado no nome da Fluffy Family em qualquer plano.",
  },
  {
    p: "Posso trocar de plano depois?",
    r: "Pode. Quem está no Mensal pode passar para a Compra quando quiser, é só me chamar.",
  },
  {
    p: "Como funciona o pagamento?",
    r: "A gente combina pelo WhatsApp a forma que for melhor para vocês.",
  },
];

function BotaoPlano({ plano }: { plano: Plano }) {
  return (
    <a
      href={escolher(plano.nome)}
      data-origem={`proposta-fluffy-${plano.id}`}
      className={`group mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-[15px] font-semibold transition-all duration-300 active:scale-[0.97] ${
        plano.destaque
          ? "bg-lima text-background shadow-[0_12px_40px_-12px_rgba(129,240,2,0.8)] hover:bg-lima-claro hover:shadow-[0_16px_50px_-10px_rgba(129,240,2,0.9)]"
          : "border border-white/15 text-foreground hover:border-lima/60 hover:bg-lima/10 hover:text-lima"
      }`}
    >
      <FaWhatsapp className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" aria-hidden />
      Quero o plano {plano.nome}
    </a>
  );
}

export default function PropostaFluffy() {
  return (
    <div className="tema-escuro flex min-h-screen flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <Link href="/" className="font-[var(--font-display)] text-lg font-semibold tracking-tight">
          Morph <span className="text-lima">Code</span>
        </Link>
        <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Proposta exclusiva
        </span>
      </header>

      <main id="conteudo" className="flex-1">
        {/* Abertura */}
        <section className="relative mx-auto grid w-full max-w-6xl gap-10 overflow-hidden px-5 pb-16 pt-6 md:grid-cols-[1fr_1fr] md:items-center md:gap-14 md:pt-12">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lima/10 blur-3xl animate-float-slow" />
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <Image src="/propostas/fluffy-family/logo.webp" alt="Logo da Fluffy Family" width={56} height={56} className="h-14 w-14 rounded-full ring-2 ring-lima/40" />
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-lima">Para a Fluffy Family · Tucuruvi</p>
            </div>
            <h1 className="font-[var(--font-display)] text-[2.5rem] font-semibold sm:text-6xl">
              O site de vocês já está <span className="lima-gradient-text">pronto</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Agora é só escolher como colocar ele no ar. Abaixo estão os três jeitos, o que cada um inclui e qual eu recomendo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={PREVIA}
                target="_blank"
                rel="noopener"
                data-origem="proposta-fluffy-previa"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-lima px-6 py-3.5 text-[15px] font-semibold text-background transition-all duration-300 hover:bg-lima-claro active:scale-[0.97]"
              >
                Abrir a prévia do site
                <LuExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
              <a
                href="#planos"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-lima/60 hover:text-lima"
              >
                Ver os planos
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <a href={PREVIA} target="_blank" rel="noopener" className="group block" aria-label="Abrir a prévia do site da Fluffy Family">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(129,240,2,0.35)] transition-transform duration-500 group-hover:-translate-y-1">
                <div className="flex items-center gap-1.5 border-b border-border px-4 py-3" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="ml-3 truncate font-mono text-[11px] text-muted">fluffy-family-previa.vercel.app</span>
                </div>
                <Image
                  src="/propostas/fluffy-family/previa-desk.webp"
                  alt="Prévia do site da Fluffy Family"
                  width={1440}
                  height={900}
                  priority
                  sizes="(max-width: 767px) 92vw, 540px"
                  className="h-auto w-full"
                />
              </div>
            </a>
          </Reveal>
        </section>

        {/* O que já vem no site */}
        <section className="border-y border-border bg-surface/60">
          <div className="mx-auto w-full max-w-6xl px-5 py-16">
            <Reveal>
              <h2 className="max-w-2xl font-[var(--font-display)] text-3xl sm:text-4xl">Em qualquer plano, o site chega com tudo isso</h2>
              <p className="mt-4 max-w-2xl text-muted">
                Hoje quem procura banho e tosa no Tucuruvi encontra o Instagram de vocês e precisa rolar o feed para achar telefone e endereço. O site resolve isso em uma tela.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {noSite.map(({ icone: Icone, titulo, texto }, i) => (
                <li key={titulo} className="h-full">
                  <Reveal delay={i * 0.05} className="glass-card h-full p-5">
                    <Icone className="mb-3 h-5 w-5 text-lima" aria-hidden />
                    <h3 className="font-medium">{titulo}</h3>
                    <p className="mt-1.5 text-sm text-muted">{texto}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Planos */}
        <section id="planos" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 py-20">
          <Reveal className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-lima">Os três planos</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-[var(--font-display)] text-3xl sm:text-5xl">Escolha como colocar o site no ar</h2>
          </Reveal>

          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
            {planos.map((plano, i) => (
              <Reveal
                key={plano.id}
                delay={i * 0.1}
                className={`h-full ${plano.destaque ? "order-first lg:order-none" : ""}`}
              >
                <article
                  aria-labelledby={`plano-${plano.id}`}
                  className={`relative flex h-full flex-col rounded-2xl p-7 transition-transform duration-500 ${
                    plano.destaque
                      ? "glass-strong border-lima/60 lg:-my-5 lg:py-12 shadow-[0_40px_100px_-30px_rgba(129,240,2,0.45)] ring-1 ring-lima/50"
                      : "glass-card"
                  }`}
                >
                  {plano.destaque && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-lima px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-background shadow-[0_8px_24px_-6px_rgba(129,240,2,0.8)]">
                      ★ O melhor para a Fluffy Family
                    </span>
                  )}
                  <h3 id={`plano-${plano.id}`} className={`font-[var(--font-display)] text-xl font-semibold ${plano.destaque ? "text-lima" : ""}`}>
                    {plano.nome}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{plano.resumo}</p>

                  <div className="mt-6">
                    {plano.de && (
                      <p className="mb-1 text-lg text-muted">
                        <span className="sr-only">De </span>
                        <s className="decoration-red-400/80 decoration-2">{plano.de}</s>
                        <span className="sr-only"> por</span>
                      </p>
                    )}
                    <p className="flex items-baseline gap-2">
                      <span className={`font-[var(--font-display)] font-semibold tracking-tight ${plano.destaque ? "text-6xl" : "text-5xl"}`}>{plano.preco}</span>
                      <span className="text-sm text-muted">{plano.periodo}</span>
                    </p>
                    {plano.extra && <p className={`mt-1.5 text-sm font-medium ${plano.destaque ? "text-lima-claro" : "text-foreground"}`}>{plano.extra}</p>}
                  </div>

                  <ul className="my-7 grid gap-3 text-[15px]">
                    {plano.inclui.map((item) => (
                      <li key={item} className="flex gap-3">
                        <LuCheck className={`mt-0.5 h-5 w-5 flex-none ${plano.destaque ? "text-lima" : "text-lima/70"}`} aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <p className="mb-2 text-sm"><span className="font-medium">Ideal para:</span> <span className="text-muted">{plano.ideal}</span></p>
                  <p className="mb-7 text-sm text-muted">{plano.fica}</p>

                  <BotaoPlano plano={plano} />
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Por que o Mensal */}
        <section className="border-y border-border bg-surface/60">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1fr_1fr] md:items-start">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-lima">Minha recomendação</p>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl sm:text-4xl">Por que o Mensal é o melhor para vocês</h2>
              <ul className="mt-8 grid gap-5">
                {[
                  ["Custa o mesmo que um banho por mês.", "Se o site trouxer um cliente novo por mês, ele já se pagou."],
                  ["Zero investimento para começar.", "O site entra no ar sem tirar R$ 350 ou R$ 500 do caixa da loja."],
                  ["O site nunca fica desatualizado.", "Mudou o preço, o horário ou tem promoção nova? Me manda no WhatsApp e eu troco."],
                  ["Sem fidelidade depois de 3 meses.", "Se não fizer sentido, vocês param. Sem multa."],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-4">
                    <span className="mt-1 grid h-7 w-7 flex-none place-items-center rounded-full bg-lima/15 text-lima">
                      <LuCheck className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <p className="font-medium">{t}</p>
                      <p className="mt-1 text-sm text-muted">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass-card p-6">
                <h3 className="font-medium">Quanto cada plano custa no total</h3>
                <table className="mt-5 w-full text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-border text-left text-muted">
                      <th scope="col" className="pb-3 font-normal">Plano</th>
                      <th scope="col" className="pb-3 text-right font-normal">Em 1 ano</th>
                      <th scope="col" className="pb-3 text-right font-normal">Em 2 anos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {totais.map((t) => (
                      <tr key={t.nome} className={`border-b border-border/60 ${t.nome === "Mensal" ? "text-lima" : ""}`}>
                        <th scope="row" className="py-3 text-left font-medium">{t.nome}</th>
                        <td className="py-3 text-right">{brl(t.m12)}</td>
                        <td className="py-3 text-right">{brl(t.m24)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-5 text-sm text-muted">
                  Sendo transparente: a partir do 8º mês a Compra sai mais barata, se vocês não pretendem mudar nada no site. O Mensal vale pela tranquilidade de não pagar nada agora e ter o site sempre em dia.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Dúvidas */}
        <section className="mx-auto w-full max-w-3xl px-5 py-16">
          <Reveal>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl">Dúvidas rápidas</h2>
          </Reveal>
          <div className="mt-8 grid gap-3">
            {duvidas.map((d) => (
              <details key={d.p} className="group rounded-xl border border-border bg-surface px-5 py-4 open:border-lima/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                  {d.p}
                  <span className="text-xl text-lima transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-muted">{d.r}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Fechamento */}
        <section className="relative overflow-hidden border-t border-border">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-lima/10 blur-3xl" />
          <Reveal className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-20 text-center">
            <LuGlobe className="h-8 w-8 text-lima" aria-hidden />
            <h2 className="mt-4 font-[var(--font-display)] text-3xl sm:text-5xl">Vamos colocar a Fluffy Family no ar?</h2>
            <p className="mt-4 max-w-xl text-muted">Me responde com o plano escolhido e eu cuido do resto.</p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={escolher("Mensal")}
                data-origem="proposta-fluffy-final"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-lima px-6 py-3.5 text-[15px] font-semibold text-background transition-all duration-300 hover:bg-lima-claro active:scale-[0.97]"
              >
                <FaWhatsapp className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" aria-hidden />
                Quero o plano Mensal
              </a>
              <a
                href={duvida}
                data-origem="proposta-fluffy-duvida"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-lima/60 hover:text-lima"
              >
                Tirar uma dúvida
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-8 text-center text-sm text-muted">
        Morph Code · Proposta feita para a Fluffy Family
      </footer>
    </div>
  );
}
