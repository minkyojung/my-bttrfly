import Link from "next/link";
import { aboutContent } from "@/lib/about-content";
import { localePath, type Locale } from "@/lib/i18n";
import { PROJECTS } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";
import { PageShell } from "./page-shell";

// 첫 화면. 누구인지(이름, 소개 한 문단)와 어디로 갈지(입구 넷) — 그 이상은 싣지 않는다.
export function HomeText({ locale }: { locale: Locale }) {
  // 힌트는 실제 데이터에서만 가져온다. Bio는 바로 위 소개와 겹치고, Post는 목록의
  // 출처가 아직 정해지지 않아 이름만 둔다 — 지어낸 힌트보다 빈칸이 낫다.
  const entrances = [
    { label: "Bio", path: "/bio" },
    {
      label: "Project",
      path: "/projects",
      hint: PROJECTS.map((project) => project.name).join(", "),
    },
    { label: "Post", path: "/writing" },
    { label: "Contact", path: "/contact", hint: siteConfig.email },
  ];

  return (
    <PageShell>
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          {siteConfig.displayName[locale]}
        </h1>
        {aboutContent.intro[locale].map((paragraph) => (
          <p key={paragraph} className="mt-3 text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </header>

      {/* Rows와 같은 리듬(구분선, 줄 높이, 라벨 폭)이라 다른 페이지로 넘어가도 열이
          맞는다. 강조만 반대다 — 여기서는 왼쪽이 목적지라 밝고, 오른쪽 힌트가 흐리다. */}
      <nav className="mt-14">
        <ul className="divide-y divide-border">
          {entrances.map((entrance) => (
            <li key={entrance.path}>
              <Link
                href={localePath(locale, entrance.path)}
                className="flex items-baseline gap-4 py-3 no-underline transition-opacity duration-150 hover:opacity-60"
              >
                <span className="w-24 shrink-0">{entrance.label}</span>
                {entrance.hint && (
                  <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
                    {entrance.hint}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageShell>
  );
}
