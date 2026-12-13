import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { createConversation, isTalkEnabled } from "../lib/tavus.ts";

// 통화 버튼은 공개 사이트에서 누구나 누를 수 있고, 대화방 하나가 곧 차감되는 통화
// 시간이다. 키가 브라우저로 새거나 방이 상한 없이 열리는 실수는 화면에서는 안
// 보이고 청구서에서야 드러난다. 실제 Tavus를 부르지 않고 요청 모양을 여기서 지킨다.

const ENV_KEYS = ["TAVUS_API_KEY", "TAVUS_PAL_ID"] as const;
const saved: Record<string, string | undefined> = {};

beforeEach(() => {
  for (const key of ENV_KEYS) saved[key] = process.env[key];
  process.env.TAVUS_API_KEY = "test-key";
  process.env.TAVUS_PAL_ID = "test-pal";
});

afterEach(() => {
  for (const key of ENV_KEYS) {
    if (saved[key] === undefined) delete process.env[key];
    else process.env[key] = saved[key];
  }
});

function respond(status: number, body: unknown) {
  return async () =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "content-type": "application/json" },
    });
}

test("키나 PAL이 없으면 버튼을 그리지 않고 요청도 보내지 않는다", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", respond(200, {}));

  for (const key of ENV_KEYS) {
    const value = process.env[key];
    delete process.env[key];
    assert.equal(isTalkEnabled(), false);
    assert.equal(await createConversation("ko"), null);
    process.env[key] = value;
  }

  assert.equal(isTalkEnabled(), true);
  assert.equal(fetch.mock.callCount(), 0);
});

test("키는 헤더로만 보내고, 통화 길이와 빈 방의 수명에 상한을 건다", async (t) => {
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    respond(200, { conversation_url: "https://tavus.daily.co/abc" })
  );

  await createConversation("en");

  const [url, init] = fetch.mock.calls[0].arguments as [string, RequestInit];
  const headers = init.headers as Record<string, string>;
  const body = JSON.parse(init.body as string);

  assert.equal(url, "https://tavusapi.com/v2/conversations");
  assert.equal(init.method, "POST");
  assert.equal(headers["x-api-key"], "test-key");
  assert.ok(!JSON.stringify(body).includes("test-key"));
  assert.equal(body.pal_id, "test-pal");

  const { properties } = body;
  for (const field of [
    "max_call_duration",
    "participant_absent_timeout",
    "participant_left_timeout",
  ]) {
    assert.equal(typeof properties[field], "number", `${field}가 없다`);
  }
  assert.ok(properties.max_call_duration <= 5 * 60);
});

test("대화는 보고 있던 화면의 언어로 시작한다", async (t) => {
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    respond(200, { conversation_url: "https://tavus.daily.co/abc" })
  );

  await createConversation("ko");
  await createConversation("en");

  const languages = fetch.mock.calls.map(
    (call) =>
      JSON.parse((call.arguments[1] as RequestInit).body as string).properties
        .languages
  );
  assert.deepEqual(languages, [
    ["ko", "en"],
    ["en", "ko"],
  ]);
});

test("성공하면 대화방 주소를 돌려준다", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    respond(200, { conversation_url: "https://tavus.daily.co/abc" })
  );

  assert.equal(await createConversation("ko"), "https://tavus.daily.co/abc");
});

test("실패는 이유와 상관없이 null이다", async (t) => {
  t.mock.method(console, "error", () => {});

  const cases = [
    respond(401, { message: "Invalid access token" }),
    respond(400, { message: "concurrent conversation limit" }),
    respond(200, {}),
    // iframe src로 들어가는 값이다 — https가 아니면 쓰지 않는다.
    respond(200, { conversation_url: "javascript:alert(1)" }),
    async () => {
      throw new TypeError("fetch failed");
    },
  ];

  for (const impl of cases) {
    const fetch = t.mock.method(globalThis, "fetch", impl);
    assert.equal(await createConversation("ko"), null);
    fetch.mock.restore();
  }
});
