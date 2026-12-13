import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { PROJECTS } from "../lib/projects.ts";
import { LOCALES } from "../lib/i18n.ts";

// 프로젝트 목록은 텍스트 페이지와 상호작용 화면이 함께 읽는다. 여기서 한 칸이
// 비면 두 화면이 같이 깨지고, slug가 겹치면 한 프로젝트의 주소가 다른 것에
// 가려진다. 둘 다 눈으로는 잘 안 보인다.

test("slug는 겹치지 않고 주소에 그대로 쓸 수 있다", () => {
  const slugs = PROJECTS.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length, "겹치는 slug가 있다");
  for (const slug of slugs) {
    assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, `"${slug}"는 주소로 쓸 수 없다`);
  }
});

test("프로젝트마다 이름과 두 언어의 한 줄 설명이 있다", () => {
  for (const project of PROJECTS) {
    assert.ok(project.name.trim(), `${project.slug}.name 비어있음`);
    for (const locale of LOCALES) {
      assert.ok(
        project.summary[locale]?.trim(),
        `${project.slug}.summary.${locale} 비어있음`
      );
    }
  }
});

test("링크는 https 주소이거나 실재하는 사이트 안 페이지다", () => {
  for (const project of PROJECTS) {
    if (project.href === undefined) continue;
    if (project.href.startsWith("/")) {
      const route = path.join(process.cwd(), "app/[locale]", project.href, "page.tsx");
      assert.ok(fs.existsSync(route), `${project.slug}.href의 라우트가 없다: ${route}`);
    } else {
      assert.equal(
        new URL(project.href).protocol,
        "https:",
        `${project.slug}.href가 https가 아니다`
      );
    }
  }
});

test("아이콘 파일이 실재한다", () => {
  for (const project of PROJECTS) {
    if (project.icon === undefined) continue;
    assert.ok(
      fs.existsSync(path.join(process.cwd(), "public", project.icon)),
      `${project.slug}.icon 파일이 없다: public${project.icon}`
    );
  }
});

test("펼친 설명에 빈 줄이 없다", () => {
  for (const project of PROJECTS) {
    if (project.details === undefined) continue;
    assert.ok(project.details.length > 0, `${project.slug}.details가 비어 있다`);
    for (const line of project.details) {
      assert.ok(line.trim(), `${project.slug}.details에 빈 줄이 있다`);
    }
  }
});

test("처음부터 펼쳐 두는 프로젝트는 하나 이하이고 설명이 있다", () => {
  const featured = PROJECTS.filter((p) => p.featured);
  assert.ok(featured.length <= 1, "featured가 둘 이상이다");
  for (const project of featured) {
    assert.ok(project.details, `${project.slug}는 featured인데 펼칠 설명이 없다`);
  }
});
