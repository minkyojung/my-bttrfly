import type { Metadata } from "next";
import { Posts } from "@/components/site/posts";
import { alternatesFor } from "@/lib/site-config";
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from "@/lib/i18n";

const DESCRIPTION: Record<Locale, string> = {
  ko: "제품과 AI, 그리고 만드는 일에 대해 씁니다.",
  en: "I write about products, AI, and the work of building.",
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;

  return {
    title: "Writing",
    description: DESCRIPTION[locale],
    alternates: alternatesFor(locale, "/writing"),
    openGraph: { title: "Writing", description: DESCRIPTION[locale], url: "/writing" },
  };
}

// 글 목록. 홈의 About me("writing in public")가 이리로 들어오는 입구다.
//
// 이 페이지가 없으면 글은 사이트 어디에서도 링크되지 않는다 — /posts로
// 들어가는 입구가 여기뿐이다. 그래서 분류별로 몇 편씩 끊지 않고 전부 싣는다.
// (test/published-posts.test.mts에 적힌 사고가 그 상태였다.)
export default async function WritingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;

  return <Posts locale={locale} />;
}
