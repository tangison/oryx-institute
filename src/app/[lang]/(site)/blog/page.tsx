import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/site/page-head";
import { blogPosts } from "@/lib/blog";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

const copy = {
  en: {
    meta: { title: "Oryx Institute Notes", description: "Retained notes from Oryx Institute ventures and research." },
    h1: "Oryx Institute notes.",
    lede: "Kept live off-menu for readers and search.",
    read: "Read the note",
  },
  af: {
    meta: { title: "Notas | Oryx Institute", description: "Behoue notas van Oryx Institute-ventures en navorsing." },
    h1: "Oryx Institute-notas.",
    lede: "Word buite die hoofkieslys vir lesers en soek behou.",
    read: "Read the note",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = langFromParams(await params);
  const m = copy[lang].meta;
  return pageMetadata({
    lang,
    path: "/blog",
    title: m.title,
    description: m.description,
    socialTitle: m.title,
    socialDescription: m.description,
    image: { url: "/brand/og/default.png", width: 1200, height: 630, alt: "Oryx Institute notes" },
  });
}

export default async function BlogIndexPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langFromParams(await params);
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);

  return (
    <>
      <PageHead title={t.h1}><p>{t.lede}</p></PageHead>
      <section className="section" data-sc-act="flow">
        <div className="shell">
          {blogPosts.map((post) => (
            <article className="border-t border-rule py-8" key={post.slug} data-sc-in>
              <p className="meta">{lang === "af" ? post.dateHumanAf : post.dateHuman}</p>
              <h2 className="h-section mt-3">{lang === "af" ? post.titleAf : post.title}</h2>
              <p className="measure mt-4 text-soft">{lang === "af" ? post.descriptionAf : post.description}</p>
              <Link href={A(`/blog/${post.slug}`)} className="btn--quiet mt-6">{t.read} <span className="arr" aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
