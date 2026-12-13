import type { Locale } from "./i18n";

// 화면에 보이는 문구의 단일 출처.
//
// 값이 아니라 함수로 노출한다 — 어순이 언어마다 다르므로 조각을 호출부에서
// 이어붙이면(`{n}` + "편") 번역할 수 없는 형태가 된다. 문장 전체를 여기서 만든다.
//
// Strings 인터페이스가 두 사전을 강제로 맞춰준다. en에 키를 추가하고 ko를 빠뜨리면
// 런타임에 undefined가 새는 게 아니라 typecheck가 먼저 실패한다.
//
// 글 본문과 프론트매터는 여기 들어오지 않는다. 그건 콘텐츠지 UI가 아니다.
interface Strings {
  nav: {
    backHome: string;
  };
  notFound: string;
  // 화면 구석의 AI 영상통화 버튼(components/TalkButton.tsx).
  talk: {
    start: string;
    connecting: string;
    end: string;
    unavailable: string;
  };
}

const ko: Strings = {
  nav: {
    backHome: "← 처음으로",
  },
  notFound: "페이지를 찾을 수 없습니다.",
  talk: {
    start: "AI 민교와 영상통화",
    connecting: "연결하는 중…",
    end: "통화 끝내기",
    unavailable: "지금은 통화할 수 없습니다. 잠시 후 다시 시도해 주세요.",
  },
};

const en: Strings = {
  nav: {
    backHome: "← Back home",
  },
  notFound: "This page doesn't exist.",
  talk: {
    start: "Video call with AI Minkyo",
    connecting: "Connecting…",
    end: "End call",
    unavailable: "Can't start a call right now. Please try again later.",
  },
};

const DICTIONARIES: Record<Locale, Strings> = { ko, en };

export function getStrings(locale: Locale): Strings {
  return DICTIONARIES[locale];
}
