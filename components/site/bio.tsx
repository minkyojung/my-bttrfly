import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { aboutContent } from "@/lib/about-content";
import { getStrings } from "@/lib/ui-strings";
import type { Locale } from "@/lib/i18n";
import { PageShell } from "./page-shell";
import { Row, Rows } from "./rows";

// 경력을 읽는 화면. 소개 한 문단, 이력, 스택 — 그 이상은 싣지 않는다.
export function Bio({ locale }: { locale: Locale }) {
  const t = getStrings(locale).about;

  return (
    <PageShell title="Bio">
      {aboutContent.intro[locale].map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <Section label={t.background}>
        <Rows>
          {aboutContent.background.map((item) => (
            <Row key={item.period} label={item.period}>
              {item.role[locale]}
            </Row>
          ))}
        </Rows>
      </Section>

      <Section label={t.stack}>
        <div className="flex flex-wrap gap-2">
          {aboutContent.stack.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
