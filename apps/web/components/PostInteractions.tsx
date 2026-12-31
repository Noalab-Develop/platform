"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { FaHeart, FaLink, FaLinkedin, FaRegHeart, FaShareNodes, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import type { PostCopy } from "@/lib/posts/copy";
import type { Interactions } from "@/lib/posts/store";

const CONTACT = "noalabconsulting@protonmail.com";
const BUTTON =
  "inline-flex h-9 items-center gap-2 rounded border border-stone-300 bg-white px-3 text-sm text-stone-700 hover:border-[#1e4fa3] hover:text-[#1e4fa3] disabled:opacity-60";
const FIELD = "mt-1 block w-full rounded border border-stone-300 bg-white px-3 py-2 text-base text-stone-800";

// O que este navegador curtiu fica só nele. O código aleatório é criado na primeira curtida e evita contar duas vezes.
const LIKES_KEY = "noalab_likes";
const LIKES_EVENT = "noalab:likes";

interface MyLikes {
  visitor: string;
  slugs: string[];
}

function readRaw(): string | null {
  try {
    return localStorage.getItem(LIKES_KEY);
  } catch {
    return null; // Armazenamento bloqueado pelo navegador.
  }
}

function parseLikes(raw: string | null): MyLikes | null {
  try {
    const value = JSON.parse(raw ?? "null") as MyLikes | null;
    return value && typeof value.visitor === "string" && Array.isArray(value.slugs) ? value : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LIKES_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LIKES_EVENT, onChange);
  };
}

async function post<T>(path: string, body: object): Promise<T | { error: string }> {
  try {
    const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return (await res.json()) as T | { error: string };
  } catch {
    return { error: "unavailable" };
  }
}

function LikeButton({ slug, count, copy }: { slug: string; count: number | undefined; copy: PostCopy }) {
  const mine = parseLikes(useSyncExternalStore(subscribe, readRaw, () => null));
  const liked = mine?.slugs.includes(slug) ?? false;
  const [updated, setUpdated] = useState<number>();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  // O total pode vir do cache de antes da curtida: quem curtiu nunca vê zero.
  const total = Math.max(updated ?? count ?? 0, liked ? 1 : 0);

  async function toggle() {
    setBusy(true);
    setFailed(false);
    const visitor = mine?.visitor ?? crypto.randomUUID();
    const result = await post<{ likes: number }>(`/api/posts/${slug}/like`, { visitor, liked: !liked });
    if ("error" in result) {
      setFailed(true);
    } else {
      const others = mine?.slugs.filter((s) => s !== slug) ?? [];
      try {
        localStorage.setItem(LIKES_KEY, JSON.stringify({ visitor, slugs: liked ? others : [...others, slug] }));
      } catch {
        // Sem armazenamento a curtida vale, mas o botão não lembra dela.
      }
      window.dispatchEvent(new Event(LIKES_EVENT));
      setUpdated(result.likes);
    }
    setBusy(false);
  }

  return (
    <>
      <button type="button" onClick={toggle} disabled={busy || count === undefined} aria-pressed={liked} className={BUTTON}>
        {liked ? <FaHeart aria-hidden="true" className="text-[#9a3412]" /> : <FaRegHeart aria-hidden="true" />}
        {liked ? copy.liked : copy.like}
        <span className="font-mono text-xs tabular-nums">{total}</span>
      </button>
      {failed && <p role="alert" className="order-last w-full text-sm text-[#9a3412]">{copy.likeFailed}</p>}
    </>
  );
}

const noSubscription = () => () => {};

function Share({ url, title, copy }: { url: string; title: string; copy: PostCopy }) {
  const native = useSyncExternalStore(noSubscription, () => typeof navigator.share === "function", () => false);
  const [copied, setCopied] = useState(false);
  const link = encodeURIComponent(url);
  const networks = [
    { name: "LinkedIn", Icon: FaLinkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}` },
    { name: "WhatsApp", Icon: FaWhatsapp, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { name: "X", Icon: FaXTwitter, href: `https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${link}` },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Sem permissão para a área de transferência: os outros botões continuam valendo.
    }
  }

  return (
    <div role="group" aria-label={copy.share} className="flex flex-wrap items-center gap-2 sm:ml-auto">
      {networks.map(({ name, Icon, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${copy.shareOn} ${name}`} title={`${copy.shareOn} ${name}`} className={BUTTON}>
          <Icon aria-hidden="true" />
        </a>
      ))}
      <button type="button" onClick={copyLink} className={BUTTON}>
        <FaLink aria-hidden="true" />
        <span aria-live="polite">{copied ? copy.copied : copy.copyLink}</span>
      </button>
      {native && (
        // Quem fecha o menu do sistema sem escolher rejeita a promessa: não é erro.
        <button type="button" onClick={() => navigator.share({ title, url }).catch(() => {})} className={BUTTON}>
          <FaShareNodes aria-hidden="true" />
          {copy.share}
        </button>
      )}
    </div>
  );
}

function CommentForm({ slug, copy, onPublished }: { slug: string; copy: PostCopy; onPublished: () => void }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; error: boolean }>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setMessage(undefined);
    const result = await post<{ status: "pending" | "published" }>(`/api/posts/${slug}/comments`, Object.fromEntries(new FormData(form)));
    if ("error" in result) {
      setMessage({ text: copy.errors[result.error as keyof PostCopy["errors"]] ?? copy.errors.unavailable, error: true });
    } else {
      form.reset();
      setMessage({ text: copy[result.status], error: false });
      if (result.status === "published") onPublished();
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-4 rounded-md border border-stone-200 bg-white p-5">
      <label className="block text-sm text-stone-700">
        {copy.name}
        <input name="name" required maxLength={60} autoComplete="nickname" className={FIELD} />
      </label>
      <label className="block text-sm text-stone-700">
        {copy.text}
        <textarea name="text" required maxLength={2000} rows={4} className={FIELD} />
      </label>
      {/* Só programas que preenchem tudo escrevem aqui. */}
      <div hidden>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </div>
      <p className="text-xs leading-relaxed text-stone-500">
        {copy.privacy} <a href={`mailto:${CONTACT}`} className="text-[#1e4fa3] hover:underline">{CONTACT}</a>.
      </p>
      <button type="submit" disabled={busy} className="rounded bg-[#0A2540] px-4 py-2 text-sm text-white hover:bg-[#1e4fa3] disabled:opacity-60">
        {busy ? copy.sending : copy.send}
      </button>
      <p role="status" className={`text-sm ${message?.error ? "text-[#9a3412]" : "text-stone-700"} empty:hidden`}>{message?.text}</p>
    </form>
  );
}

interface Props {
  slug: string;
  /** Endereço canônico, usado para compartilhar. */
  url: string;
  title: string;
  lang: string;
  copy: PostCopy;
}

/** Curtir, compartilhar e comentar. A página é estática: os números chegam depois, pela API. */
export function PostInteractions({ slug, url, title, lang, copy }: Props) {
  // undefined: carregando. null: indisponível, e só o compartilhamento aparece.
  const [data, setData] = useState<Interactions | null>();
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let current = true;
    // Depois de publicar, o parâmetro novo evita ler a versão antiga do cache.
    fetch(`/api/posts/${slug}${version ? `?v=${Date.now()}` : ""}`)
      .then((res) => (res.ok ? (res.json() as Promise<Interactions>) : null))
      .catch(() => null)
      .then((value) => {
        if (current) setData((before) => value ?? before ?? null);
      });
    return () => {
      current = false;
    };
  }, [slug, version]);

  const date = new Intl.DateTimeFormat(lang, { dateStyle: "medium" });

  return (
    <div className="mt-10 border-t border-stone-200 pt-6">
      <div className="flex flex-wrap items-center gap-2">
        {data !== null && <LikeButton slug={slug} count={data?.likes} copy={copy} />}
        <Share url={url} title={title} copy={copy} />
      </div>
      {data && (
        <section id="comentarios" className="mt-10 scroll-mt-6">
          <h2 className="font-serif text-2xl font-semibold text-[#0A2540]">
            {copy.comments} <span className="font-mono text-sm font-normal text-stone-500">({data.comments.length})</span>
          </h2>
          {data.comments.length ? (
            <ul className="mt-4 divide-y divide-stone-200">
              {data.comments.map((c) => (
                <li key={c.id} className="py-4">
                  <p className="break-words text-sm text-stone-500">
                    <span className="font-semibold text-stone-800">{c.name}</span>
                    {c.author && <span className="ml-2 rounded bg-[#0A2540] px-1.5 py-0.5 font-mono text-[11px] text-white">{copy.author}</span>}
                    {" · "}
                    <time dateTime={c.at}>{date.format(new Date(c.at))}</time>
                  </p>
                  <p className="mt-1 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-stone-800">{c.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[15px] text-stone-500">{copy.empty}</p>
          )}
          <CommentForm slug={slug} copy={copy} onPublished={() => setVersion((v) => v + 1)} />
        </section>
      )}
    </div>
  );
}
