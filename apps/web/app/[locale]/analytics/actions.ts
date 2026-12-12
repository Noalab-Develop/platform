"use server";

import { createHash } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_SECONDS, createSession, passwordMatches } from "@/lib/analytics/auth";
import { countLoginAttempt } from "@/lib/analytics/store";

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
