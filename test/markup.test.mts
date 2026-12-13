import { test } from "node:test";
import assert from "node:assert/strict";
import { parseMarks, toPlainText } from "../lib/markup.ts";

// 홈의 문장과 llms.txt가 같은 표기를 읽는다. 여기서 어긋나면 화면에 **가 그대로
// 찍히거나, 기계가 읽는 문서에 링크가 사라진다.

test("표시가 없는 문장은 그대로 한 덩어리다", () => {
  assert.deepEqual(parseMarks("Open to roles."), [{ type: "text", text: "Open to roles." }]);
});

test("**이름**과 [말](주소)를 가려낸다", () => {
  assert.deepEqual(parseMarks("I love **Stripe Press** and [photos](https://example.com/p)."), [
    { type: "text", text: "I love " },
    { type: "strong", text: "Stripe Press" },
    { type: "text", text: " and " },
    { type: "link", text: "photos", href: "https://example.com/p" },
    { type: "text", text: "." },
  ]);
});

test("문장 맨 앞의 표시 앞에 빈 덩어리를 만들지 않는다", () => {
  assert.deepEqual(parseMarks("**Relate** (YC22)"), [
    { type: "strong", text: "Relate" },
    { type: "text", text: " (YC22)" },
  ]);
});

test("글자로 풀면 표시는 사라지고 링크는 주소가 남는다", () => {
  assert.equal(
    toPlainText("Acquired by [Relate](https://www.relate.kr/) (**YC22**).", "https://site.test"),
    "Acquired by Relate (https://www.relate.kr/) (YC22)."
  );
});

test("사이트 안 경로는 어디서 읽어도 열리는 주소가 된다", () => {
  assert.equal(
    toPlainText("I've been [writing in public](/writing).", "https://site.test"),
    "I've been writing in public (https://site.test/writing)."
  );
});
