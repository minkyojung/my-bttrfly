import type { Metadata } from "next";
import { Posts } from "@/components/site/posts";
import { getEntry } from "@/lib/nav-entries";
import { entryMetadata } from "@/lib/site-config";
import { DEFAULT_LOCALE, LOCALES, isLocale } from "@/lib/i18n";

const ENTRY = getEntry("writing");

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  return entryMetadata(ENTRY, isLocale(raw) ? raw : DEFAULT_LOCALE);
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
