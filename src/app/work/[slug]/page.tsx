import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCase, nextCase } from "@/content/caseStudies";
import { proofs } from "@/content/proofs";
import { site } from "@/content/site";
import Poster from "@/components/work/Poster";
import Blocks from "@/components/work/Blocks";
import StatTriplet from "@/components/charts/StatTriplet";
import Tag from "@/components/ui/Tag";
import { ProofProvider, ViewProofButton } from "@/components/work/ProofContext";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  const title = `${c.filmTitle}: ${c.client}`;
  return {
    title,
    description: c.description,
    alternates: { canonical: `work/${c.slug}/` },
    openGraph: {
      type: "article",
      title: `${title} · Aina Noor`,
      description: c.description,
      images: [{ url: `og/og-${c.slug}.png`, width: 1200, height: 630, alt: `${c.filmTitle}: ${c.client}` }],
    },
    twitter: { card: "summary_large_image", title: `${title} · Aina Noor`, description: c.description, images: [`og/og-${c.slug}.png`] },
  };
}

function Act({ n, title, id, scene, children }: { n: string; title: string; id: string; scene: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} data-scene={scene} data-scene-title={`${n} · ${title}`.toUpperCase()} className="px-[4vw] py-[12vh] border-t border-rule">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mono text-graphite-text" data-reveal>{n}</p>
          <h2 id={id} className="display text-[clamp(2.4rem,5vw,4.6rem)] mt-2" data-split="lines">{title}</h2>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const index = caseStudies.findIndex((x) => x.slug === slug);
  const next = nextCase(slug);
  const caseProofs = c.proofIds.map((id) => proofs[id]);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${c.filmTitle}: ${c.client}`,
    headline: `${c.client} case study`,
    description: c.description,
    url: `${site.siteUrl}/work/${c.slug}/`,
    creator: { "@type": "Person", name: site.name, url: `${site.siteUrl}/` },
    about: c.client,
    genre: c.genre,
    keywords: c.channels.join(", "),
    image: `${site.siteUrl}/og/og-${c.slug}.png`,
  };

  return (
    <ProofProvider proofs={caseProofs}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* 1 · Title card */}
        <section
          aria-labelledby="case-title"
          data-scene="01"
          data-scene-title="TITLE CARD"
          className="px-[4vw] pt-[calc(6vh+80px)] lg:pt-[calc(var(--letterbox-gap)+8vh)] pb-[10vh]"
        >
          <Link href="/#feature-presentations" className="mono link-u text-graphite-text" data-cursor="BACK">← All features</Link>
          <div className="mt-10 grid gap-12 lg:grid-cols-12 items-end">
            <div className="lg:col-span-4 max-w-[420px] w-full">
              <Poster c={c} index={index} headingLevel="p" />
            </div>
            <div className="lg:col-span-8">
              <p className="mono text-graphite-text" data-reveal>{c.format === "Short film" ? "A short film" : "A feature presentation"} · {c.genre}</p>
              <h1 id="case-title" className="display text-[clamp(3.4rem,10vw,10rem)] mt-4">
                <em>{c.filmTitle}</em>
                <span className="block text-[0.42em] not-italic mt-4 leading-[1]">{c.client}</span>
              </h1>
              <p className="text-[clamp(1.15rem,1.8vw,1.45rem)] leading-[1.45] mt-8 measure" data-reveal>{c.logline}</p>
              <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 border-t border-ink pt-6 text-[16px]">
                <div><dt className="mono mono-sm text-graphite-text">Client</dt><dd className="mt-1">{c.client} · {c.location}</dd></div>
                <div><dt className="mono mono-sm text-graphite-text">Role</dt><dd className="mt-1">{c.role}</dd></div>
                <div><dt className="mono mono-sm text-graphite-text">Dates</dt><dd className="mt-1">{c.dates}</dd></div>
                <div><dt className="mono mono-sm text-graphite-text">Channels</dt><dd className="mt-1">{c.channels.join(" · ")}</dd></div>
              </dl>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ViewProofButton />
                {!caseProofs.length && c.kpi.tag === "reported" && (
                  <p className="mono mono-sm text-graphite-text">Results as reported · screenshots to come</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2 · Act I */}
        <Act n="Act I" title="The Brief" id="act-1" scene="02">
          <div className="grid gap-6 measure text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.55]">
            {c.brief.problem.map((p) => <p key={p} data-reveal>{p}</p>)}
          </div>
          {c.brief.baseline && (
            <div className="mt-10">
              <p className="mono text-graphite-text mb-3">The baseline</p>
              <ul className="flex flex-wrap gap-3">
                {c.brief.baseline.map((b) => <li key={b} className="mono border border-ink rounded-full px-3.5 py-1.5">{b}</li>)}
              </ul>
              <div className="mt-4"><Tag tag="reported" /></div>
            </div>
          )}
        </Act>

        {/* 3 · Act II */}
        <Act n="Act II" title="The Strategy" id="act-2" scene="03">
          <p className="display italic text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.1]" data-split="lines">{c.strategy.insight}</p>
          <ol className="mt-10 grid gap-4">
            {c.strategy.plan.map((p, i) => (
              <li key={p} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-rule pt-4" data-reveal>
                <span className="mono text-graphite-text">{String(i + 1).padStart(2, "0")}</span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
          <figure className="mt-12">
            <figcaption className="mono mono-sm text-graphite-text mb-4">Channel diagram</figcaption>
            <ol className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0" aria-label="Channel flow">
              {c.strategy.diagram.map((d, i) => (
                <li key={d} className="flex flex-col sm:flex-row sm:items-center">
                  <span className={`mono px-4 py-3 border ${i === c.strategy.diagram.length - 1 ? "bg-ink text-paper border-ink" : "border-ink"}`}>{d}</span>
                  {i < c.strategy.diagram.length - 1 && (
                    <span aria-hidden="true" className="text-vermilion px-3 py-1 sm:py-0 self-start sm:self-auto ml-6 sm:ml-0">
                      <span className="hidden sm:inline">⟶</span><span className="sm:hidden">↓</span>
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </figure>
        </Act>

        {/* 4 · Act III (skipped when thin) */}
        {c.execution && (
          <Act n="Act III" title="The Execution" id="act-3" scene="04">
            <ul className="grid gap-4">
              {c.execution.done.map((d) => (
                <li key={d} className="grid grid-cols-[1.5rem_1fr] gap-3 border-t border-rule pt-4" data-reveal>
                  <span aria-hidden="true" className="mt-[0.6em] w-1.5 h-1.5 bg-vermilion" /><span>{d}</span>
                </li>
              ))}
            </ul>
            {c.execution.tests && (
              <div className="mt-10 bg-paper-2 p-6 rounded-[3px]" data-reveal>
                <p className="mono text-graphite-text mb-2">Tests run</p>
                {c.execution.tests.map((t) => <p key={t} className="text-[17px]">{t}</p>)}
              </div>
            )}
          </Act>
        )}

        {/* 5 · Box Office */}
        <section aria-labelledby="results" data-scene="05" data-scene-title="BOX OFFICE · RESULTS" className="px-[4vw] py-[12vh] border-t border-rule">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mono text-graphite-text" data-reveal>Box Office</p>
              <h2 id="results" className="display text-[clamp(2.8rem,7vw,6.5rem)] mt-2" data-split="lines">The <em>results</em></h2>
            </div>
            <ViewProofButton />
          </div>
          {c.results.lede && <p className="text-graphite-text mt-6 measure" data-reveal>{c.results.lede}</p>}
          {c.results.totals && <div className="mt-10"><StatTriplet items={c.results.totals} size="lg" /></div>}

          <div className="mt-[10vh] grid gap-[12vh]">
            {c.results.chapters.map((ch) => (
              <article key={ch.id} aria-labelledby={`ch-${ch.id}`} className="grid gap-8 lg:grid-cols-12">
                <header className="lg:col-span-3">
                  <div className="lg:sticky lg:top-[14vh]">
                    <p className="mono mono-sm text-graphite-text">{ch.kicker}</p>
                    <h3 id={`ch-${ch.id}`} className="display text-[clamp(2rem,3.4vw,3rem)] mt-2 leading-[1]">{ch.title}</h3>
                    {ch.subtitle && <p className="mono mono-sm text-graphite-text mt-3">{ch.subtitle}</p>}
                  </div>
                </header>
                <div className="lg:col-span-9"><Blocks blocks={ch.blocks} chapterId={ch.id} /></div>
              </article>
            ))}
          </div>
        </section>

        {/* 6 · Up next */}
        <section aria-labelledby="up-next" data-scene="06" data-scene-title="UP NEXT" className="bg-ink text-paper px-[4vw] py-[14vh]">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="mono text-paper-dim">Up next</p>
              <h2 id="up-next" className="display text-[clamp(3rem,8vw,7.5rem)] mt-3"><em>{next.filmTitle}</em></h2>
              <p className="mt-4 text-paper-dim measure">{next.logline}</p>
              <Link href="/#final-scene" className="btn btn-ghost-light mt-8" data-cursor="BOOK">Make your brand the next feature →</Link>
            </div>
            <div className="lg:col-span-4 lg:col-start-8 max-w-[380px] w-full">
              <Poster c={next} index={caseStudies.findIndex((x) => x.slug === next.slug)} />
            </div>
          </div>
        </section>
      </main>
    </ProofProvider>
  );
}
