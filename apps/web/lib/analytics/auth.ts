import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "noalab_analytics";
export const SESSION_SECONDS = 30 * 24 * 60 * 60;

/** Senha do painel. Trocar a senha encerra todas as sessões, porque ela também assina o cookie. */
function password(): string | null {
  return process.env.ANALYTICS_PASSWORD || null;
}

export function authConfigured(): boolean {
  return password() !== null;
}

function sign(secret: string, value: string): Buffer {
  return createHmac("sha256", secret).update(value).digest();
}

export function passwordMatches(given: string): boolean {
  const expected = password();
  // Compara os HMACs, que têm sempre o mesmo tamanho, em tempo constante.
  return expected !== null && timingSafeEqual(sign(expected, given), sign(expected, expected));
}

/** Código que representa um cliente nos limites de uso, sem revelar o IP a quem não tem a senha. */
export function clientCode(address: string): string {
  const secret = password();
  if (!secret) throw new Error("Analytics: ANALYTICS_PASSWORD não configurada");
  return sign(secret, `client:${address}`).toString("hex").slice(0, 32);
}

/** Valor do cookie: "validade.assinatura". */
export function createSession(): string {
  const secret = password();
  if (!secret) throw new Error("Analytics: ANALYTICS_PASSWORD não configurada");
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return `${expires}.${sign(secret, `session:${expires}`).toString("hex")}`;
}

export function sessionValid(cookie: string | undefined): boolean {
  const secret = password();
  const [expires, signature] = cookie?.split(".") ?? [];
  if (!secret || !expires || !signature || !(Number(expires) > Date.now())) return false;
  const given = Buffer.from(signature, "hex");
  const expected = sign(secret, `session:${expires}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
