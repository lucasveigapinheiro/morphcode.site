import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import ProdutoDestaque from "@/components/clinica/ProdutoDestaque";
import GeradorDestaque from "@/components/gerador/GeradorDestaque";
import AcademyDestaque from "@/components/academy/AcademyDestaque";
import Contact from "@/components/Contact";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// Ordem: promessa, prova (sites no ar), o que vem incluso, como funciona, os produtos da casa,
// objeções e o pedido final. Faixas claras (cromo) e escuras (terminal) se alternam.
export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" className="pb-20 md:pb-0">
        <Hero />
        <Projects />
        <Services />
        <Process />
        <GeradorDestaque />
        <ProdutoDestaque />
        <AcademyDestaque />
        <Faq />
        <Contact />
      </main>
      <WhatsAppFloat />
    </>
  );
}
