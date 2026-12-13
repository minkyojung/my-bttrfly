import type { Locale } from "./i18n";

// /about의 내용. 구조가 있는 데이터라 마크다운(content/pages)이 아니라 여기 있다 —
// 같은 값이 JSON-LD(personSchema)와 llms.txt로도 나가므로 문장이 아니라 필드여야 한다.
//
// 언어별로 다른 값은 Record<Locale, …>로 둔다. 기간·기술 이름처럼 번역할 것이 없는
// 값은 그대로 둔다 — 두 벌로 만들면 한쪽만 고치는 일이 반드시 생긴다.
export const aboutContent = {
  // 프로필 사진 아래 한 줄. 디스콰이엇 이야기 전체는 /disquiet에 있다.
  tagline: {
    ko: "글과 제품을 정말 좋아합니다.",
    en: "I really love writing and SaaS.",
  },

  intro: {
    ko: [
      "운영과 엔지니어링 사이에서 일합니다. 한국에서 가장 큰 스타트업 커뮤니티 디스콰이엇에서 운영을 맡아 12개월 동안 회원을 15,000명에서 130,000명까지 늘렸고, 이후 사회복무요원으로 복무하며 혼자 제품을 만들어 왔습니다.",
    ],
    en: [
      "I work between operations and engineering. After leading operations at Disquiet — Korea's largest startup community, growing from 15,000 to 130,000 members in twelve months — I've been building independent projects during my alternative civilian service.",
    ],
  },

  // 홈(Home C)의 About me. 채용 담당자가 영어로 훑어보는 자리라 언어와 상관없이
  // 영어로 둔다. **로 감싼 말(고유명사)은 밝게, [말](주소)는 밝은 링크로,
  // 나머지는 흐리게 그린다.
  aboutMe: [
    "I believe good software has a point of view on how work should be done.",
    "I look for old books that deserve a second life, which is why I love **Stripe Press**.",
    "I've been [writing in public](/writing) for four years.",
    "I also [take photos](https://www.instagram.com/williamjungfilm/), in case this software thing doesn't work out.",
  ],
  // 지금 상태 한 줄. About me의 마지막 줄로 놓이고, 앞에 강조색 점이 붙는다.
  status: "Open to product engineering roles.",

  background: [
    {
      period: "2024–2026",
      role: {
        ko: "사회복무요원",
        en: "Alternative civilian service",
      },
    },
    {
      period: "2023–2024",
      role: {
        ko: "Growth/Ops at Disquiet",
        en: "Growth/Ops at Disquiet",
      },
    },
    {
      period: "2021–2023",
      role: {
        ko: "BBA Mondragon Univ. (WD)",
        en: "BBA Mondragon Univ. (WD)",
      },
    },
  ],

  selectedWork: [
    {
      name: "flowcap",
      url: "https://github.com/minkyojung/flowcap",
      language: "Swift",
      license: "MIT",
      description: {
        ko: "Agent가 작업을 관찰하고 여러 언어로 설명합니다.",
        en: "An agent watches your work and explains it in multiple languages.",
      },
    },
  ],

  // 기술 이름은 번역하지 않는다.
  stack: ["TypeScript", "Rust", "Swift", "React", "Next.js", "Postgres"],

  exploring: {
    ko: ["Local AI", "AI Clone"],
    en: ["Local AI", "AI Clone"],
  },
} as const;

// 구조화 데이터(JSON-LD)와 llms.txt가 쓰는 판. 기계가 읽는 문서라 영어로 고정한다.
export const MACHINE_LOCALE: Locale = "en";
