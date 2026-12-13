"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getStrings } from "@/lib/ui-strings";

// 모든 페이지 오른쪽 아래의 AI 영상통화 버튼. 누르면 서버(app/api/talk)가 대화방을
// 만들고, 그 방을 iframe으로 띄운다. 페이지를 여는 것만으로는 방을 만들지 않는다 —
// 방 하나가 곧 차감되는 통화 시간이다.
//
// 루트 레이아웃에 있어서 사이트 안에서 페이지를 옮겨 다녀도 통화가 끊기지 않는다.
// 창을 닫으면 iframe이 사라지면서 방문자가 방을 나간 것이 되고, lib/tavus.ts가
// 정해둔 시간 뒤에 방이 닫힌다 — 끝내는 요청을 따로 보내지 않는다.
type State =
  | { status: "idle"; failed: boolean }
  | { status: "connecting" }
  | { status: "open"; url: string };

export function TalkButton({ locale }: { locale: Locale }) {
  const t = getStrings(locale).talk;
  const [state, setState] = useState<State>({ status: "idle", failed: false });

  async function start() {
    setState({ status: "connecting" });
    try {
      const res = await fetch("/api/talk", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ locale }),
      });
      const data: { url?: unknown } = res.ok ? await res.json() : {};
      setState(
        typeof data.url === "string"
          ? { status: "open", url: data.url }
          : { status: "idle", failed: true }
      );
    } catch {
      setState({ status: "idle", failed: true });
    }
  }

  if (state.status === "open") {
    return (
      // 모바일에서는 좌우를 꽉 채운다. 높이는 화면이 낮아도 위쪽 내비게이션을
      // 덮지 않을 만큼만 쓴다.
      <section
        aria-label={t.start}
        className="fixed inset-x-3 bottom-3 z-talk flex h-[min(34rem,calc(100dvh-5.5rem))] flex-col overflow-hidden rounded-md border border-border-strong bg-surface-elevated shadow-popover sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[24rem]"
      >
        <div className="flex items-center justify-between px-3 py-2.5">
          <span className="text-fg-muted text-[13px] font-medium leading-none">
            {t.start}
          </span>
          <button
            type="button"
            onClick={() => setState({ status: "idle", failed: false })}
            className="text-fg text-[13px] font-medium leading-none transition-opacity duration-300 hover:opacity-60"
          >
            {t.end}
          </button>
        </div>
        {/* allow 목록은 Tavus 문서가 요구하는 그대로다. 카메라·마이크가 빠지면
            브라우저가 iframe 안의 권한 요청을 아예 막는다. */}
        <iframe
          src={state.url}
          title={t.start}
          allow="camera; microphone; fullscreen; display-capture; autoplay"
          className="block min-h-0 w-full flex-1 border-0"
        />
      </section>
    );
  }

  const connecting = state.status === "connecting";

  return (
    <div className="fixed right-5 bottom-5 z-talk flex flex-col items-end gap-2">
      {/* 안내가 나타날 때 스크린 리더가 읽도록, 문구를 담는 자리는 항상 둔다. */}
      <div aria-live="polite">
        {state.status === "idle" && state.failed && (
          <p className="max-w-[16rem] rounded-md border border-border-strong bg-surface-elevated px-3 py-2 text-fg-muted text-[13px] font-medium leading-snug shadow-popover">
            {t.unavailable}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={start}
        disabled={connecting}
        className="rounded-full border border-border-strong bg-surface px-4 py-2.5 text-fg text-[13px] font-medium leading-none tracking-[0.02em] shadow-popover transition-colors duration-200 hover:bg-surface-elevated disabled:text-fg-muted disabled:hover:bg-surface"
      >
        {connecting ? t.connecting : t.start}
      </button>
    </div>
  );
}
