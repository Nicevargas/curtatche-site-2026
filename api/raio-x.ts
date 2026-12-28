/**
 * Envia ao n8n o contato de quem fez o Raio-X Digital.
 * O endereço do webhook é secreto e fica só no servidor (variável de ambiente).
 */
const LIMITE = 5;
const JANELA_MS = 10 * 60 * 1000;
const acessos = new Map<string, number[]>();

const json = (corpo: unknown, status: number) =>
  new Response(JSON.stringify(corpo), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const limpar = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request): Promise<Response> {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconhecido";
  const agora = Date.now();
  const recentes = (acessos.get(ip) ?? []).filter((t) => agora - t < JANELA_MS);
  recentes.push(agora);
  acessos.set(ip, recentes);
  if (recentes.length > LIMITE) return json({ error: "Muitas tentativas." }, 429);

  let d: Record<string, unknown>;
  try {
    d = ((await req.json()) ?? {}) as Record<string, unknown>;
  } catch {
    return json({ error: "Dados inválidos." }, 400);
  }

  const nome = limpar(d.nome, 80);
  const whatsapp = limpar(d.whatsapp, 30).replace(/\D/g, "");
  const respostas = d.respostas;
  if (
    nome.length < 2 ||
    !/^\d{10,13}$/.test(whatsapp) ||
    d.consentimento !== true ||
    !Array.isArray(respostas) ||
    respostas.length !== 8 ||
    !respostas.every((r) => r === 0 || r === 1 || r === 2)
  ) {
    return json({ error: "Confira nome, WhatsApp e a autorização." }, 400);
  }

  const url = process.env.RAIOX_WEBHOOK_URL;
  if (!url) {
    console.error("RAIOX_WEBHOOK_URL não configurada.");
    return json({ error: "Não foi possível salvar agora." }, 503);
  }

  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        nome,
        whatsapp,
        negocio: limpar(d.negocio, 60) || null,
        ramo: limpar(d.ramo, 60) || null,
        // a nota é recalculada aqui, sem confiar no navegador
        nota: Math.round(((respostas as number[]).reduce((a, b) => a + b, 0) / 16) * 100),
        respostas,
        consentimento: true,
      }),
    });
    if (!r.ok) {
      console.error("O n8n recusou a gravação:", r.status);
      return json({ error: "Não foi possível salvar agora." }, 502);
    }
    return json({ ok: true }, 200);
  } catch (erro) {
    console.error("Falha ao falar com o n8n:", erro);
    return json({ error: "Não foi possível salvar agora." }, 502);
  }
}
