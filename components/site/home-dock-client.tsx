"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface DockItem {
  slug: string;
  name: string;
  // 서버가 그린 타일과 카드. 여기서는 보이고 숨기는 일만 한다.
  tile: React.ReactNode;
  card: React.ReactNode;
}

// 한 항목에 초점이 가면 나머지(다른 아이콘·이름·소개)는 흐려지며 물러난다.
// 움직임 줄이기를 켠 사람에게는 흐림도 전환도 없이 옅어지기만 한다.
const RECEDE =
  "transition-[opacity,filter] duration-200 ease-out motion-reduce:transition-none";
const RECEDED = "opacity-40 blur-sm motion-reduce:blur-none";

// 카드 자리. 좁은 화면에서는 줄 전체(ul)를 기준으로 그 아래 가운데에 놓는다 —
// 아이콘마다 가운데를 맞추면 끝 아이콘의 카드가 화면 밖으로 잘리고, 이름 위로는
// 카드가 들어갈 높이가 없다. md 이상에서는 li가 기준이 되어 그 아이콘 바로 위로
// 올라온다(w-64면 열 가장자리 아이콘이어도 화면 안에 남는다). 아이콘과 카드 사이
// 틈은 margin이 아니라 padding이다 — 커서가 그 틈을 지나는 동안에도 줄 안에 있어야
// 카드가 닫히지 않는다.
const CARD =
  "absolute left-1/2 top-full z-popover w-64 max-w-full -translate-x-1/2 pt-3 md:bottom-full md:top-auto md:max-w-none md:pb-3 md:pt-0";

export function HomeDockClient({
  heading,
  items,
  intro,
}: {
  heading: React.ReactNode;
  items: readonly DockItem[];
  intro: React.ReactNode;
}) {
  // 상태는 '어느 항목에 초점이 있는가' 하나뿐이다.
  const [focused, setFocused] = useState<string | null>(null);
  const rowRef = useRef<HTMLUListElement>(null);
  const isFocused = focused !== null;

  // 줄 바깥을 누르거나 Esc를 누르면 닫는다. iOS Safari는 탭한 버튼에 포커스를
  // 주지 않아 blur가 오지 않으므로, '바깥을 누름'은 여기서 직접 듣는다.
  useEffect(() => {
    if (!isFocused) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rowRef.current?.contains(event.target as Node)) setFocused(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFocused(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isFocused]);

  return (
    // 12rem은 PageShell의 위아래 여백(pt-24 + pb-24)이다. 좁은 화면에서는 세 덩어리를
    // 세로 가운데에 모으고, md 이상에서는 아이콘 줄을 정확히 가운데에 둔다 — 위아래
    // 1fr이 같은 높이가 되므로 줄 위에는 언제나 아래 소개만큼의 높이가 남고, 카드가
    // 그 안으로 올라온다.
    <div className="grid min-h-[calc(100svh-12rem)] content-center text-center md:grid-rows-[1fr_auto_1fr]">
      <div className={cn("pb-10 md:self-end", RECEDE, isFocused && RECEDED)}>
        {heading}
      </div>

      <ul
        ref={rowRef}
        className="relative flex flex-wrap justify-center gap-x-5 gap-y-6 sm:gap-x-8"
        // 터치는 손을 떼는 순간 leave가 오므로 마우스만 듣는다. 터치는 탭(click)으로 연다.
        // 줄(ul)에서 듣는 이유: 아이콘 사이 틈을 지날 때 닫혔다 다시 열리며 깜박이지 않게.
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setFocused(null);
        }}
        // 포커스가 줄 바깥의 다른 요소로 옮겨 갈 때만 닫는다. relatedTarget이 없는
        // 경우(카드 글자를 누름, 창 전환)는 위의 pointerdown이 판단한다.
        onBlur={(event) => {
          const next = event.relatedTarget;
          if (next && !event.currentTarget.contains(next)) setFocused(null);
        }}
      >
        {items.map((item) => {
          const open = item.slug === focused;
          const cardId = `home-dock-${item.slug}`;

          return (
            <li
              key={item.slug}
              className="md:relative"
              // 카드 안 링크에서 Esc를 누르면 카드가 숨으며 포커스가 갈 곳을 잃는다.
              // 아이콘으로 돌려놓은 뒤 닫는다.
              onKeyDown={(event) => {
                if (event.key !== "Escape") return;
                event.currentTarget
                  .querySelector<HTMLButtonElement>(":scope > button")
                  ?.focus();
                setFocused(null);
              }}
            >
              <button
                type="button"
                aria-expanded={open}
                aria-controls={cardId}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setFocused(item.slug);
                }}
                onFocus={() => setFocused(item.slug)}
                onClick={() => setFocused(item.slug)}
                // 흐림은 li가 아니라 버튼에 건다. filter는 절대 위치 자손의 기준 상자를
                // 바꾸므로, li에 걸면 카드가 열리는 순간 엉뚱한 자리에서 튀어나온다.
                className={cn(
                  "flex flex-col items-center gap-2 rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  RECEDE,
                  isFocused && !open && RECEDED
                )}
              >
                {item.tile}
                <span
                  className={cn(
                    "whitespace-nowrap rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium leading-5 transition-colors duration-200",
                    open ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.name}
                </span>
              </button>

              <div
                id={cardId}
                className={cn(
                  CARD,
                  "transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:translate-y-0 motion-reduce:transition-none",
                  open
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-2 opacity-0",
                  // 다른 아이콘으로 옮겨 갈 때는 이전 카드를 바로 지운다. 함께 서서히
                  // 사라지면 두 카드가 겹쳐 보인다. 완전히 떠날 때만 천천히 닫힌다.
                  isFocused && !open && "duration-0"
                )}
              >
                {item.card}
              </div>
            </li>
          );
        })}
      </ul>

      <div className={cn("pt-10 md:self-start", RECEDE, isFocused && RECEDED)}>
        {intro}
      </div>
    </div>
  );
}
