import { fail, readSubmission } from "@/lib/posts/request";
import { setLike, withinLimit } from "@/lib/posts/store";
import { ensureVisitor } from "@/lib/posts/visitor";

/** Curte ou descurte. O corpo é { liked }; quem curtiu vem do cookie. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const body = await readSubmission(req, slug);
  if (body instanceof Response) return body;
  const { liked } = body;
  if (typeof liked !== "boolean") return fail("invalid", 400);
  try {
    if (!(await withinLimit("like", req.headers))) return fail("limit", 429);
    return Response.json({ likes: await setLike(slug, await ensureVisitor(), liked), liked });
  } catch (e) {
    console.error(e);
    return fail("unavailable", 503);
  }
}
