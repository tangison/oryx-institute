import { notFound } from "next/navigation";
import { fontClassNames } from "@/app/layout";
import { LANGS, langFromParams, type Lang } from "@/lib/i18n";

/**
 * The locale segment. It validates the language and renders the document
 * root with the static [lang] route param, while the site chrome lives one
 * level down in the (site) group so error boundaries beside this file
 * render without a MENU button.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const lang = langFromParams(await params);
  if (!LANGS.includes(lang as Lang)) notFound();
  const htmlLang = lang === "af" ? "af-NA" : "en";

  return (
    <html lang={htmlLang} className={fontClassNames}>
      <body className="bg-paper text-ink min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
