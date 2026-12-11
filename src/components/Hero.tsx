import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink, budgetMessage } from "@/lib/whatsapp";
import MorphLogo from "./MorphLogo";
import { DegradesY2K, Estrela, GradeChao, fundoCromo } from "./y2k";

// Clientes com site no ar, na mesma ordem da seção de projetos.
const clientes = ["2B Estética Automotiva", "GMG Equilíbrio", "Mecânica Rossi"];

const dados = [
  { valor: "~7 dias", rotulo: "Site ou landing page no ar" },
  { valor: "2–3 sem.", rotulo: "Sistema web sob medida" },
  { valor: "1 clique", rotulo: "Do Google ao WhatsApp" },
];

/**
 * Hero Y2K + cibercore: título cromado largo, botões de vidro, rótulos de visor LCD e o logo da
 * Morph Code num orbe de vidro escuro dentro de um anel cromado. Sem 3D e sem canvas: SVG e CSS,
 * com as animações (grade, anel, estrelas) só em transform e desligadas com movimento reduzido.
 */
export default function Hero() {
  return (
    <section id="topo" className={`relative isolate overflow-hidden ${fundoCromo} pt-24 pb-14 md:pt-28`}>
      <DegradesY2K />
      <GradeChao className="h-[42%]" />

      {/* Faixa de HUD no topo */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <span className="font-lcd flex items-center gap-2 text-[13px] text-foreground/70">
          <span className="ponto-pedido" aria-hidden /> Morph.code // online
        </span>
        <span className="font-lcd hidden text-[13px] text-foreground/70 sm:inline">23.69°S 46.56°W · Atende todo o Brasil</span>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:mt-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10">
        <div>
          <p className="font-lcd cursor-terminal text-sm text-destaque">&gt; do Google direto pro seu WhatsApp</p>

          {/* Uma frase só, com o resultado que o cliente compra: ser achado no Google e receber o contato */}
          <h1 className="font-y2k mt-6 text-[2.3rem] font-extrabold uppercase leading-[1] sm:text-5xl lg:text-[3.4rem] xl:text-[3.8rem]">
            <span className="cromado block whitespace-nowrap">Quem busca</span>
            <span className="cromado block whitespace-nowrap">no Google</span>
            <span className="pilula-lima mt-3 inline-block whitespace-nowrap">te chama.</span>
          </h1>

          <p className="mt-7 max-w-md text-[17px] leading-relaxed text-muted">
            Sites, landing pages e sistemas sob medida que colocam sua empresa no Google e levam o cliente direto pro seu
            WhatsApp. Site no ar em cerca de 7 dias, falando direto com quem desenvolve.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink(budgetMessage)} target="_blank" rel="noopener noreferrer" className="btn-y2k">
              <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden />
              Pedir orçamento
            </a>
            <a href="#projetos" className="btn-cromo">
              Ver projetos no ar
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {dados.map((d) => (
              <div key={d.valor} className="rounded-xl border border-[#c8d0e6] bg-white/60 px-3 py-2.5 backdrop-blur-sm">
                <dt className="sr-only">{d.rotulo}</dt>
                <dd className="font-lcd text-sm text-foreground sm:text-base">{d.valor}</dd>
                <dd className="mt-0.5 text-[12px] leading-tight text-muted">{d.rotulo}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* O logo: orbe de vidro escuro dentro do anel cromado, com o pedido chegando */}
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <svg viewBox="0 0 400 400" className="gira-lento absolute inset-0 h-full w-full" aria-hidden>
            <circle cx="200" cy="200" r="190" fill="none" stroke="url(#anel-cromo)" strokeWidth="9" />
            <circle cx="200" cy="200" r="174" fill="none" stroke="#97a3c4" strokeWidth="1" strokeDasharray="2 7" />
            <circle cx="390" cy="200" r="9" fill="#81f002" stroke="#ffffff" strokeWidth="3" />
          </svg>
          <div aria-hidden className="iridescente absolute inset-[14%] -z-10 rounded-full opacity-70 blur-2xl" />

          {/* Orbe: vidro perolado claro, para o logo ficar igual ao do cabeçalho */}
          <div className="absolute inset-[13%] rounded-full border border-[#c3cce3] bg-[radial-gradient(circle_at_50%_34%,#ffffff_0%,#f3f6fc_55%,#dde4f3_100%)] shadow-[0_40px_70px_-34px_rgba(0,40,140,0.45),inset_0_-14px_30px_rgba(0,71,247,0.08),inset_0_2px_0_#ffffff]">
            <div aria-hidden className="absolute inset-x-[18%] top-[5%] h-[30%] rounded-[50%] bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0))]" />
            {/* Wrapper absoluto: o MorphLogo já é "relative", então o inset fica aqui. Negativo porque o anel do logo ocupa ~69% do SVG: assim o anel quase encosta na borda do orbe */}
            <div className="absolute -inset-[16%]">
              <MorphLogo tilt glow={false} claro className="h-full w-full rounded-full" label="Logo da Morph Code" />
            </div>
          </div>

          <Estrela className="left-[2%] top-[8%] h-9 w-9" />
          <Estrela className="right-[4%] top-[30%] h-6 w-6" style={{ animationDelay: "1.1s" }} />
          <Estrela className="bottom-[10%] left-[10%] h-5 w-5" style={{ animationDelay: "2s" }} />

          {/* Pager com o pedido chegando */}
          <div
            aria-hidden
            className="anima-chega absolute -bottom-2 right-0 w-[min(16rem,70%)] rounded-[1.4rem] border border-[#aab4d0] bg-[linear-gradient(180deg,#ffffff,#d5dcee)] p-2.5 shadow-[0_24px_40px_-20px_rgba(5,13,38,0.55),inset_0_1px_0_#fff]"
          >
            <div className="visor-lcd rounded-2xl px-3.5 py-3">
              <p className="font-lcd flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5">
                  <FaWhatsapp className="h-3.5 w-3.5" /> Novo pedido
                </span>
                <span>agora</span>
              </p>
              <p className="mt-2 text-[13px] font-semibold leading-snug">“Vi o site no Google. Quero um orçamento.”</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 sm:px-6">
        <span className="font-lcd text-[13px] text-foreground/70">No ar //</span>
        {clientes.map((c) => (
          <span key={c} className="font-y2k text-xs font-medium uppercase tracking-wide text-foreground/80">
            {c}
          </span>
        ))}
      </div>
    </section>
  );
}
