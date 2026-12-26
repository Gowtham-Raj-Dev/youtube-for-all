import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { SiteFooter, SiteHeader } from "../components/Site";
import { Button } from "../components/ui";
import seo from "../seo-pages.json";

/** Keyword pages: the entries of seo-pages.json that have a "label". The build writes the same text into each page's HTML. */
type UseEntry = { label: string; h1: string; body: string; more: { h2: string; p: string }[] };

export const USE_PAGES = Object.entries(seo.public).flatMap(([path, page]) => ("label" in page ? [{ path, ...(page as UseEntry) }] : []));

/** Links to every keyword page. */
export function PopularUses({ except }: { except?: string }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {USE_PAGES.filter((p) => p.path !== except).map((p) => (
        <li key={p.path}>
          <Link to={p.path} className="inline-block rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-muted transition hover:border-accent/40 hover:text-fg">
            {p.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function UsePage({ path }: { path: string }) {
  const page = USE_PAGES.find((p) => p.path === path)!;
  return (
    <div className="flex min-h-dvh flex-col pt-16">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{page.h1}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{page.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/login"><Button size="lg" variant="primary">Start free <ArrowRight className="size-4" /></Button></Link>
          <Link to="/#how"><Button size="lg" variant="secondary">How it works</Button></Link>
        </div>
        {page.more.map((s) => (
          <section key={s.h2} className="mt-10">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{s.h2}</h2>
            <p className="mt-3 leading-relaxed text-muted">{s.p}</p>
          </section>
        ))}
        <section className="mt-14 border-t border-line pt-8">
          <h2 className="mb-4 text-lg font-bold">More you can do</h2>
          <PopularUses except={path} />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
