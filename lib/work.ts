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
}

export const WORK: readonly Work[] = [
  {
    period: "2024–2026",
    name: { ko: "사회복무요원", en: "Alternative civilian service" },
  },
  {
    period: "2023–2024",
    name: { ko: "Disquiet", en: "Disquiet" },
    role: { ko: "Growth/Ops", en: "Growth/Ops" },
    href: "/disquiet",
    metric: "130K MAU",
  },
  {
    period: "2021–2023",
    name: { ko: "Mondragon Univ.", en: "Mondragon Univ." },
    role: { ko: "BBA (WD)", en: "BBA (WD)" },
  },
];
