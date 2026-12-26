import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import { LongDivisionGame } from "@/components/division/long-division-game";

export const metadata = pageMetadata("/learn/long-division", {
  title: "わり算のひっ算 | わかる・できる",
  description:
    "小学3〜4年生向け、1けたでわるわり算のひっ算を無料でれんしゅうできます。たてる・かける・ひく・おろすを1手ずつ進めながら、どこでつまずいているかが分かります。",
});

export default function LongDivisionPage() {
  return (
    <LessonFrame
      unit={lessonUnit("long-division")}
      restartable
      help={
        <ol>
          <li>商を たてる 位を えらぼう。</li>
          <li>
            たてる、かける、ひく、おろす の じゅんに 進もう。九九は 下の 表で たしかめられるよ。
          </li>
        </ol>
      }
    >
      <LongDivisionGame level="one-digit" />
    </LessonFrame>
  );
}
