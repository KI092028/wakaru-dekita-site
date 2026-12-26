import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { LongDivisionGame } from "@/components/division/long-division-game";

export const metadata = pageMetadata("/learn/long-division-2", {
  title: "わり算のひっ算（2けたでわる） | わかる・できる",
  description:
    "小学4年生向け、2けたでわるわり算のひっ算を無料でれんしゅうできます。わる数をがい数にして仮の商の見当をつけ、合わなければ1つ増減する手順を1手ずつ進められます。",
});

export default function LongDivisionTwoDigitPage() {
  return (
    <LessonFrame
      unit={lessonUnit("long-division-2")}
      restartable
      help={
        <ol>
          <li>商を たてる 位を えらび、わる数を がい数にして 見当を つけよう。</li>
          <li>かけた 数が 大きすぎたら 商を 小さく、あまりが わる数以上なら 商を 大きくしよう。</li>
        </ol>
      }
    >
      <LongDivisionGame level="two-digit" />
      <p className={ui.notes}>
        <Link prefetch={false} href="/learn/long-division" className="underline">
          １けたで わる ひっ算を れんしゅうする
        </Link>
      </p>
    </LessonFrame>
  );
}
