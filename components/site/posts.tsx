import { SmartLink } from "@/components/ui/link";
import { DEFAULT_LOCALE, localePath, type Locale } from "@/lib/i18n";
import { getAllPosts } from "@/lib/markdown";
import { postPath } from "@/lib/site-config";
import { LINE } from "./home-list";
import { SiteHeader } from "./site-header";

// 글 목록(/writing). 홈(home-list.tsx)과 같은 틀(폭, 여백, 글꼴)에 싣는다 — 홈의
// About me에서 넘어와도 열이 움직이지 않는다.
//
// 밝기 규칙도 홈과 같다: 제목은 fg, 연도와 날짜는 fg-subtle. 미리보기·썸네일·분류는
// 싣지 않는다.

// YYYY-MM-DD를 직접 쪼갠다 — Date로 파싱하면 UTC 기준이라 날짜가 하루 밀릴 수 있다.
function monthDay(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export async function Posts({ locale }: { locale: Locale }) {
  // 초안을 빼고 최신순으로 온다. 연도마다 묶어 연도는 한 번만 쓴다.
  const posts = await getAllPosts();
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

  return (
    <main className="group/page min-h-screen break-keep bg-background pb-24 pt-16 font-sans text-sm font-normal leading-relaxed tracking-normal">
      <div className="mx-auto max-w-xl px-6">
        <SiteHeader locale={locale} />

        <section className="mt-12">
          <h1 className="mb-3 font-medium text-fg">Writing</h1>
          {years.map((year) => (
            <div key={year} className="mb-5 flex gap-4">
              <span className="w-20 shrink-0 tabular-nums text-fg-subtle">{year}</span>
              <ul className="min-w-0 flex-1 space-y-2">
                {posts
                  .filter((post) => post.date.startsWith(year))
                  .map((post) => (
                    <li key={post.slug} data-line className={LINE}>
                      {/* 글은 기본 로케일에만 있다. 본문이 다른 곳에 있는 글은 원문으로 보낸다. */}
                      <SmartLink
                        href={post.external ?? localePath(DEFAULT_LOCALE, postPath(post.slug))}
                        className="block no-underline"
                      >
                        <span className="text-fg">{post.title}</span>
                        <span className="block text-xs text-fg-subtle">
                          {monthDay(post.date)}
                        </span>
                      </SmartLink>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
