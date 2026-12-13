import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowMoveDownRightIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { SmartLink } from "@/components/ui/link";
import { aboutContent } from "@/lib/about-content";
import { localePath, type Locale } from "@/lib/i18n";
import { PROJECTS } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";
import { WORK } from "@/lib/work";
import { ContactLinks } from "./contact-links";
import { ContributionGraph } from "./contribution-graph";
import { ExpandableLine } from "./expandable-line";

// 홈: 한 페이지에 소개, 경력, 프로젝트를 한 열로 싣는다. 글 목록은 /writing에 있고,
// About me의 한 줄이 그리로 가는 입구다.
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
export const LINE =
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
        // 성과 숫자는 강조색으로 — 훑어보는 눈이 먼저 닿아야 하는 증거다.
        <span className="shrink-0 tabular-nums text-brand">{metric}</span>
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

// 펼친 줄 아래의 설명, 한 항목에 한 줄.
// Work는 꺾인 화살표로 — 왼쪽에 기간 칸이 있어, 윗줄에 딸렸다는 표시가 필요하다.
// Projects는 속이 빈 불릿으로 — 윗줄이 이미 불릿이라 한 단계 안쪽이라는 것만 알리면 된다.
function Details({
  lines,
  marker,
}: {
  lines: readonly string[];
  marker: "arrow" | "bullet";
}) {
  if (marker === "bullet") {
    return (
      <ul className="list-[circle] space-y-0.5 pb-2 pl-4 pt-0.5 text-fg-muted marker:text-fg-subtle">
        {lines.map((line) => (
          <li key={line} className="pl-1">
            <Emphasis text={line} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="space-y-0.5 pb-2 pt-0.5">
      {lines.map((line) => (
        <li key={line} className="flex gap-4">
          <span className="w-20 shrink-0" />
          <HugeiconsIcon
            icon={ArrowMoveDownRightIcon}
            aria-hidden
            strokeWidth={1.5}
            className="mt-1 size-3.5 shrink-0 text-fg-subtle"
          />
          <span className="min-w-0 flex-1 text-fg-muted">
            <Emphasis text={line} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function HomeList({ locale }: { locale: Locale }) {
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
          <ContactLinks />
        </header>

        {/* 섹션 간격의 절반만 띄운다 — 잔디는 머리 줄에 딸린 것으로 읽혀야 한다. */}
        <div className="mt-6">
          <ContributionGraph />
        </div>

        <section className="mt-12">
          <Heading>About me</Heading>
          <ul className="list-disc space-y-1.5 pl-4 text-fg-muted marker:text-fg-subtle">
            {aboutContent.aboutMe.map((line) => (
              <li key={line} className="pl-1">
                <Emphasis text={line} />
              </li>
            ))}
            {/* 강조색은 두 군데에만 쓴다 — 지금 일할 수 있다는 이 표시와, Work의 성과 숫자. */}
            <li className="pl-1 marker:text-brand">{aboutContent.status}</li>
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
                // 처음부터 펼쳐 둔다 — 누르지 않아도 그 줄이 무슨 뜻인지 읽혀야 한다.
                <ExpandableLine
                  key={work.period}
                  row={content}
                  className={LINE}
                  defaultOpen
                >
                  <Details lines={work.description} marker="arrow" />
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
          {/* 왼쪽 칸에 넣을 연도가 없어 칸을 비우는 대신, About me와 같은 불릿으로 왼쪽에 붙인다.
              줄 사이 간격은 Work와 같다(줄 안쪽 여백 + space-y-0.5). */}
          <ul className="list-disc space-y-0.5 pl-4 marker:text-fg-subtle">
            {PROJECTS.map((project) => {
              const href = resolve(project.href, locale);
              // 위의 About me와 같이 홈은 영어로 읽힌다.
              const summary = <span className="text-fg-muted">, {project.summary.en}</span>;

              const name = href ? (
                <SmartLink href={href} className="text-fg no-underline">
                  {project.name}
                </SmartLink>
              ) : (
                <span className="text-fg">{project.name}</span>
              );

              // 설명이 있는 프로젝트는 누르면 펼쳐진다. 이름은 버튼 바깥에 둔다 —
              // 이름을 누르면 그 프로젝트로 가고, 그 뒤쪽을 누르면 펼쳐진다.
              if (project.details) {
                return (
                  <ExpandableLine
                    key={project.slug}
                    className={`pl-1 ${LINE}`}
                    defaultOpen={project.featured}
                    lead={name}
                    row={<span className="min-w-0 flex-1">{summary}</span>}
                  >
                    <Details lines={project.details} marker="bullet" />
                  </ExpandableLine>
                );
              }

              return (
                <li key={project.slug} data-line className={`py-0.5 pl-1 ${LINE}`}>
                  {name}
                  {summary}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
