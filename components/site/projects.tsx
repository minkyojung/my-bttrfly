import { Badge } from "@/components/ui/badge";
import { localePath, type Locale } from "@/lib/i18n";
import { PROJECTS } from "@/lib/projects";
import { PageShell } from "./page-shell";
import { Row, Rows } from "./rows";

// 만든 것·한 일의 목록. 이름, 한 줄 설명, 스택 — 상세 페이지는 두지 않는다.
export function Projects({ locale }: { locale: Locale }) {
  return (
    <PageShell title="Project">
      <Rows>
        {PROJECTS.map((project) => (
          <Row
            key={project.slug}
            label={project.name}
            // 사이트 안의 페이지(/disquiet)는 로케일 프리픽스를 붙여야 보던 언어로 이어진다.
            href={
              project.href?.startsWith("/")
                ? localePath(locale, project.href)
                : project.href
            }
          >
            {project.summary[locale]}
            {project.stack && (
              <div className="mt-2 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            )}
          </Row>
        ))}
      </Rows>
    </PageShell>
  );
}
