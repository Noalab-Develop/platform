import { randomUUID } from "node:crypto";
import { authConfigured, clientCode } from "@/lib/analytics/auth";
import { networkOf } from "@/lib/analytics/requests";
import { countInWindow, pipeline, storeConfigured } from "@/lib/analytics/store";
import { studies } from "@/lib/content";

/*
 * Curtidas e comentários dos estudos, no mesmo Redis do analytics. PT e EN dividem os mesmos números.
 *   likes:SLUG          conjunto com o código aleatório de cada visitante que curtiu (visitor.ts)
 *   comments:post:SLUG  hash id -> comentário aprovado (JSON)
 *   comments:pending    hash id -> comentário à espera de aprovação (JSON)
 *   limit:TIPO:CÓDIGO   contador de uso por cliente, que expira em uma hora
 *
 * Do comentário só ficam o nome informado, o texto e a data. O IP não é gravado: os limites usam um código
 * derivado dele. Nada aparece no site antes de ser aprovado no painel.
 */
export const MAX_NAME = 60;
export const MAX_TEXT = 2000;
const MAX_PENDING = 200;
const LIMIT_WINDOW_SECONDS = 60 * 60;
const LIMITS = { like: 30, comment: 5 };
const PENDING = "comments:pending";

export interface Comment {
  id: string;
  slug: string;
  name: string;
  text: string;
  /** Momento, em ISO 8601 (UTC). */
  at: string;
  /** Escrito por quem estava conectado ao painel. */
  author?: true;
}

export type PublicComment = Omit<Comment, "slug">;

export interface Interactions {
  likes: number;
  /** Se quem pediu já curtiu. */
  liked: boolean;
  comments: PublicComment[];
}

/** Sem o painel não há como moderar, então os dois precisam estar configurados. Prévias não gravam nada. */
export function interactionsEnabled(): boolean {
  const env = process.env.VERCEL_ENV;
  return storeConfigured() && authConfigured() && (!env || env === "production");
}

export function isStudy(slug: string): boolean {
  return studies.some((s) => s.slug === slug);
}

const likesKey = (slug: string) => `likes:${slug}`;
const commentsKey = (slug: string) => `comments:post:${slug}`;

const parse = (values: unknown) =>
  ((values ?? []) as string[]).map((v) => JSON.parse(v) as Comment).sort((a, b) => a.at.localeCompare(b.at));

export async function withinLimit(kind: keyof typeof LIMITS, headers: Headers): Promise<boolean> {
  const ip = headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  // Uma conexão IPv6 tem endereços de sobra para burlar o limite: conta pela rede.
  const client = clientCode(ip.includes(":") ? networkOf(ip) : ip);
  return (await countInWindow(`limit:${kind}:${client}`, LIMIT_WINDOW_SECONDS)) <= LIMITS[kind];
}

export async function readInteractions(slug: string, visitor: string | null): Promise<Interactions> {
  const [likes, comments, liked] = await pipeline([
    ["SCARD", likesKey(slug)],
    ["HVALS", commentsKey(slug)],
    ...(visitor ? [["SISMEMBER", likesKey(slug), visitor]] : []),
  ]);
  return {
    likes: Number(likes),
    liked: Number(liked ?? 0) === 1,
    comments: parse(comments).map(({ id, name, text, at, author }) => ({ id, name, text, at, author })),
  };
}

/** Marca ou desmarca a curtida de um visitante e devolve o total. Repetir o pedido não muda o resultado. */
export async function setLike(slug: string, visitor: string, liked: boolean): Promise<number> {
  const [, likes] = await pipeline([[liked ? "SADD" : "SREM", likesKey(slug), visitor], ["SCARD", likesKey(slug)]]);
  return Number(likes);
}

/** Tira controles e caracteres que invertem a direção do texto. */
function clean(value: string): string {
  return value.replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n]|[\u202a-\u202e\u2066-\u2069]/gu, "");
}

/** Devolve o nome e o texto limpos, ou null se não servirem. */
export function parseComment(name: unknown, text: unknown): { name: string; text: string } | null {
  if (typeof name !== "string" || typeof text !== "string") return null;
  const n = clean(name).replace(/\s+/g, " ").trim();
  const t = clean(text).replace(/\n{3,}/g, "\n\n").trim();
  return n && t && n.length <= MAX_NAME && t.length <= MAX_TEXT ? { name: n, text: t } : null;
}

/** Guarda o comentário. O do autor do site sai publicado; os outros esperam aprovação. */
export async function addComment(
  slug: string,
  content: { name: string; text: string },
  author: boolean,
): Promise<"published" | "pending" | "full"> {
  const comment: Comment = { id: randomUUID(), slug, ...content, at: new Date().toISOString(), ...(author && { author }) };
  if (!author) {
    const [waiting] = await pipeline([["HLEN", PENDING]]);
    if (Number(waiting) >= MAX_PENDING) return "full";
  }
  await pipeline([["HSET", author ? commentsKey(slug) : PENDING, comment.id, JSON.stringify(comment)]]);
  return author ? "published" : "pending";
}

export interface Moderation {
  pending: Comment[];
  /** Do mais novo para o mais antigo. */
  published: Comment[];
}

export async function readModeration(): Promise<Moderation> {
  const [pending, ...published] = await pipeline([["HVALS", PENDING], ...studies.map((s) => ["HVALS", commentsKey(s.slug)])]);
  return { pending: parse(pending), published: parse(published.flat()).reverse() };
}

export async function approveComment(id: string): Promise<void> {
  const [value] = await pipeline([["HGET", PENDING, id]]);
  if (typeof value !== "string") return;
  const { slug } = JSON.parse(value) as Comment;
  // Publica antes de tirar da fila: se algo falhar no meio, o comentário não se perde.
  await pipeline([["HSET", commentsKey(slug), id, value]]);
  await pipeline([["HDEL", PENDING, id]]);
}

export async function deleteComment(id: string, slug: string): Promise<void> {
  await pipeline([["HDEL", PENDING, id], ["HDEL", commentsKey(slug), id]]);
}
