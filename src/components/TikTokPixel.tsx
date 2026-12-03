"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;

declare global {
  interface Window {
    ttq?: {
      page: () => void;
      track: (evento: string, params?: Record<string, unknown>, opcoes?: { event_id?: string }) => void;
    };
  }
}

/** Produto no formato que o TikTok pede (`contents`). */
export function conteudoTikTok(valor: number, nome: string) {
  return {
    value: valor,
    currency: "BRL",
    content_type: "product",
    contents: [{ content_id: "morph-leads", content_name: nome, quantity: 1, price: valor }],
  };
}

/**
 * Evento padrão do TikTok (ViewContent, InitiateCheckout, CompletePayment). Na compra, o servidor manda
 * o mesmo evento pela Events API com o mesmo `event_id`, e o TikTok conta uma vez só.
 */
export function trackTikTok(evento: string, params: Record<string, unknown>, eventId?: string) {
  window.ttq?.track(evento, params, eventId ? { event_id: eventId } : undefined);
}

/**
 * Guarda o `ttclid` do anúncio num cookie próprio por 30 dias: o webhook do pagamento não tem o navegador,
 * então o pedido leva o clique junto para a Events API atribuir a compra.
 */
function guardarCliqueTikTok() {
  try {
    const ttclid = new URLSearchParams(window.location.search).get("ttclid");
    if (ttclid) document.cookie = `ttclid=${encodeURIComponent(ttclid.slice(0, 200))}; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax; secure`;
  } catch {
    // A medição nunca pode atrapalhar a página.
  }
}

/** Carrega o Pixel do TikTok e conta cada página vista. Só liga quando NEXT_PUBLIC_TIKTOK_PIXEL_ID existe. */
export default function TikTokPixel() {
  const pathname = usePathname();
  const primeira = useRef(true);

  useEffect(() => {
    if (PIXEL_ID) guardarCliqueTikTok();
  }, [pathname]);

  // A primeira página é contada junto do `load`; aqui entram as trocas de rota sem recarregar.
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    window.ttq?.page();
  }, [pathname]);

  if (!PIXEL_ID) return null;

  return (
    <Script id="tiktok-pixel" strategy="afterInteractive">
      {`!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=d.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=d.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};ttq.load('${PIXEL_ID}');ttq.page();}(window,document,'ttq');`}
    </Script>
  );
}
