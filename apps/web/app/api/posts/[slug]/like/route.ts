import { fail, readSubmission } from "@/lib/posts/request";
import { setLike, withinLimit } from "@/lib/posts/store";

const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** Curte ou descurte. O corpo é { visitor, liked }, com o código aleatório criado no navegador. */
export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const body = await readSubmission(req, slug);
  if (body instanceof Response) return body;
  const { visitor, liked } = body;
  if (typeof visitor !== "string" || !UUID.test(visitor) || typeof liked !== "boolean") return fail("invalid", 400);
  try {
    if (!(await withinLimit("like", req.headers))) return fail("limit", 429);
    return Response.json({ likes: await setLike(slug, visitor, liked) });
  } catch (e) {
    console.error(e);
    return fail("unavailable", 503);
  }
}
