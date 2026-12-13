"use client";

import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// 누르면 아래로 설명이 펼쳐지는 한 줄. 줄과 설명은 서버가 그려서 넘기고,
// 여기서는 열림 상태 하나만 갖는다.
//
// 높이는 grid 행을 0fr ↔ 1fr로 바꿔 움직인다 — 내용 높이를 재지 않아도 되고
// CSS 전환만으로 부드럽게 열린다.
export function ExpandableLine({
  lead,
  row,
  children,
  className,
  defaultOpen = false,
}: {
  // 줄 맨 앞에 놓이되 버튼 바깥에 있는 것. 이름에 링크를 걸 때 쓴다 — 버튼 안에는
  // 링크를 넣을 수 없어서, 이름은 눌러서 이동하고 그 뒤쪽은 눌러서 펼친다.
  lead?: React.ReactNode;
  row: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  // 처음부터 펼쳐 둘지.
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <li data-line className={className}>
      <div className="group/row flex items-baseline">
        {lead}
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="relative flex min-w-0 flex-1 items-baseline gap-4 rounded-sm py-0.5 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          {row}
          {/* 펼칠 수 있다는 표시. 열 바깥(오른쪽)에 띄워서 다른 줄과 오른쪽 끝이 어긋나지
              않게 한다. 마우스가 있는 기기에서는 줄에 올렸을 때만 보이고, 터치 기기에서는
              hover가 없으니 늘 보인다. 열리면 뒤집힌다. */}
          <HugeiconsIcon
            icon={ArrowDown01Icon}
            aria-hidden
            strokeWidth={1.5}
            className={cn(
              "absolute left-full top-1/2 ml-1.5 size-3.5 -translate-y-1/2 text-fg-subtle transition-[opacity,transform] duration-200 motion-reduce:transition-none [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/row:opacity-100 [@media(hover:hover)]:group-has-[:focus-visible]/row:opacity-100",
              open && "rotate-180 [@media(hover:hover)]:opacity-100"
            )}
          />
        </button>
      </div>
      <div
        // 닫혀 있을 때는 안의 링크가 Tab에 걸리거나 읽히지 않게 한다.
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </li>
  );
}
