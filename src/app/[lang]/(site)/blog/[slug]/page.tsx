import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogPostBody } from "@/components/site/blog-body";
import { blogPosts, getPost } from "@/lib/blog";
import { langFromParams } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const copy = {
  en: {
    eyebrow: "Oryx Institute notes",
    ventures: "Ventures",
    enquire: "Enquire",
  },
  af: {
    eyebrow: "Notas van Oryx Institute",
    ventures: "Ondernemings",
    enquire: "Doen navraag",
  },
} as const;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang: raw, slug } = await params;
  const lang = langFromParams({ lang: raw });
  const post = getPost(slug);
  if (!post) return {};
  const title = lang === "af" ? post.titleAf : post.title;
  const description = lang === "af" ? post.descriptionAf : post.description;
  return pageMetadata({
    lang,
    path: `/blog/${slug}`,
    title,
    description,
    socialTitle: title,
    socialDescription: description,
    type: "article",
    image: { url: post.ogImage, width: 1510, height: 1041, alt: post.ogImageAlt },
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: raw, slug } = await params;
  const lang = langFromParams({ lang: raw });
  const post = getPost(slug);
  if (!post) notFound();
  const t = copy[lang];
  const A = (path: string) => (lang === "af" ? `/af${path}` : path);
  const title = lang === "af" ? post.titleAf : post.title;
  const description = lang === "af" ? post.descriptionAf : post.description;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    author: { "@type": "Organization", name: "Oryx Institute" },
    publisher: { "@type": "Organization", name: "Oryx Institute" },
    mainEntityOfPage: `${site.url}${A(`/blog/${slug}`)}`,
  };

  return (
    <article className="section" data-sc-act="flow">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell">
        <header className="border-t border-rule pt-14" data-sc-in>
          <p className="eyebrow eyebrow--ink">{t.eyebrow}</p>
          <h1 className="h-display mt-5 max-w-[22ch]">{title}</h1>
          <p className="lede measure mt-6">{description}</p>
        </header>
        <div className="border-t border-rule pt-12" data-sc-in>
          <BlogPostBody body={lang === "af" ? post.bodyAf : post.bodyEn} images={post.images} />
        </div>
        <footer className="mt-14 flex flex-wrap gap-5 border-t border-rule pt-8">
          <Link href={A("/ventures")} className="btn--quiet">{t.ventures} <span className="arr" aria-hidden="true">→</span></Link>
          <Link href={A("/enquire")} className="btn">{t.enquire}</Link>
        </footer>
      </div>
    </article>
  );
}
