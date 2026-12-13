import { PostBody } from "@/components/PostBody";
import { SmartLink } from "@/components/ui/link";
import { DEFAULT_LOCALE, localePath, type Locale } from "@/lib/i18n";
import type { Post } from "@/lib/markdown";
import { SiteHeader } from "./site-header";

// 글 한 편. 홈 목록(home-list.tsx)과 같은 틀(폭, 여백, 글꼴)에 싣는다 — 홈에서
// 제목을 눌러 들어와도 열이 움직이지 않는다.
//
// 밝기 규칙도 홈과 같다: 제목은 fg, 설명하는 말은 fg-muted, 날짜는 fg-subtle.
// 본문의 생김새는 tailwind.config.ts의 typography.site가 정한다.
//
// 글은 한국어로 쓰고, 일부만 영어판이 있다(lib/markdown.ts의 getEnglishPost).

const SOURCE_LABEL = { disquiet: "Disquiet", substack: "Substack" } as const;

// YYYY-MM-DD를 직접 쪼갠다 — Date로 파싱하면 UTC 기준이라 날짜가 하루 밀릴 수 있다.
function longDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function PostArticle({
  post,
  locale = DEFAULT_LOCALE,
}: {
  post: Post;
  // 영어판이면 "en". 머리 줄의 이름과 아래의 Home이 같은 로케일의 홈으로 간다.
  locale?: Locale;
}) {
  // 출처 이름을 모르면 원문 주소의 도메인을 적는다.
  const origin = post.source
    ? SOURCE_LABEL[post.source]
    : post.canonical?.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];

  return (
    <main className="min-h-screen break-keep bg-background pb-24 pt-16 font-sans text-sm font-normal leading-relaxed tracking-normal">
      <div className="mx-auto max-w-xl px-6">
        <SiteHeader locale={locale} />

        <article className="mt-12">
          <header>
            <h1 className="text-xl font-medium leading-snug text-fg">{post.title}</h1>
            <time dateTime={post.date} className="mt-3 block tabular-nums text-fg-subtle">
              {longDate(post.date)}
            </time>
            {post.summary && <p className="mt-3 text-fg-muted">{post.summary}</p>}
            {post.canonical && (
              <p className="mt-3 text-fg-muted">
                Originally published on{" "}
                <SmartLink
                  href={post.canonical}
                  className="text-fg no-underline transition-opacity duration-150 hover:opacity-60"
                >
                  {origin}
                </SmartLink>
                .
              </p>
            )}
          </header>

          <div className="prose prose-site mt-10">
            <PostBody content={post.content} imageMeta={post.imageMeta} />
          </div>
        </article>

        <footer className="mt-16">
          <SmartLink
            href={localePath(locale, "/")}
            className="text-fg-muted no-underline transition-colors duration-150 hover:text-fg"
          >
            ← Home
          </SmartLink>
        </footer>
      </div>
    </main>
  );
}
