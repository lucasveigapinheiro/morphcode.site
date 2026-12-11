import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink, budgetMessage } from "@/lib/whatsapp";
import Reveal from "./Reveal";
import { GradeChao, Janela, Rotulo, TituloY2K } from "./y2k";

const steps = [
  { title: "Você conta o projeto", text: "Chama no WhatsApp e explica o que o seu negócio faz e o que quer no site ou no sistema." },
  { title: "Você recebe valor e prazo", text: "Proposta com preço e data de entrega, sem compromisso e antes de fechar." },
  { title: "Design e código sob medida", text: "Sem template pronto. Você acompanha e fala direto com quem desenvolve." },
  { title: "Vai ao ar", text: "Domínio, hospedagem e publicação. Depois, ajustes e suporte." },
];

/**
 * Como funciona, como a instalação de um programa: quatro etapas numa janela de terminal, cada
 * uma com sua barra de progresso de blocos. A ordem é real, por isso as etapas são numeradas.
 */
export default function Process() {
  return (
    <section id="como-funciona" className="tema-escuro relative isolate overflow-hidden bg-background py-24 text-foreground md:py-32">
      <div aria-hidden className="scanlines absolute inset-0 -z-10 opacity-30" />
      <GradeChao className="h-1/2 opacity-60" cor="rgba(129,240,2,0.2)" />

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-3xl">
          <Rotulo>/como_funciona</Rotulo>
          <TituloY2K escuro>Da primeira mensagem ao ar em ~7 dias</TituloY2K>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <Janela titulo="instalar_seu_site.exe" escuro corpo="p-5 sm:p-8">
            <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map((s, i) => {
                const cheios = Math.round(((i + 1) / steps.length) * 10);
                return (
                  <li key={s.title}>
                    <p className="font-lcd flex items-center justify-between text-xs text-lima">
                      <span>Etapa {i + 1}/{steps.length}</span>
                      <span>{Math.round(((i + 1) / steps.length) * 100)}%</span>
                    </p>
                    {/* Barra de blocos, como a instalação do Windows */}
                    <div aria-hidden className="mt-2 flex gap-[3px] rounded-md border border-white/15 bg-black/40 p-[3px]">
                      {Array.from({ length: 10 }, (_, b) => (
                        <span
                          key={b}
                          className={`h-3 flex-1 rounded-[2px] ${b < cheios ? "bg-[linear-gradient(180deg,#d6ffa3,#81f002_50%,#4fb800)]" : "bg-white/5"}`}
                        />
                      ))}
                    </div>
                    <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                  </li>
                );
              })}
            </ol>
          </Janela>
        </Reveal>

        <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <a href={whatsappLink(budgetMessage)} target="_blank" rel="noopener noreferrer" className="btn-y2k">
            <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden />
            Começar a etapa 1
          </a>
          <p className="font-lcd text-[13px] text-muted">O orçamento não custa nada</p>
        </div>
      </div>
    </section>
  );
}
