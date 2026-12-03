import Link from "next/link";

export function Tags({ locale, tags }: { locale: string; tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <Link
          key={t}
          href={`/${locale}/tags/${t}`}
          className="rounded border border-stone-300 bg-white px-1.5 py-0.5 font-mono text-[12px] text-stone-600 hover:border-[#1e4fa3] hover:text-[#1e4fa3]"
        >
          #{t}
        </Link>
      ))}
    </div>
  );
}
