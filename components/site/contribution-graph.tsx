import { getGitHubData, type ContributionDay } from "@/lib/github";

// GitHub의 최근 1년 기여(잔디). 서버에서 사각형 격자로 그린다 — 한 열이 한 주,
// 위에서 아래로 일요일부터 토요일이다.
//
// 색은 페이지의 규칙을 따른다: 기여가 많을수록 밝게. 강조색은 가장 많은 날에만
// 쓴다 — 칸마다 칠하면 강조색이 화면에서 가장 넓은 면이 된다.
const LEVEL_CLASS: Record<ContributionDay["level"], string> = {
  0: "bg-foreground/5",
  1: "bg-foreground/15",
  2: "bg-foreground/30",
  3: "bg-foreground/50",
  4: "bg-brand",
};

// 개발 서버에는 토큰이 없는 일이 많다. 그때는 표본으로 모양을 본다 —
// 프로덕션에서는 절대 지어낸 기록을 그리지 않는다.
function sampleDays(): ContributionDay[] {
  const today = new Date();
  const start = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate() - 364));
  return Array.from({ length: 365 }, (_, i) => {
    const date = new Date(start.getTime() + i * 86_400_000);
    // 날짜 번호로 만든 고정된 무늬 — 새로 고칠 때마다 바뀌지 않는다.
    const level = ((i * 7919) % 11 > 3 ? (i * 104729) % 5 : 0) as ContributionDay["level"];
    return { date: date.toISOString().slice(0, 10), count: level * 6, level };
  });
}

export async function ContributionGraph() {
  const data = await getGitHubData();
  const days =
    data?.days ?? (process.env.NODE_ENV === "development" ? sampleDays() : undefined);
  if (!days || days.length === 0) return null;

  const total = (
    data?.totalContributions ?? days.reduce((sum, day) => sum + day.count, 0)
  ).toLocaleString("en-US");
  // 첫 주가 일요일에 시작하지 않으면 첫 칸을 그 요일의 행에 놓는다.
  const firstRow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay() + 1;

  return (
    <div
      role="img"
      aria-label={`${total} GitHub contributions in the last year`}
      className="grid grid-flow-col grid-rows-7 auto-cols-fr gap-0.5"
    >
      {days.map((day, i) => (
        <span
          key={day.date}
          style={i === 0 ? { gridRowStart: firstRow } : undefined}
          className={`aspect-square rounded-[1px] ${LEVEL_CLASS[day.level]}`}
        />
      ))}
    </div>
  );
}
