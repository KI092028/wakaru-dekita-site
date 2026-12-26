import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import { RateGame } from "@/components/rate/rate-game";

export const metadata = pageMetadata("/learn/per-unit", {
  title: "単位量あたりの大きさ | わかる・できる",
  description:
    "小学5年生向け、単位量あたりの大きさを無料でれんしゅうできます。二重数直線のしるしを動かして「1つ分にそろえる」ことから始め、こみぐあい・こさ・速さをくらべます。差でくらべる考え方から抜け出すための問題を入れています。",
});

export default function PerUnitPage() {
  return (
    <LessonFrame
      unit={lessonUnit("per-unit")}
      restartable
      help={
        <ol>
          <li>何を １に そろえるか 決めよう。</li>
          <li>
            ２つの 数直線で、しるしを それぞれ １に 合わせよう。図を 動かすか、目もりの ボタンを
            使おう。
          </li>
          <li>１あたりの 数を 読んで、どちらか えらぼう。</li>
        </ol>
      }
    >
      <RateGame />
    </LessonFrame>
  );
}
