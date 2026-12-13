import { siteConfig } from "@/lib/site-config";
import { PageShell } from "./page-shell";
import { Row, Rows } from "./rows";

// 연락할 곳. 채널 이름과 주소만 — 주소를 글자로 보여줘 누르지 않고도 옮겨 적을 수 있다.
//
// locale을 받지 않는다: 채널 이름과 주소는 번역하지 않는다.
export function Contact() {
  return (
    <PageShell title="Contact">
      <Rows>
        <Row label="Email" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </Row>
        <Row label="GitHub" href={siteConfig.social.github.url}>
          {siteConfig.social.github.handle}
        </Row>
        <Row label="X" href={siteConfig.social.twitter.url}>
          {siteConfig.social.twitter.handle}
        </Row>
        {/* Substack은 설정에 핸들 없이 주소만 있어, 그 주소의 호스트를 보여준다. */}
        <Row label="Substack" href={siteConfig.social.substack}>
          {new URL(siteConfig.social.substack).host}
        </Row>
      </Rows>
    </PageShell>
  );
}
