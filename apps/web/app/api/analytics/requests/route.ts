import { cookies } from "next/headers";
import { SESSION_COOKIE, sessionValid } from "@/lib/analytics/auth";
import { MAX_COUNTED_PER_DAY, MAX_PER_DAY, MAX_PER_SOURCE, RETENTION_DAYS, readLog, type DayLog } from "@/lib/analytics/requests";
import { storeConfigured, today } from "@/lib/analytics/store";

const COLUMNS = ["at", "label", "method", "host", "path", "network", "country", "asn", "agent", "ja4", "referer", "contentType"] as const;
const localTime = new Intl.DateTimeFormat("sv-SE", { dateStyle: "short", timeStyle: "medium", timeZone: "America/Sao_Paulo" });

/** Célula de CSV. O apóstrofo impede que a planilha execute como fórmula um texto escrito pelo cliente. */
function cell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

async function* csv(days: AsyncGenerator<DayLog>) {
  // O BOM faz o Excel reconhecer o UTF-8.
  yield `\uFEFFat_brasilia,${COLUMNS.join(",")}\r\n`;
  for await (const { requests } of days) {
    yield requests.map((r) => [localTime.format(new Date(r.at)), ...COLUMNS.map((c) => r[c] ?? "")].map(cell).join(",") + "\r\n").join("");
  }
}

async function* json(days: AsyncGenerator<DayLog>) {
  const meta = {
    generatedAt: new Date().toISOString(),
    timestamps: "UTC",
    dayBoundary: "America/Sao_Paulo",
    retentionDays: RETENTION_DAYS,
    dailyLimits: { counted: MAX_COUNTED_PER_DAY, detailed: MAX_PER_DAY, detailedPerSource: MAX_PER_SOURCE },
  };
  yield `{"meta":${JSON.stringify(meta)},"days":[`;
  let separator = "\n";
  for await (const { day, total, requests } of days) {
    yield separator + JSON.stringify({ day, total, detailed: requests.length, requests });
    separator = ",\n";
  }
  yield "\n]}\n";
}

/** Exporta o registro completo dos pedidos observados. Só com a sessão do painel. */
export async function GET(req: Request) {
  if (!storeConfigured() || !sessionValid((await cookies()).get(SESSION_COOKIE)?.value)) {
    return new Response("Unauthorized", { status: 401 });
  }
  const format = new URL(req.url).searchParams.get("formato") === "json" ? "json" : "csv";
  const chunks = format === "json" ? json(readLog()) : csv(readLog());
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { done, value } = await chunks.next();
      if (done) controller.close();
      else controller.enqueue(encoder.encode(value));
    },
  });
  return new Response(body, {
    headers: {
      "Content-Type": format === "json" ? "application/json; charset=utf-8" : "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="requests-${today()}.${format}"`,
      "Cache-Control": "no-store",
    },
  });
}
