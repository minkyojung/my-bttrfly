import type { Locale } from "./i18n";

// 홈의 About me와, 같은 사실을 기계가 읽는 문서(JSON-LD, llms.txt)로 내보낼 때 쓰는
// 값. 경력은 lib/work.ts, 프로젝트는 lib/projects.ts에 있다.
export const aboutContent = {
  // 홈의 About me. 채용 담당자가 영어로 훑어보는 자리라 언어와 상관없이
  // 영어로 둔다. **로 감싼 말(고유명사)은 밝게, [말](주소)는 밝은 링크로,
  // 나머지는 흐리게 그린다.
  aboutMe: [
    "Good software has a point of view on how work should be done.",
    "Always hunting for old books that deserve a second life, which is why I love **Stripe Press**.",
    "[Writing in public](/writing) for four years.",
    "[Taking photos](https://www.instagram.com/williamjungfilm/), in case this software thing doesn't work out.",
  ],
  // 지금 상태 한 줄. About me의 마지막 줄로 놓이고, 앞에 강조색 점이 붙는다.
  status: "Open to product engineering roles.",

  // 기술 이름은 번역하지 않는다.
  stack: ["TypeScript", "Rust", "Swift", "React", "Next.js", "Postgres"],

  exploring: {
    ko: ["Local AI", "AI Clone"],
    en: ["Local AI", "AI Clone"],
  },
} as const;

// 구조화 데이터(JSON-LD)와 llms.txt가 쓰는 판. 기계가 읽는 문서라 영어로 고정한다.
export const MACHINE_LOCALE: Locale = "en";
