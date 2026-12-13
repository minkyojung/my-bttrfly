import { HomeList } from "@/components/site/home-list";
import { DEFAULT_LOCALE, LOCALES, isLocale } from "@/lib/i18n";

// 홈이 곧 포트폴리오다 — 소개, 경력, 프로젝트를 한 열에 싣는다.
// /about은 여기로 흡수됐고 홈으로 리다이렉트한다.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;

  return <HomeList locale={locale} />;
}
