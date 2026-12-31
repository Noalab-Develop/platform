import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";

/*
 * Código aleatório que faz cada aparelho contar uma curtida só, sem login. Não diz nada sobre a pessoa e só é
 * criado na primeira curtida. É um cookie do servidor porque alguns navegadores apagam em poucos dias o que a
 * página guarda por JavaScript.
 */
const VISITOR_COOKIE = "noalab_visitor";
// 400 dias é o máximo que os navegadores aceitam; cada curtida renova o prazo.
const VISITOR_SECONDS = 400 * 24 * 60 * 60;
const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export async function readVisitor(): Promise<string | null> {
  const value = (await cookies()).get(VISITOR_COOKIE)?.value;
  return value && UUID.test(value) ? value : null;
}

/** Devolve o código do visitante, criando um se preciso, e renova o cookie. */
export async function ensureVisitor(): Promise<string> {
  const visitor = (await readVisitor()) ?? randomUUID();
  (await cookies()).set(VISITOR_COOKIE, visitor, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/posts",
    maxAge: VISITOR_SECONDS,
  });
  return visitor;
}
