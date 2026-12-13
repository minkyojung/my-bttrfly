import type { Config } from "tailwindcss";

// shadcn/ui 토큰은 새 색을 들이지 않고 기존 --color-* 변수를 가리킨다 — 값이
// 두 벌이 되면 한쪽만 고치게 된다. color-mix로 감싸는 이유: shadcn 부품은
// bg-primary/90처럼 투명도 수식을 쓰는데, Tailwind 3은 var() 문자열 색에
// <alpha-value> 자리가 없으면 그 클래스를 아예 만들지 않는다.
const token = (name: string) =>
  `color-mix(in srgb, var(${name}) calc(<alpha-value> * 100%), transparent)`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: {
          DEFAULT: "var(--color-surface)",
          elevated: "var(--color-surface-elevated)",
        },
        fg: {
          DEFAULT: "var(--color-fg)",
          muted: "var(--color-fg-muted)",
          subtle: "var(--color-fg-subtle)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          strong: "var(--color-border-strong)",
        },
        accent: {
          warm: "var(--color-accent-warm)",
          DEFAULT: token("--color-surface-elevated"),
          foreground: token("--color-fg"),
        },
        // 강조색. shadcn/ui의 accent는 호버 배경이라는 다른 뜻이어서 이름을 따로 둔다.
        // token()으로 감싸야 bg-brand/30 같은 투명도 수식이 만들어진다.
        brand: token("--color-brand"),
        // shadcn/ui가 기대하는 이름들. 위의 사이트 토큰과 같은 변수를 본다.
        // border는 위의 border.DEFAULT가 그대로 그 역할을 한다.
        background: token("--color-bg"),
        foreground: token("--color-fg"),
        card: {
          DEFAULT: token("--color-surface"),
          foreground: token("--color-fg"),
        },
        popover: {
          DEFAULT: token("--color-surface"),
          foreground: token("--color-fg"),
        },
        primary: {
          DEFAULT: token("--color-fg"),
          foreground: token("--color-bg"),
        },
        secondary: {
          DEFAULT: token("--color-surface-elevated"),
          foreground: token("--color-fg"),
        },
        muted: {
          DEFAULT: token("--color-surface"),
          foreground: token("--color-fg-muted"),
        },
        // 사이트의 신호색은 하나뿐이다(오류 화면도 이 색을 쓴다).
        destructive: {
          DEFAULT: token("--color-accent-warm"),
          foreground: token("--color-fg"),
        },
        input: token("--color-border-strong"),
        ring: token("--color-fg-subtle"),
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
      },
      boxShadow: {
        popover: "var(--shadow-popover)",
      },
      zIndex: {
        popover: "var(--z-popover)",
        talk: "var(--z-talk)",
        nav: "var(--z-nav)",
      },
      maxWidth: {
        content: "var(--content-width)",
        wide: "var(--width-wide)",
      },
      fontFamily: {
        // 라틴 글자는 Figtree(app/[locale]/layout.tsx가 싣는다). Figtree에는 한글이
        // 없어 한글은 뒤의 글꼴로 넘어간다 — Apple 기기에서는 Apple SD 산돌고딕 Neo,
        // 그 밖에서는 Pretendard.
        sans: ["var(--font-figtree)", "-apple-system", "BlinkMacSystemFont", "'Pretendard'", "'Segoe UI'", "sans-serif"],
        serif: ["'BookkMyungjo'", "'KoPub Batang'", "'Noto Serif KR'", "'Batang'", "'Georgia'", "serif"],
      },
      // 글 본문의 타이포그래피 단일 출처. 본문을 렌더하는 곳이 `prose` 하나만
      // 붙이면 같은 모습이 되도록 여기에 모아둔다. 예전에는 크기·간격이 발행
      // 페이지의 클래스 문자열에 흩어져 있어서 화면마다 결과가 달랐다.
      // 폭·최소높이 같은 '배치'는 위치마다 달라야 하므로 각 호출부에 남긴다.
      typography: (theme: (path: string) => string[]) => ({
        DEFAULT: {
          css: {
            fontFamily: theme("fontFamily.serif").join(", "),
            fontSize: "18px",
            lineHeight: "1.7",
            fontWeight: "400",
            // 폭은 각 화면이 정한다(발행 페이지는 max-w-content로 제한).
            // 플러그인 기본값 65ch가 끼어들지 않게 푼다.
            maxWidth: "none",

            "h1, h2, h3, h4, h5, h6": { fontWeight: "900" },
            h1: {
              fontSize: "1.875rem",
              lineHeight: "2.25rem",
              marginTop: "2.5rem",
              marginBottom: "1.5rem",
            },
            h2: {
              fontSize: "1.5rem",
              lineHeight: "2rem",
              marginTop: "2rem",
              marginBottom: "1rem",
            },
            h3: {
              fontSize: "1.25rem",
              lineHeight: "1.75rem",
              marginTop: "1.5rem",
              marginBottom: "0.75rem",
            },
            p: { marginBottom: "0.5rem" },
            blockquote: {
              borderLeftWidth: "2px",
              paddingLeft: "1rem",
              fontStyle: "italic",
              marginBottom: "0.5rem",
            },
            // 플러그인이 인용문 앞뒤에 따옴표를 자동으로 넣는다. 좌측 선과
            // 기울임으로 이미 구분되므로 지운다(인라인 코드의 백틱과 같은 경우).
            "blockquote p:first-of-type::before": { content: "none" },
            "blockquote p:last-of-type::after": { content: "none" },
            ul: {
              listStyleType: "disc",
              paddingLeft: "1.25rem",
              marginBottom: "0.5rem",
            },
            ol: {
              listStyleType: "decimal",
              paddingLeft: "1.25rem",
              marginBottom: "0.5rem",
            },
            // 위아래를 모두 지정한다. 한쪽만 지정하면 플러그인 기본값(marginTop
            // 0.5em)이 남아 실제 간격을 그쪽이 결정해 버린다.
            li: { marginTop: "0.125rem", marginBottom: "0.125rem" },
            "li > ul, li > ol": {
              marginTop: "0.125rem",
              marginBottom: "0.125rem",
            },
            // 항목 사이에 빈 줄을 넣으면 마크다운이 각 항목을 <p>로 감싼다.
            // 그대로 두면 같은 목록이 작성 방식에 따라 5배 다른 간격으로 보이므로,
            // 감싸진 경우에도 위와 같은 간격이 되게 맞춘다.
            "li p": { marginTop: "0.125rem", marginBottom: "0.125rem" },
            "li > p:first-child": { marginTop: "0.125rem" },
            "li > p:last-child": { marginBottom: "0.125rem" },
            hr: { marginTop: "2rem", marginBottom: "2rem" },
            code: {
              // 배경이 있어야 좌우 여백이 의미를 갖는다(예전엔 여백만 있고
              // 배경이 없어 아무 구분도 되지 않았다).
              backgroundColor: "var(--color-surface)",
              paddingLeft: "0.25rem",
              paddingRight: "0.25rem",
              borderRadius: "var(--radius-sm)",
              // em이라 주변 글자 크기를 따라간다. 고정 크기면 본문 18px 옆에서
              // 유독 작아 보이고, 제목 안에 들어갈 때도 어긋난다.
              fontSize: "0.9em",
            },
            // 플러그인이 인라인 코드 앞뒤에 백틱 문자를 넣는다. 배경으로 이미
            // 구분되므로 지운다.
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            pre: {
              padding: "1rem",
              borderRadius: "var(--radius-md)",
              marginBottom: "1rem",
            },
            a: {
              textDecorationLine: "underline",
              "&:hover": { opacity: "0.6" },
            },

            // 이미지. max-width(100%)라서 본문보다 크면 줄어들고 작으면 원본
            // 크기를 지킨다 — width:100%로 두면 작은 스크린샷이 억지로 늘어나
            // 흐려진다. 비율은 어떤 경우에도 브라우저가 알아서 지킨다.
            img: {
              display: "block",
              maxWidth: "100%",
              height: "auto",
              borderRadius: "var(--radius-md)",
            },

            // 표. 플러그인 기본값은 가로선만 긋는 신문 기사 스타일인데,
            // 셀 경계가 보이는 격자 모양을 쓴다(remark-gfm이 표를 켜둔다).
            table: {
              borderCollapse: "collapse",
              tableLayout: "auto",
              width: "100%",
              marginTop: "1rem",
              marginBottom: "1rem",
            },
            // 선택자를 'table th, table td'로 적는 이유: 'th, td'는 플러그인에도
            // 있는 키라 병합되면서 그 자리(앞쪽)에 놓이고, 뒤에 오는 플러그인의
            // 세부 규칙(tbody td, 양끝 셀 여백 0 등)에 덮인다. 플러그인에 없는
            // 선택자를 쓰면 뒤에 출력되어 의도대로 적용된다.
            "table th, table td": {
              border: "1px solid var(--color-border-strong)",
              padding: "6px 10px",
              verticalAlign: "top",
              textAlign: "left",
            },
            "table th": {
              backgroundColor: "var(--color-surface)",
              fontWeight: "700",
            },
            // 셀 안의 문단은 표 높이를 키우지 않도록 마진을 없앤다.
            "table th p, table td p": { marginTop: "0", marginBottom: "0" },
            // 아래는 플러그인의 기본 표 스타일을 무력화하는 것들이다. 그대로 두면
            // 셀 격자 위에 가로선이 겹치고, 양끝 셀의 안쪽 여백이 0이 된다.
            thead: { borderBottomWidth: "0" },
            "tbody tr": { borderBottomWidth: "0" },

            // 강조(굵게·링크·코드·인용)는 본문과 같은 밝기로 둔다. 굵기·밑줄·
            // 배경이 이미 구분 역할을 하므로, 대비까지 낮추면 강조하려던 것이
            // 오히려 본문보다 흐려진다. fg-muted는 날짜·캡션처럼 덜 중요한 것에 쓴다.
            "--tw-prose-headings": "var(--color-fg)",
            "--tw-prose-body": "var(--color-fg)",
            "--tw-prose-bold": "var(--color-fg)",
            "--tw-prose-quotes": "var(--color-fg)",
            "--tw-prose-quote-borders": "var(--color-fg)",
            "--tw-prose-links": "var(--color-fg)",
            "--tw-prose-code": "var(--color-fg)",
            "--tw-prose-pre-code": "var(--color-fg)",
            // 페이지 배경과 같은 색이면 블록이 전혀 구분되지 않는다.
            "--tw-prose-pre-bg": "var(--color-surface)",
            "--tw-prose-borders": "var(--color-surface-elevated)",
            "--tw-prose-counters": "var(--color-fg)",
            "--tw-prose-bullets": "var(--color-fg)",
            "--tw-prose-hr": "var(--color-fg-subtle)",
          },
        },
        // 새 화면(components/site)의 본문. `prose prose-site`로 쓴다 — 위의
        // DEFAULT 위에 얹혀 달라지는 것만 적는다. DEFAULT를 바로 고치지 않는
        // 이유: 예전 화면들(/now, /books 등)이 아직 그것을 쓴다. 그 화면들을
        // 다 옮기면 이 내용을 DEFAULT로 올리고 변형을 지운다.
        //
        // 홈 목록과 같은 규칙을 따른다: 글꼴은 sans, 위계는 밝기로 나눈다.
        // 크기만 홈(14px)보다 크다 — 긴 글을 읽는 크기는 목록을 훑는 크기와 다르다.
        //
        // 아래에서 플러그인·DEFAULT의 규칙을 다시 적는 곳이 여럿이다. 선택자가
        // 전부 :where()라 우선순위가 같고, 뒤에 나오는 이 변형의 `p` 하나가
        // 앞선 `li p`나 `> :first-child`까지 덮어 버리기 때문이다.
        site: {
          css: {
            fontFamily: theme("fontFamily.sans").join(", "),
            fontSize: "16px",
            lineHeight: "1.75",
            // body의 기본 자간(-0.03em)은 예전 화면의 것이다.
            letterSpacing: "0",

            "h1, h2, h3, h4, h5, h6": { fontWeight: "500" },
            h1: {
              fontSize: "1.25rem",
              lineHeight: "1.4",
              marginTop: "2.5em",
              marginBottom: "0.75em",
            },
            h2: {
              fontSize: "1.125rem",
              lineHeight: "1.4",
              marginTop: "2.5em",
              marginBottom: "0.75em",
            },
            h3: {
              fontSize: "1rem",
              lineHeight: "1.5",
              marginTop: "2em",
              marginBottom: "0.5em",
            },
            p: { marginTop: "1.5em", marginBottom: "1.5em" },
            // 강조는 밝기와 굵기로만 한다. 한글에는 기울임꼴이 없어 브라우저가
            // 글자를 억지로 눕히므로 인용문도 세우고, 대신 한 단계 어둡게 둔다.
            strong: { fontWeight: "600" },
            em: { fontStyle: "normal", color: "var(--color-fg-muted)" },
            a: {
              fontWeight: "400",
              textDecorationColor: "var(--color-fg-subtle)",
              textUnderlineOffset: "4px",
            },
            blockquote: {
              fontStyle: "normal",
              fontWeight: "400",
              marginTop: "1.5em",
              marginBottom: "1.5em",
            },
            "blockquote p": { marginTop: "0.5em", marginBottom: "0.5em" },
            ul: { marginTop: "1.5em", marginBottom: "1.5em" },
            ol: { marginTop: "1.5em", marginBottom: "1.5em" },
            li: { marginTop: "0.375em", marginBottom: "0.375em" },
            "li > ul, li > ol": {
              marginTop: "0.375em",
              marginBottom: "0.375em",
            },
            "li p": { marginTop: "0.375em", marginBottom: "0.375em" },
            "li > p:first-child": { marginTop: "0.375em" },
            "li > p:last-child": { marginBottom: "0.375em" },
            "table th p, table td p": { marginTop: "0", marginBottom: "0" },
            hr: { marginTop: "2.5em", marginBottom: "2.5em" },
            pre: {
              fontSize: "0.875em",
              lineHeight: "1.6",
              marginTop: "1.5em",
              marginBottom: "1.5em",
            },
            img: {
              // 사진은 모서리를 둥글리지 않고 찍힌 그대로 싣는다.
              borderRadius: "0",
              marginTop: "2em",
              marginBottom: "2em",
            },
            // 제목 바로 아래와 본문의 처음·끝에는 문단 여백을 두지 않는다.
            "h1 + *, h2 + *, h3 + *, h4 + *, hr + *": { marginTop: "0" },
            "> :first-child": { marginTop: "0" },
            "> :last-child": { marginBottom: "0" },

            // 본문은 흰색보다 한 단계 눌러 둔다 — 긴 글을 순백으로 읽으면 눈이
            // 부시고, 제목·굵은 글씨·링크가 밝기로 구분될 자리도 없어진다.
            // fg-muted는 긴 글을 읽기에는 너무 어두워 그 사이 값을 쓴다.
            "--tw-prose-body":
              "color-mix(in srgb, var(--color-fg) 80%, var(--color-bg))",
            "--tw-prose-quotes": "var(--color-fg-muted)",
            "--tw-prose-quote-borders": "var(--color-fg-subtle)",
            "--tw-prose-counters": "var(--color-fg-subtle)",
            "--tw-prose-bullets": "var(--color-fg-subtle)",
            "--tw-prose-hr": "var(--color-border-strong)",
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
