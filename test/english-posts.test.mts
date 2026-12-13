import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// 영어판(content/posts-en)은 같은 slug의 원문에서 날짜를 가져온다. 원문이 없거나
// 초안이면 그 영어판은 홈과 사이트맵에서 조용히 사라진다 — 여기서 먼저 막는다.

const englishDir = path.join(process.cwd(), "content/posts-en");
const originalDir = path.join(process.cwd(), "content/posts");

const files = fs.readdirSync(englishDir).filter((f) => f.endsWith(".md"));

test("영어판마다 발행된 원문이 있다", () => {
  for (const file of files) {
    const original = path.join(originalDir, file);
    assert.ok(fs.existsSync(original), `${file}: content/posts에 같은 이름의 원문이 없다`);
    const { data } = matter(fs.readFileSync(original, "utf8"));
    assert.notEqual(data.draft, true, `${file}: 원문이 초안이다`);
  }
});

test("영어판에는 제목과 본문이 있다", () => {
  for (const file of files) {
    const { data, content } = matter(fs.readFileSync(path.join(englishDir, file), "utf8"));
    assert.ok(typeof data.title === "string" && data.title.trim(), `${file}에 title이 없다`);
    assert.ok(content.trim(), `${file}에 본문이 없다`);
  }
});

test("영어판 본문에 한글이 남아 있지 않다", () => {
  // 옮기다 만 문단이 섞이는 것을 막는다.
  for (const file of files) {
    const { data, content } = matter(fs.readFileSync(path.join(englishDir, file), "utf8"));
    assert.doesNotMatch(`${data.title}\n${content}`, /[가-힣]/, `${file}에 한글이 남아 있다`);
  }
});
