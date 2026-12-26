import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import { MultiplyGame } from "@/components/multiply/multiply-game";

export const metadata = pageMetadata("/learn/column-multiply", {
  title: "かけ算のひっ算 | わかる・できる",
  description:
    "小学3〜4年生向け、かけ算のひっ算を無料でれんしゅうできます。九九・くり上がり・2だんめをひとつ左にずらす、という手順を1手ずつ進められます。",
});

export default function ColumnMultiplyPage() {
  return (
    <LessonFrame
      unit={lessonUnit("column-multiply")}
      restartable
      help={
        <ol>
          <li>かける数の 一の位から はじめよう。</li>
          <li>２だん目は 書きはじめる 位を えらぼう。さいごに たし合わせよう。</li>
        </ol>
      }
    >
      <MultiplyGame />
    </LessonFrame>
  );
}
