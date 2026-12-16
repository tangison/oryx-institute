import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INSTITUTIONS } from "../../../../../../data/site";
import { buildRouteMetadata } from "../../../../../../lib/titles";
import { InstitutionDetailPage } from "../../../../../../views/InstitutionDetailPage";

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
  if (!item) notFound();
  return buildRouteMetadata(`/institutions/${slug}`, "af", {
    title: `${item.code}, Openbare Verwysing | Oryx Instituut`,
    description: item.summary,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = INSTITUTIONS["af"].find((i) => i.slug === slug);
  if (!item) notFound();
  return <InstitutionDetailPage slug={slug} />;
}
