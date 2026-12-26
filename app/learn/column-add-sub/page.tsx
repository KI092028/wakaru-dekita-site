import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import { ColumnGame } from "@/components/column/column-game";

export const metadata = pageMetadata("/learn/column-add-sub", {
  title: "たし算・ひき算のひっ算 | わかる・できる",
  description:
    "小学2〜3年生向け、たし算とひき算のひっ算を無料でれんしゅうできます。くり上がりの1を書く手、となりから借りる手を1手ずつ進めるので、どこでつまずいているかが分かります。",
});

export default function ColumnAddSubPage() {
  return (
    <LessonFrame
      unit={lessonUnit("column-add-sub")}
      restartable
      help={
        <ol>
          <li>一の位から じゅんに 計算しよう。</li>
          <li>くり上がりや、となりから かりた あとの 数も、わくに 入れよう。</li>
        </ol>
      }
    >
      <ColumnGame mode="integer" />
    </LessonFrame>
  );
}
