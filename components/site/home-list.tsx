import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowMoveDownRightIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { SmartLink } from "@/components/ui/link";
import { aboutContent } from "@/lib/about-content";
import { CONTACT_LOGOS } from "@/lib/contact-logos";
import { DEFAULT_LOCALE, localePath, type Locale } from "@/lib/i18n";
import { getAllPosts } from "@/lib/markdown";
import { PROJECTS } from "@/lib/projects";
import { postPath, siteConfig } from "@/lib/site-config";
import { WORK } from "@/lib/work";
import { ExpandableLine } from "./expandable-line";

// 홈 후보: 한 페이지에 소개, 경력, 프로젝트, 글을 한 열로 싣는다.
//
// 중요도는 크기가 아니라 밝기 세 단계로만 나눈다.
//   fg        — 고유명사(회사, 프로젝트, 글 제목). 밝은 글자만 따라 읽어도 요지가 읽힌다.
//   fg-muted  — 그것을 설명하는 말(역할, 한 줄 설명, 소개).
//   fg-subtle — 위치를 알려주는 말(섹션 라벨, 연도, 날짜, 숫자).
// 크기·굵기까지 바꾸면 이 위계가 흐려진다 — 굵기는 섹션 라벨에만 쓴다.

// 한 줄에 마우스를 올리면 나머지 줄이 한 단계 어두워진다 — 밝기로 중요도를 나누는
// 규칙을 움직임에도 그대로 쓴다. 맨 바깥의 group/page가 '어느 줄이든 올라가
// 있는가'를 알려준다. hover를 지원하는 기기에서만 켠다: 터치에서는 탭한 뒤에도
// hover가 남아 화면이 어두운 채로 굳는다.
const LINE =
  "transition-opacity duration-200 motion-reduce:transition-none [@media(hover:hover)]:group-has-[[data-line]:hover]/page:opacity-40 [@media(hover:hover)]:hover:!opacity-100";

// 사이트 안 경로에는 로케일을 붙이고, 바깥 주소는 그대로 둔다.
function resolve(href: string | undefined, locale: Locale) {
  return href?.startsWith("/") ? localePath(locale, href) : href;
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 font-medium text-fg">{children}</h2>;
}

// 한 줄의 내용: 왼쪽 칸(연도·기간), `이름, 설명`, 오른쪽 끝(숫자).
function LineContent({
  aside,
  name,
  detail,
  href,
  metric,
}: {
  aside?: string;
  name: string;
  detail?: string;
  href?: string;
  metric?: string;
}) {
  return (
    <>
      <span className="w-20 shrink-0 tabular-nums text-fg-subtle">{aside}</span>
      <span className="min-w-0 flex-1">
        {href ? (
          <SmartLink href={href} className="text-fg no-underline">
            {name}
          </SmartLink>
        ) : (
          <span className="text-fg">{name}</span>
        )}
        {detail && <span className="text-fg-muted">, {detail}</span>}
      </span>
      {metric && (
        <span className="shrink-0 tabular-nums text-fg-subtle">{metric}</span>
      )}
    </>
  );
}

// 문장 속 표시 두 가지만 읽는다: **이름**은 밝게, [말](주소)는 밝은 링크로.
// 고유명사만 따라 읽어도 요지가 읽히게 한다.
const MARK = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;

function Emphasis({ text }: { text: string }) {
  return text.split(MARK).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <SmartLink
          key={i}
          href={link[2]}
          className="text-fg underline decoration-fg-subtle underline-offset-4 transition-opacity duration-150 hover:opacity-60"
        >
          {link[1]}
        </SmartLink>
      );
    }
    if (part.startsWith("**")) {
      return (
        <span key={i} className="text-fg">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

// YYYY-MM-DD를 직접 쪼갠다 — Date로 파싱하면 UTC 기준이라 날짜가 하루 밀릴 수 있다.
function monthDay(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export async function HomeList({ locale }: { locale: Locale }) {
  // 초안을 빼고 최신순으로 온다. 연도마다 묶어 연도는 한 번만 쓴다.
  const posts = await getAllPosts();
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];

  const contacts = [
    { label: "GitHub", href: siteConfig.social.github.url },
    { label: "Email", href: `mailto:${siteConfig.email}` },
    { label: "Substack", href: siteConfig.social.substack },
  ] as const;

  return (
    <main className="group/page min-h-screen break-keep bg-background pb-24 pt-24 font-sans text-sm font-normal leading-relaxed tracking-normal">
      <div className="mx-auto max-w-xl px-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* 이름이 바로 옆에 있으니 사진은 장식이다 — alt를 비운다. */}
            <Avatar className="size-5">
              <AvatarImage src="/images/profile.png" alt="" className="object-cover" />
              <AvatarFallback className="text-[9px] text-fg-muted">MJ</AvatarFallback>
            </Avatar>
            {/* About me와 같이 홈은 영어로 읽힌다. */}
            <h1 className="font-medium text-fg">{siteConfig.displayName.en}</h1>
          </div>
          <nav className="flex gap-4">
            {contacts.map((contact) => (
              <SmartLink
                key={contact.label}
                href={contact.href}
                // 로고만 보이므로 이름은 여기서 읽힌다.
                aria-label={contact.label}
                className="text-fg-muted transition-colors duration-150 hover:text-fg"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
                  <path d={CONTACT_LOGOS[contact.label]} />
                </svg>
              </SmartLink>
            ))}
          </nav>
        </header>

        <section className="mt-12">
          <Heading>About me</Heading>
          <ul className="list-disc space-y-1.5 pl-4 text-fg-muted marker:text-fg-subtle">
            {aboutContent.aboutMe.map((line) => (
              <li key={line} className="pl-1">
                <Emphasis text={line} />
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <Heading>Work</Heading>
          <ul className="space-y-0.5">
            {WORK.map((work) => {
              const content = (
                <LineContent
                  aside={work.period}
                  name={work.name[locale]}
                  detail={work.role?.[locale]}
                  href={resolve(work.href, locale)}
                  metric={work.metric}
                />
              );

              // 설명이 있는 줄은 누르면 그 아래로 펼쳐진다. 꺾인 화살표는 윗줄에 딸린 말이라는 표시다.
              return work.description ? (
                <ExpandableLine key={work.period} row={content} className={LINE}>
                  <p className="flex gap-4 pb-2 pt-0.5">
                    <span className="w-20 shrink-0" />
                    <HugeiconsIcon
                      icon={ArrowMoveDownRightIcon}
                      aria-hidden
                      strokeWidth={1.5}
                      className="mt-1 size-3.5 shrink-0 text-fg-subtle"
                    />
                    <span className="min-w-0 flex-1 text-fg-muted">
                      <Emphasis text={work.description} />
                    </span>
                  </p>
                </ExpandableLine>
              ) : (
                <li
                  key={work.period}
                  data-line
                  className={`flex items-baseline gap-4 py-0.5 ${LINE}`}
                >
                  {content}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <Heading>Projects</Heading>
          {/* 왼쪽 칸에 넣을 연도가 없어 칸을 비우는 대신, About me와 같은 불릿으로 왼쪽에 붙인다. */}
          <ul className="list-disc space-y-1.5 pl-4 marker:text-fg-subtle">
            {PROJECTS.map((project) => {
              const href = resolve(project.href, locale);
              return (
                <li key={project.slug} data-line className={`pl-1 ${LINE}`}>
                  {href ? (
                    <SmartLink href={href} className="text-fg no-underline">
                      {project.name}
                    </SmartLink>
                  ) : (
                    <span className="text-fg">{project.name}</span>
                  )}
                  {/* 위의 About me와 같이 홈은 영어로 읽힌다. */}
                  <span className="text-fg-muted">, {project.summary.en}</span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <Heading>Writing</Heading>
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
