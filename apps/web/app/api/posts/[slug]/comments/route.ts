import { cookies } from "next/headers";
import { SESSION_COOKIE, sessionValid } from "@/lib/analytics/auth";
import { fail, readSubmission } from "@/lib/posts/request";
import { addComment, parseComment, withinLimit } from "@/lib/posts/store";

/** Recebe um comentário: { name, text, website }. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const body = await readSubmission(req, slug);
  if (body instanceof Response) return body;
  const content = parseComment(body.name, body.text);
  if (!content) return fail("invalid", 400);
  // Campo que as pessoas não veem: se veio preenchido, é envio automático e o comentário é descartado.
  if (body.website) return Response.json({ status: "pending" });
  try {
    // Quem está conectado ao painel é o dono do site.
    const author = sessionValid((await cookies()).get(SESSION_COOKIE)?.value);
    if (!author && !(await withinLimit("comment", req.headers))) return fail("limit", 429);
    const status = await addComment(slug, content, author);
    return status === "full" ? fail("unavailable", 503) : Response.json({ status });
  } catch (e) {
    console.error(e);
    return fail("unavailable", 503);
  }
}
