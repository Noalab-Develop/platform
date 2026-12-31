import { fail } from "@/lib/posts/request";
import { interactionsEnabled, isStudy, readInteractions } from "@/lib/posts/store";

/** Total de curtidas e comentários aprovados de um estudo. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isStudy(slug)) return fail("invalid", 404);
  if (!interactionsEnabled()) return fail("unavailable", 503);
  try {
    return Response.json(await readInteractions(slug), {
      // Um cache curto na borda poupa a cota do Redis em picos de acesso.
      headers: { "Cache-Control": "public, max-age=0, s-maxage=30" },
    });
  } catch (e) {
    console.error(e);
    return fail("unavailable", 503);
  }
}
