"use server";

import { createHash } from "node:crypto";
import { refresh } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_SECONDS, createSession, passwordMatches, sessionValid } from "@/lib/analytics/auth";
import { countLoginAttempt } from "@/lib/analytics/store";
import { approveComment, deleteComment } from "@/lib/posts/store";

const MAX_ATTEMPTS = 10;

function dashboard(form: FormData): string {
  return form.get("locale") === "en" ? "/en/analytics" : "/pt/analytics";
}

export async function signIn(form: FormData) {
  const url = dashboard(form);
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  let attempts: number;
  try {
    attempts = await countLoginAttempt(createHash("sha256").update(ip).digest("hex").slice(0, 16));
  } catch (e) {
    console.error(e);
    redirect(`${url}?erro=indisponivel`);
  }
  if (attempts > MAX_ATTEMPTS) redirect(`${url}?erro=limite`);
  if (!passwordMatches(String(form.get("password") ?? ""))) redirect(`${url}?erro=senha`);

  (await cookies()).set(SESSION_COOKIE, createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  redirect(url);
}

export async function signOut(form: FormData) {
  (await cookies()).delete(SESSION_COOKIE);
  redirect(dashboard(form));
}

/** Aprova ou apaga um comentário. O formulário é público como qualquer endpoint: a sessão é conferida aqui. */
export async function moderateComment(decision: "approve" | "delete", form: FormData) {
  if (!sessionValid((await cookies()).get(SESSION_COOKIE)?.value)) redirect(dashboard(form));
  const id = String(form.get("id") ?? "");
  const slug = String(form.get("slug") ?? "");
  try {
    if (decision === "approve") await approveComment(id);
    else if (decision === "delete") await deleteComment(id, slug);
  } catch (e) {
    // O comentário continua na lista, e a releitura abaixo mostra o estado real.
    console.error(e);
  }
  refresh();
}
