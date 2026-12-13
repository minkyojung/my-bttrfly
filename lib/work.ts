import type { Locale } from "./i18n";

// 경력. 이름(어디서)과 역할(무엇을)을 따로 둔다 — 화면이 이름은 밝게, 역할은
// 흐리게 그려서, 훑어보는 사람이 밝은 글자만 따라가도 어디에 있었는지 읽히게 한다.
//
// 최신이 위다. 모르는 값은 지어내지 않고 비워 둔다.
export interface Work {
  period: string;
  name: Record<Locale, string>;
  role?: Record<Locale, string>;
  // 로케일 프리픽스 없는 사이트 안 경로이거나 https 주소.
  href?: string;
  // 오른쪽 끝에 붙는 증거 한 단어. 숫자가 있는 줄에만 둔다.
  metric?: string;
  // 줄을 누르면 펼쳐지는 설명. 홈이 영어로 읽히는 자리라 영어로만 둔다.
  // **이름**은 밝게, [말](주소)는 밝은 링크로 그려진다. 설명이 있는 줄은 누르면 펼쳐지므로 href를 두지 않는다.
  // 한 항목이 불릿 한 줄이 된다.
  description?: readonly string[];
}

export const WORK: readonly Work[] = [
  {
    period: "26.10 ~",
    name: { ko: "Horizon Press", en: "Horizon Press" },
    role: { ko: "Translator", en: "Translator" },
    href: "https://www.instagram.com/hrznpress/",
  },
  {
    period: "26.07 ~ 26.12",
    name: { ko: "SKALA", en: "SKALA" },
    role: { ko: "AI Developer", en: "AI Developer" },
    metric: "−79% workload",
    description: [
      "One of 350 developers selected nationwide by SK.",
      "Built a corporate card fraud detector.",
      "Used rules, unsupervised ML, and a harness.",
      "Found new fraud patterns and cut workload by 79%.",
    ],
  },
  // 병역의 영어 표기. 병무청 영문 누리집과 법제처 영문 법령이 사회복무요원을
  // "Social Service Personnel"로 쓴다. "Alternative civilian service"는 쓰지 않는다 —
  // 영어로는 양심적 병역거부자의 대체복무(대체역)를 가리키는 말이라 뜻이 달라진다.
  {
    period: "24 ~ 26",
    name: { ko: "Military Service", en: "Military Service" },
    role: { ko: "Social Service Personnel", en: "Social Service Personnel" },
  },
  {
    period: "23 ~ 24",
    name: { ko: "Disquiet", en: "Disquiet" },
    role: { ko: "Growth/Ops", en: "Growth/Ops" },
    metric: "130K MAU",
    description: [
      "Led GTM and B2B ads for Korea's largest startup community.",
      "Grew it from 15K to 130K MAU in a year.",
      "Acquired by [Relate](https://www.relate.kr/) (YC22).",
    ],
  },
  {
    period: "21 ~ 23",
    name: { ko: "Mondragon Univ.", en: "Mondragon Univ." },
    role: { ko: "BBA (Withdraw)", en: "BBA (Withdraw)" },
  },
];
