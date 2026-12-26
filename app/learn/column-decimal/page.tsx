import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import { ColumnGame } from "@/components/column/column-game";

export const metadata = pageMetadata("/learn/column-decimal", {
  title: "小数のたし算・ひき算のひっ算 | わかる・できる",
  description:
    "小学4年生向け、小数のたし算・ひき算のひっ算を無料でれんしゅうできます。けたをそろえて0を書き足す、答えの小数点を打つ、という手順を1手ずつ進められます。",
});

export default function ColumnDecimalPage() {
  return (
    <LessonFrame
      unit={lessonUnit("column-decimal")}
      restartable
      help={
        <ol>
          <li>小数点を そろえ、足りない 位に ０を 書こう。</li>
          <li>位ごとに 計算して、答えの 小数点を 打つ 場所を えらぼう。</li>
        </ol>
      }
    >
      <ColumnGame mode="decimal" />
    </LessonFrame>
  );
}
