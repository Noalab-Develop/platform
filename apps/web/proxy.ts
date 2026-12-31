import { NextResponse } from "next/server";
import type { NextFetchEvent, NextRequest } from "next/server";
import { describeRequest, isWatched, recordRequest } from "@/lib/analytics/requests";

// O "next start" passa duas vezes por aqui quando o pedido termina em 404. O valor aleatório marca
// o pedido já registrado sem que um cliente consiga imitar a marca.
const SEEN_HEADER = "x-request-seen";
const seen = crypto.randomUUID();

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname, search } = request.nextUrl;
  const watched = isWatched(pathname + search) && request.headers.get(SEEN_HEADER) !== seen;
  // O registro corre em segundo plano e o pedido segue o caminho normal, com a resposta de sempre.
  if (watched) event.waitUntil(recordRequest(describeRequest(request)).catch(console.error));

  if (pathname !== "/") {
    if (!watched) return NextResponse.next();
    const headers = new Headers(request.headers);
    headers.set(SEEN_HEADER, seen);
    return NextResponse.next({ request: { headers } });
  }

  const acceptLanguage = request.headers.get("accept-language") ?? "";

  // Extrai o idioma principal (ex: "pt-BR,pt;q=0.9,en;q=0.8" → "pt")
  const primaryLang = acceptLanguage
    .split(",")[0]
    ?.split(";")[0]
    ?.split("-")[0]
    ?.toLowerCase()
    .trim() ?? "";

  const locale = primaryLang === "pt" ? "pt" : "en";

  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = {
  // A "/" e o que não é página, arquivo ou API do site.
  matcher: [
    "/",
    "/((?!_next/|(?:pt|en)(?:[/.]|$)|api/(?:analytics|posts|vulnerabilidades)/|icons/|weather/|(?:sw\\.js|offline\\.html|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt|manifest\\.webmanifest)$).+)",
  ],
};
