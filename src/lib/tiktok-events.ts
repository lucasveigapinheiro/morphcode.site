// Compra pela Events API do TikTok, enviada pelo servidor quando o Mercado Pago confirma o pagamento.
// Usa o mesmo event_id do CompletePayment do navegador ("compra-<id do pedido>"): o TikTok junta os dois em um só.
// Só liga quando NEXT_PUBLIC_TIKTOK_PIXEL_ID e TIKTOK_EVENTS_TOKEN existem; TIKTOK_TEST_EVENT_CODE manda para "Testar eventos".
import { createHash } from "node:crypto";
import { PRECO_REAIS, TOTAL_LEADS, type Pedido } from "./gerador";
import { PRODUCTION_URL } from "./site";

const PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;
const TOKEN = process.env.TIKTOK_EVENTS_TOKEN;
const TEST_CODE = process.env.TIKTOK_TEST_EVENT_CODE;

/** O TikTok pede e-mail minúsculo e telefone em E.164 (+55...), ambos em SHA-256. */
const hash = (valor: string) => createHash("sha256").update(valor).digest("hex");

export async function enviarCompraTikTok(pedido: Pedido): Promise<void> {
  if (!PIXEL_ID || !TOKEN) return;
  const evento = {
    event: "CompletePayment",
    event_time: Math.floor(Date.now() / 1000),
    event_id: `compra-${pedido.id}`,
    user: {
      ...(pedido.email ? { email: hash(pedido.email.trim().toLowerCase()) } : {}),
      phone: hash(`+${pedido.whatsapp.replace(/\D/g, "")}`),
      ...(pedido.meta?.ttclid ? { ttclid: pedido.meta.ttclid } : {}),
      ...(pedido.meta?.ttp ? { ttp: pedido.meta.ttp } : {}),
      ...(pedido.meta?.ip ? { ip: pedido.meta.ip } : {}),
      ...(pedido.meta?.ua ? { user_agent: pedido.meta.ua } : {}),
    },
    page: { url: pedido.meta?.url ?? `${PRODUCTION_URL}/gerador` },
    properties: {
      currency: "BRL",
      value: PRECO_REAIS,
      content_type: "product",
      contents: [{ content_id: "morph-leads", content_name: `Planilha com ${TOTAL_LEADS} leads`, quantity: 1, price: PRECO_REAIS }],
    },
  };
  try {
    const r = await fetch("https://business-api.tiktok.com/open_api/v1.3/event/track/", {
      method: "POST",
      headers: { "content-type": "application/json", "Access-Token": TOKEN },
      body: JSON.stringify({
        event_source: "web",
        event_source_id: PIXEL_ID,
        ...(TEST_CODE ? { test_event_code: TEST_CODE } : {}),
        data: [evento],
      }),
      signal: AbortSignal.timeout(5000),
    });
    const corpo = (await r.json().catch(() => null)) as { code?: number; message?: string } | null;
    if (!r.ok || corpo?.code !== 0) console.error("[gerador] TikTok CompletePayment recusado", r.status, corpo?.message ?? "");
  } catch (e) {
    // A medição nunca pode atrapalhar a liberação do pedido.
    console.error("[gerador] TikTok CompletePayment falhou", e);
  }
}
