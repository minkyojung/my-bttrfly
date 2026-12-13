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
  // 로케일 프리픽스 없는 경로(/writing)다.
  href?: string;
  // public/ 아래의 아이콘. 없으면 화면이 이름 첫 글자로 대신한다.
  icon?: string;
  // 기술 이름은 번역하지 않는다.
  stack?: readonly string[];
  // 홈에서 줄을 펼쳤을 때 보이는 설명. 한 항목이 불릿 한 줄이 된다. 홈이 영어로
  // 읽히는 자리라 영어로만 둔다. **이름**은 밝게, [말](주소)는 밝은 링크로 그려진다.
  details?: readonly string[];
  // 홈에서 처음부터 펼쳐 둔다. 대표작 하나에만 둔다.
  featured?: boolean;
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "octave",
    name: "Octave",
    summary: {
      ko: "Claude Code를 더 잘 쓰기 위한 Mac 앱입니다.",
      en: "a Mac app for running Claude Code agents",
    },
    href: "https://octave-page-delta.vercel.app/",
    details: [
      "Built it because no IDE let me add what I needed",
      "Runs every task in its own git worktree",
      "Learns how a repo is tested, then checks every change against it",
    ],
    featured: true,
  },
  {
    slug: "fitz",
    name: "Fitz",
    summary: {
      ko: "책 번역을 위한 에이전트 하네스입니다.",
      en: "a translation harness that learns how I edit",
    },
    href: "https://fitz-nine.vercel.app/",
    details: [
      "Records every edit I make, and why",
      "Hands those edits to the agent for the next book",
      "Trains a local model on them (in progress)",
    ],
  },
];
