import { interactionsEnabled, isStudy } from "./store";

const MAX_BODY = 10_000;

export const fail = (error: "invalid" | "limit" | "unavailable", status: number) => Response.json({ error }, { status });

/** Valida um envio feito pela página de um estudo e devolve o corpo, ou a resposta de erro. */
export async function readSubmission(req: Request, slug: string): Promise<Record<string, unknown> | Response> {
  if (!interactionsEnabled()) return fail("unavailable", 503);
  if (!isStudy(slug)) return fail("invalid", 404);
  // Só a própria página envia: outro site não consegue curtir ou comentar em nome de quem o visita.
  if (req.headers.get("sec-fetch-site") !== "same-origin") return fail("invalid", 403);
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return fail("invalid", 413);
  try {
    const body: unknown = await req.json();
    if (body && typeof body === "object") return body as Record<string, unknown>;
  } catch {
    // JSON malformado: mesma resposta de um corpo inválido.
  }
  return fail("invalid", 400);
}
