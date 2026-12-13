import "server-only";
import type { Locale } from "./i18n";

// 방문자가 AI와 영상통화를 하는 버튼(components/TalkButton.tsx)의 서버 쪽.
// API 키는 여기서만 쓴다 — 브라우저에는 대화방 주소(conversation_url)만 내려간다.
//
// 얼굴·말투·지식은 전부 Tavus PAL Maker의 PAL 설정에 있다. 여기서는 어느 PAL과
// 통화할지와 통화 한 번의 규칙(길이·언어)만 정한다 — 얼굴을 바꿔도 이 파일은
// 그대로다.

const ENDPOINT = "https://tavusapi.com/v2/conversations";

// 공개 사이트라 누구나 버튼을 누를 수 있고, 통화는 분 단위로 차감된다. 그래서
// 대화방이 쓸데없이 살아 있는 시간을 줄인다. 동시 통화 수가 정해진 플랜에서는
// 닫히지 않은 방이 다음 방문자를 막기도 한다.
const PROPERTIES = {
  // 통화 한 번의 상한. 플랜 상한보다 길게 적으면 Tavus가 플랜 상한으로 자른다.
  max_call_duration: 5 * 60,
  // 방을 만들었는데 아무도 들어오지 않으면 닫는다. 카메라·마이크 권한을
  // 허락할 시간은 남겨둔다.
  participant_absent_timeout: 60,
  // 방문자가 통화 창을 닫거나 사이트를 떠나면 닫는다. 기본값 0이 '바로'인지
  // '끄기'인지 문서가 분명하지 않아서 작은 양수로 적는다 — 잠깐 끊겼다 다시
  // 붙는 경우를 위해 몇 초는 기다린다.
  participant_left_timeout: 10,
};

// 앞의 언어로 대화를 시작하고, 방문자가 다른 쪽 언어로 말해도 알아듣는다.
const LANGUAGES: Record<Locale, string[]> = {
  ko: ["ko", "en"],
  en: ["en", "ko"],
};

// 키와 PAL이 둘 다 있어야 버튼을 그린다. 하나라도 없으면 누르는 순간 실패할
// 버튼이 되므로 아예 보이지 않게 한다(잔디 위젯과 같은 방식).
export function isTalkEnabled(): boolean {
  return Boolean(process.env.TAVUS_API_KEY && process.env.TAVUS_PAL_ID);
}

// 대화방을 하나 만들고 그 주소를 돌려준다. 실패하면 이유와 상관없이 null이다 —
// 동시 통화 수나 월 통화 시간을 넘겼을 때의 응답 형태는 문서에 없어서 방문자에게는
// 같은 안내를 보이고, 원인은 서버 로그(Vercel)에서 본다.
export async function createConversation(
  locale: Locale
): Promise<string | null> {
  const apiKey = process.env.TAVUS_API_KEY;
  const palId = process.env.TAVUS_PAL_ID;
  if (!apiKey || !palId) return null;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "x-api-key": apiKey, "content-type": "application/json" },
      body: JSON.stringify({
        pal_id: palId,
        properties: { ...PROPERTIES, languages: LANGUAGES[locale] },
      }),
      // 방문자가 '연결하는 중'에서 끝없이 기다리지 않게 한다.
      signal: AbortSignal.timeout(15_000),
    });

    if (!res.ok) {
      console.error(`[tavus] 대화방 생성 실패 ${res.status}: ${await res.text()}`);
      return null;
    }

    const { conversation_url: url } = (await res.json()) as {
      conversation_url?: unknown;
    };
    // iframe src로 그대로 들어가는 값이라 https 주소인지 확인한다.
    return typeof url === "string" && url.startsWith("https://") ? url : null;
  } catch (error) {
    console.error("[tavus] 대화방 생성 실패:", error);
    return null;
  }
}
