import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import { AngleGame } from "@/components/protractor/angle-game";

export const metadata = pageMetadata("/learn/angle", {
  title: "角の大きさ（分度器） | わかる・できる",
  description:
    "小学4年生向け、分度器の使い方を無料でれんしゅうできます。中心を頂点に合わせる、0を辺に合わせる、目もりを読む、の3つを1手ずつ。内側と外側の目もりの読み違いをその場で指摘します。",
});

export default function AnglePage() {
  return (
    <LessonFrame
      unit={lessonUnit("angle")}
      restartable
      help={
        <ol>
          <li>まず 大きさを 予想しよう。分度器を 動かして、中心を 角の 頂点に 合わせよう。</li>
          <li>
            分度器を 回して ０°の線を 辺に 合わせよう。図を ドラッグしても ボタンで 動かしても
            いいよ。
          </li>
          <li>０°から もう一つの 辺まで 目もりを 読もう。</li>
        </ol>
      }
    >
      <AngleGame />
    </LessonFrame>
  );
}
