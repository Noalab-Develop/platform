import { cookies } from "next/headers";
import { SESSION_COOKIE, sessionValid } from "@/lib/analytics/auth";
import { isKnownPath } from "@/lib/analytics/pages";
import { recordView, storeConfigured } from "@/lib/analytics/store";

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|monitor|curl|wget|python|axios|node-fetch/i;

/** Registra um acesso. O corpo é o caminho da página, enviado pelo componente PageViews. */
export async function POST(req: Request) {
  const done = new Response(null, { status: 204 });

  // Prévias e ambiente de desenvolvimento da Vercel não entram na conta.
  const env = process.env.VERCEL_ENV;
  if (!storeConfigured() || (env && env !== "production")) return done;
  if (req.headers.get("sec-fetch-site") !== "same-origin") return done;
  if (BOTS.test(req.headers.get("user-agent") ?? "bot")) return done;
  if (Number(req.headers.get("content-length") ?? 0) > 500) return done;

  const path = await req.text();
  if (!isKnownPath(path)) return done;
  // Quem está conectado ao painel é o dono do site.
  if (sessionValid((await cookies()).get(SESSION_COOKIE)?.value)) return done;

  try {
    await recordView(path);
  } catch (e) {
    console.error(e);
  }
  return done;
}
