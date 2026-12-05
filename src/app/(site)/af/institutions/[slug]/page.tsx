import type { Metadata } from "next";
import { INSTITUTIONS } from "../../../../../data/site";
import { InstitutionDetailPage } from "../../../../../views/InstitutionDetailPage";

export function generateStaticParams() {
  return INSTITUTIONS["af"].map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = INSTITUTIONS["af"].find((i) => i.slug === slug);
  const code = item ? item.code : slug.toUpperCase();
  return {
    title: `${code}, public reference | Oryx Instituut`,
    description: item?.summary,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <InstitutionDetailPage slug={slug} />;
}
