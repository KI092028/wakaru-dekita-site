import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { RoundGame } from "@/components/round/round-game";

export const metadata = pageMetadata("/learn/rounding", {
  title: "がい数（四捨五入） | わかる・できる",
  description:
    "「百の位までのがい数」で、どの位を見ればよいかを自分でタップして決める練習。位の名前を数字のすぐ下に置いてあります。登録不要・完全無料。",
});

export default function RoundingPage() {
  return (
    <LessonFrame
      unit={lessonUnit("rounding")}
      restartable
      help={
        <ol>
          <li>何の位まで のこすか 読もう。四捨五入で 見る位を １つ えらぼう。</li>
          <li>切り上げるか 切り捨てるか 決めて、がい数を 入れよう。</li>
        </ol>
      }
    >
      <RoundGame />
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          この単元のつまずきは計算ではなく、
          <strong className="font-bold text-foreground">どの位を見ればよいかが決まらない</strong>
          ことです。「百の位までのがい数に」と言われて百の位を四捨五入してしまう——
          見るのはその1つ下、十の位のほうです。
        </p>
        <p className="mt-3">
          そこで、答えを打つ前に見る位を自分でタップしてもらいます。
          ここを外したまま先へ進むと切り上げ・切り捨ても答えも全部ずれるので、
          この手を独立させると、どこで間違えたのかが分かれます。
        </p>
        <p className="mt-3">
          「上から2けたのがい数」は位の名前が出てこないぶんさらに難しいので、
          後半の2問に置いています。また「5は切り上げ」は数の大小からは出てこない
          約束ごとなので、見る位がちょうど5になる問題を毎回1問入れています。
        </p>
      </details>
    </LessonFrame>
  );
}
