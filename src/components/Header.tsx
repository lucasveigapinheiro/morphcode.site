"use client";

import Link from "next/link";
import MorphLogo from "./MorphLogo";
import { useEffect, useState } from "react";
import { whatsappLink, budgetMessage } from "@/lib/whatsapp";

const links = [
  { href: "/#projetos", label: "Sites no ar" },
  { href: "/#servicos", label: "O que vem incluso" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#produto", label: "Morph Clínica" },
  { href: "/#academy", label: "Morph Academy" },
  { href: "/#duvidas", label: "Dúvidas" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-[#c3cce3] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(226,232,245,0.88))] shadow-[0_8px_24px_-18px_rgba(5,13,38,0.5)] backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/#topo" className="flex items-center gap-2" aria-label="Morph Code, início">
          <MorphLogo glow={false} claro className="h-9 w-9 shrink-0" label="" />
          <span className="font-y2k text-[15px] font-extrabold uppercase">Morph Code</span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-4 text-sm text-muted lg:flex xl:gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-lcd whitespace-nowrap py-1 text-[12px] xl:text-[13px] transition-colors hover:text-destaque">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappLink(budgetMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-y2k hidden min-h-10! px-5! py-2! text-[11px]! md:inline-flex"
        >
          Pedir orçamento
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 grid h-11 w-11 place-items-center text-foreground lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 8h16M4 16h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="flex flex-col gap-1 border-t border-border bg-background px-5 pb-6 pt-3 lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-lg font-medium">
              {l.label}
            </a>
          ))}
          <a href={whatsappLink(budgetMessage)} target="_blank" rel="noopener noreferrer" className="btn-y2k mt-3">
            Pedir orçamento no WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
