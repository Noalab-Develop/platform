import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { explain } from "@/lib/vulns/explain";
import { NVD_TAG, getFeed } from "@/lib/vulns/nvd";
import { nvdUrl } from "@/lib/vulns/copy";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";
// As consultas ao NVD podem levar dezenas de segundos.
export const maxDuration = 60;

function authorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/**
 * Gatilho do feed, chamado pelo agendamento (GitHub Actions, de hora em hora).
 * Busca o NVD sem cache, invalida a página e o RSS e devolve a lista atual, que o agendamento
 * compara com a anterior para avisar das CVEs novas.
 */
export async function GET(req: Request) {
  if (!authorized(req)) return new Response("unauthorized", { status: 401 });

  const feed = await getFeed({ fresh: true });
  if (feed.items.length === 0 && feed.partial) {
    return Response.json({ error: "NVD indisponível" }, { status: 502 });
  }
  // "max" = stale-while-revalidate: a próxima visita recebe a versão atual e dispara a regeneração.
  // Expirar na hora (expire: 0) apaga a entrada, e uma rota com dynamicParams = false responde 404.
  revalidateTag(NVD_TAG, "max");

  return Response.json({
    generatedAt: feed.generatedAt,
    partial: feed.partial,
    items: feed.items.map((a) => ({
      id: a.id,
      score: a.score ?? null,
      severity: a.severity ?? null,
      kev: Boolean(a.kev),
      title: explain(a, "pt").title,
      url: `${SITE_URL}/pt/vulnerabilidades#${a.id}`,
      nvd: nvdUrl(a.id),
    })),
  });
}
