import Link from "next/link";
import { notFound } from "next/navigation";
import { cn } from "@/lib/utils";
import { DEFAULT_LOCALE, LOCALES, isLocale, localePath } from "@/lib/i18n";
import { GALLERY_VIEWS, devOnly } from "../views";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    GALLERY_VIEWS.map((view) => ({ locale, view: view.id }))
  );
}

// 후보 하나를 전체 화면으로 띄운다. 배치는 작은 상자 안이 아니라 실제 크기에서
// 봐야 판단이 된다 — 그래서 후보 위에 얹는 것은 위쪽의 탭 한 줄뿐이다.
//
// 탭은 상태가 아니라 링크다. 후보마다 주소가 있어야 새로고침해도 보던 후보에
// 머물고, 주소를 그대로 건네줄 수 있다.
export default async function GalleryViewPage({
  params,
}: {
  params: Promise<{ locale: string; view: string }>;
}) {
  devOnly();
  const { locale: raw, view: id } = await params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const view = GALLERY_VIEWS.find((v) => v.id === id);
  if (!view) notFound();

  return (
    <>
      <nav
        aria-label="Gallery"
        className="fixed left-1/2 top-3 z-nav flex h-9 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center overflow-x-auto rounded-lg bg-muted p-1 font-sans text-sm font-medium tracking-normal text-muted-foreground scrollbar-hide"
      >
        {GALLERY_VIEWS.map((v) => (
          <Link
            key={v.id}
            href={localePath(locale, `/gallery/${v.id}`)}
            aria-current={v.id === id ? "page" : undefined}
            className={cn(
              "whitespace-nowrap rounded-md px-3 py-1 text-muted-foreground no-underline transition-colors hover:text-foreground",
              v.id === id && "bg-background text-foreground shadow"
            )}
          >
            {v.title}
          </Link>
        ))}
      </nav>
      {view.render(locale)}
    </>
  );
}
