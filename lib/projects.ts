import type { Locale } from "./i18n";

// 만든 것·한 일의 단일 출처.
//
// 텍스트 페이지와 상호작용 화면이 같은 목록을 읽는다 — 상호작용 쪽에만 있는
// 정보가 생기면 마우스를 올리지 않은 사람(모바일, 급한 사람, 기계)은 그걸
// 영영 못 본다. 그래서 문장이 아니라 필드로 둔다.
//
// 모르는 값은 지어내지 않고 비워 둔다. 선택 필드가 비면 화면은 그 줄을 그리지
// 않는다.
export interface Project {
  // /projects/<slug>의 주소가 된다. 한번 공개하면 바꾸지 않는다.
  slug: string;
  name: string;
  // 한 줄. 목록의 행과 상호작용 카드가 같은 문장을 쓴다.
  summary: Record<Locale, string>;
  // 눌렀을 때 가는 곳. https 주소(저장소·서비스)이거나, 사이트 안의 페이지면
  // 로케일 프리픽스 없는 경로(/disquiet)다.
  href?: string;
  // public/ 아래의 아이콘. 없으면 화면이 이름 첫 글자로 대신한다.
  icon?: string;
  // 기술 이름은 번역하지 않는다.
  stack?: readonly string[];
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "flowcap",
    name: "Flowcap",
    summary: {
      ko: "Agent가 작업을 관찰하고 여러 언어로 설명합니다.",
      en: "An agent watches your work and explains it in multiple languages.",
    },
    href: "https://github.com/minkyojung/flowcap",
    stack: ["Swift"],
  },
  {
    slug: "momo",
    name: "Momo",
    summary: {
      ko: "Gmail, Slack 등의 데이터를 가져와 Graph Memory를 만듭니다.",
      en: "Pulls data from Gmail, Slack and more to build a graph memory.",
    },
    href: "https://github.com/momo-personal-assistant/momo-research",
  },
];
