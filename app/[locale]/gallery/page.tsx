import { redirect } from "next/navigation";
import { DEFAULT_LOCALE, LOCALES, isLocale, localePath } from "@/lib/i18n";
import { GALLERY_VIEWS, devOnly } from "./views";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

// 갤러리에는 목록 화면이 따로 없다 — 후보 사이는 위쪽 탭으로 오간다.
// 그래서 /gallery는 첫 후보로 넘긴다.
export default async function GalleryIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  devOnly();
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;

  redirect(localePath(locale, `/gallery/${GALLERY_VIEWS[0].id}`));
}
