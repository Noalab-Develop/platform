import { fail } from "@/lib/posts/request";
import { interactionsEnabled, isStudy, readInteractions } from "@/lib/posts/store";
import { readVisitor } from "@/lib/posts/visitor";

/** Total de curtidas e comentários aprovados de um estudo. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isStudy(slug)) return fail("invalid", 404);
  if (!interactionsEnabled()) return fail("unavailable", 503);
  try {
    return Response.json(await readInteractions(slug, await readVisitor()), {
      // A resposta muda por visitante e o total precisa estar sempre atual.
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (e) {
    console.error(e);
    return fail("unavailable", 503);
  }
}
