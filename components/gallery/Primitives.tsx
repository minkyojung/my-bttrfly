import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { Separator } from "@/components/ui/separator";
import { PageShell } from "@/components/site/page-shell";
import { PROJECTS } from "@/lib/projects";
import type { Locale } from "@/lib/i18n";

// shadcn/ui 부품을 이 사이트의 토큰으로 한 화면에 늘어놓는다. 토큰 연결이
// 어긋나면(흰 테두리, 안 보이는 글자) 여기서 먼저 드러난다.
// 문구는 실제 프로젝트에서 가져온다 — 더미 문구는 글 길이 문제를 숨긴다.
export function Primitives({ locale }: { locale: Locale }) {
  return (
    <PageShell title="기본 부품">
      <Section label="Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="destructive">Destructive</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      <Section label="Badge">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </Section>

      <Section label="Card">
        <div className="flex flex-col gap-4">
          {PROJECTS.map((project) => (
            <Card key={project.slug}>
              <CardHeader>
                <CardTitle>{project.name}</CardTitle>
                <CardDescription>{project.summary[locale]}</CardDescription>
              </CardHeader>
              {project.stack && (
                <CardContent className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </Section>

      <Section label="Separator">
        <div className="text-sm text-muted-foreground">
          <p>Bio</p>
          <Separator className="my-3" />
          <div className="flex h-5 items-center gap-3">
            <span>Project</span>
            <Separator orientation="vertical" />
            <span>Post</span>
            <Separator orientation="vertical" />
            <span>Contact</span>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
