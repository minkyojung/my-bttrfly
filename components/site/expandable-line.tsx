"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// 누르면 아래로 설명이 펼쳐지는 한 줄. 줄과 설명은 서버가 그려서 넘기고,
// 여기서는 열림 상태 하나만 갖는다.
//
// 높이는 grid 행을 0fr ↔ 1fr로 바꿔 움직인다 — 내용 높이를 재지 않아도 되고
// CSS 전환만으로 부드럽게 열린다.
export function ExpandableLine({
  row,
  children,
  className,
}: {
  row: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <li data-line className={className}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-baseline gap-4 rounded-sm py-0.5 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      >
        {row}
      </button>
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
