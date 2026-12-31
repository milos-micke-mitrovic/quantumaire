import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { TopicView } from "@/components/TopicView";
import { TOPICS, getTopic } from "@/lib/topics";
import { pickDictionary, tServer, tServerOptional } from "@/lib/i18n-server";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  faqJsonLd,
  fitDescription,
  LOCALES,
  ogImageUrl,
} from "@/lib/seo";
import type { Locale } from "@/lib/types";
import { I18nExtend } from "@/lib/i18n";
import { stripInline } from "@/lib/inlineMarkdown";
import { qaFromKey } from "@/lib/sizeFaq";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

/** Only the generated pages exist; anything else is a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  const out: Array<{ locale: string; slug: string }> = [];
  for (const locale of LOCALES) {
    for (const topic of TOPICS) {
      out.push({ locale, slug: topic.slug });
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const topic = getTopic(slug);
  if (!topic) return {};
  const typed = locale as Locale;
  return buildPageMetadata({
    locale: typed,
    path: `topics/${slug}`,
    image: ogImageUrl(typed, `topics/${slug}`, slug),
    title: tServer(typed, `${topic.i18nKey}.seoTitle`),
    description:
      tServerOptional(typed, `${topic.i18nKey}.metaDescription`) ??
      fitDescription([
        tServer(typed, `${topic.i18nKey}.tagline`),
        stripInline(tServer(typed, `${topic.i18nKey}.intro`)),
      ]),
  });
}

export default async function TopicPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) notFound();
  const topic = getTopic(slug);
  if (!topic) notFound();
  const typed = locale as Locale;

  const title = tServer(typed, `${topic.i18nKey}.title`);
  const tagline = tServer(typed, `${topic.i18nKey}.tagline`);
  const intro = stripInline(tServer(typed, `${topic.i18nKey}.intro`));
  const qa = qaFromKey(topic.i18nKey, typed);

  const articleLd = {
    ...articleJsonLd(typed, `topics/${slug}`, {
      headline: title,
      description: tagline,
      body: intro,
      section: tServer(typed, "topicsIndex.title"),
      image: ogImageUrl(typed, `topics/${slug}`, slug),
    }),
    citation: topic.sources.map((s) => ({
      "@type": "CreativeWork",
      name: s.label,
      url: s.url,
    })),
  };

  const clientKeys = topic.keyNumbers.flatMap((kn) =>
    "text" in kn
      ? [`${topic.i18nKey}.keyNumber${kn.text}Label`, `${topic.i18nKey}.keyNumber${kn.text}Value`]
      : []
  );
  // The hero image's alt text (not in the base dictionary).
  clientKeys.push(`stops.${topic.heroStopId}.image`);

  return (
    <>
      <JsonLd
        data={[
          articleLd,
          breadcrumbJsonLd(typed, [
            { name: tServer(typed, "common.title"), path: "" },
            { name: tServer(typed, "topicsIndex.title"), path: "topics" },
            { name: title, path: `topics/${slug}` },
          ]),
          ...(qa.length > 0 ? [faqJsonLd(qa)] : []),
        ]}
      />
      {/* The guide text renders on the server; the client only needs the
          hand-written key-number rows. */}
      <I18nExtend dictionary={pickDictionary(typed, clientKeys)}>
        <TopicView topic={topic} locale={typed} />
      </I18nExtend>
      <SiteFooter locale={typed} />
    </>
  );
}
