import Link from "next/link";
import { pageLabel } from "@/lib/analytics/pages";
import { postsCopy } from "@/lib/posts/copy";
import type { Comment, Moderation } from "@/lib/posts/store";
import type { Locale } from "@/locales";
import { moderateComment } from "./actions";

const BUTTON = "rounded border px-3 py-1 text-sm";

function Item({ comment, locale, pending }: { comment: Comment; locale: Locale; pending: boolean }) {
  const c = postsCopy[locale].moderation;
  const page = `/estudos/${comment.slug}`;
  const when = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Sao_Paulo",
  });
  return (
    <li className="py-4 first:pt-0 last:pb-0">
      <p className="break-words text-sm text-stone-500">
        <span className="font-semibold text-stone-800">{comment.name}</span> · {when.format(new Date(comment.at))} ·{" "}
        <Link href={`/${locale}${page}#comentarios`} prefetch={false} className="text-[#1e4fa3] hover:underline">
          {pageLabel(page, locale)}
        </Link>
      </p>
      <p className="mt-1 whitespace-pre-wrap break-words text-[15px] text-stone-800">{comment.text}</p>
      <form className="mt-2 flex gap-2">
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="id" value={comment.id} />
        <input type="hidden" name="slug" value={comment.slug} />
        {pending && (
          <button type="submit" formAction={moderateComment.bind(null, "approve")} className={`${BUTTON} border-[#0A2540] bg-[#0A2540] text-white hover:bg-[#1e4fa3]`}>
            {c.approve}
          </button>
        )}
        <button type="submit" formAction={moderateComment.bind(null, "delete")} className={`${BUTTON} border-stone-300 bg-white text-[#9a3412] hover:border-[#9a3412]`}>
          {c.remove}
        </button>
      </form>
    </li>
  );
}

export function Comments({ moderation, locale }: { moderation: Moderation | null; locale: Locale }) {
  const c = postsCopy[locale].moderation;
  return (
    <section id="comentarios" className="scroll-mt-6">
      <h2 className="font-serif text-2xl font-semibold text-[#0A2540]">{c.title}</h2>
      {!moderation ? (
        <p role="alert" className="mt-3 text-[#9a3412]">{c.unavailable}</p>
      ) : (
        <div className="mt-4 space-y-4 rounded-md border border-stone-200 bg-white p-5">
          <h3 className="font-mono text-xs uppercase tracking-wide text-[#9a3412]">{c.pending} ({moderation.pending.length})</h3>
          {moderation.pending.length ? (
            <ul className="divide-y divide-stone-100">
              {moderation.pending.map((x) => <Item key={x.id} comment={x} locale={locale} pending />)}
            </ul>
          ) : (
            <p className="text-sm text-stone-500">{c.nonePending}</p>
          )}
          {moderation.published.length > 0 && (
            <details className="border-t border-stone-200 pt-4">
              <summary className="cursor-pointer text-sm text-[#1e4fa3]">{c.published} ({moderation.published.length})</summary>
              <ul className="mt-4 divide-y divide-stone-100">
                {moderation.published.map((x) => <Item key={x.id} comment={x} locale={locale} pending={false} />)}
              </ul>
            </details>
          )}
        </div>
      )}
    </section>
  );
}
