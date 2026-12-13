import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { SmartLink } from "@/components/ui/link";
import { aboutContent } from "@/lib/about-content";
import { localePath, type Locale } from "@/lib/i18n";
import { PROJECTS, type Project } from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";
import { HomeDockClient } from "./home-dock-client";
import { PageShell } from "./page-shell";

// 홈 후보: 이름, 프로젝트 아이콘 한 줄, 소개 한 문단, 입구 넷.
// 내용은 여기서 다 그리고, 아이콘에 초점이 갈 때 보이고 흐리는 일만
// home-dock-client가 맡는다 — 읽는 문단까지 하이드레이션할 이유는 없다.

const ENTRANCES = [
  { label: "Bio", path: "/bio" },
  { label: "Project", path: "/projects" },
  { label: "Post", path: "/writing" },
  { label: "Contact", path: "/contact" },
] as const;

const TILE = "size-14 shrink-0 rounded-xl sm:size-16";

// 아이콘이 없는 프로젝트는 이름 첫 글자로 대신한다. 흰 바탕에 검은 글자인
// 이유: 지금 하나뿐인 실제 아이콘(Disquiet)이 그 모양이라 한 줄이 한 벌로 읽힌다.
function Tile({ project }: { project: Project }) {
  if (project.icon) {
    return (
      <Image
        src={project.icon}
        alt=""
        width={128}
        height={128}
        className={`${TILE} object-cover`}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={`${TILE} flex items-center justify-center bg-primary text-2xl font-semibold text-primary-foreground`}
    >
      {project.name.charAt(0)}
    </span>
  );
}

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  // 사이트 안의 경로에는 로케일을 붙이고, 바깥 주소는 그대로 둔다.
  const href = project.href?.startsWith("/")
    ? localePath(locale, project.href)
    : project.href;

  return (
    <Card className="flex flex-col items-start p-4 text-left shadow-popover">
      <CardTitle className="text-xl">{project.name}</CardTitle>
      <CardDescription className="mt-2 leading-relaxed">
        {project.summary[locale]}
      </CardDescription>
      {project.stack && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      )}
      {href && (
        <Button asChild size="sm" className="mt-4">
          <SmartLink href={href}>View {project.name}</SmartLink>
        </Button>
      )}
    </Card>
  );
}

export function HomeDock({ locale }: { locale: Locale }) {
  return (
    <PageShell>
      <HomeDockClient
        heading={
          <h1 className="text-2xl font-semibold tracking-tight">
            {siteConfig.displayName[locale]}
          </h1>
        }
        items={PROJECTS.map((project) => ({
          slug: project.slug,
          name: project.name,
          tile: <Tile project={project} />,
          card: <ProjectCard project={project} locale={locale} />,
        }))}
        intro={
          <>
            {aboutContent.intro[locale].map((paragraph) => (
              <p key={paragraph} className="mx-auto max-w-md text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <nav className="mt-8 flex justify-center gap-6 text-sm">
              {ENTRANCES.map((entrance) => (
                <Link
                  key={entrance.path}
                  href={localePath(locale, entrance.path)}
                  className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  {entrance.label}
                </Link>
              ))}
            </nav>
          </>
        }
      />
    </PageShell>
  );
}
