import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { PercentGame } from "@/components/percent/percent-game";

export const metadata = pageMetadata("/learn/percent", {
  title: "割合・百分率 | わかる・できる",
  description:
    "5年生の割合を、式ではなく数直線で。もとにする量を自分で見つけ、その上に100%を置くと割合の目もりが生まれます。「10%増量」が100%より右にあることも目で見えます。登録不要・完全無料。",
});

export default function PercentPage() {
  return (
    <LessonFrame
      unit={lessonUnit("percent")}
      restartable
      help={
        <ol>
          <li>もとにする 量を えらぼう。その量が 100％だよ。</li>
          <li>図を 動かすか、目もりの ボタンで 100％と 比べる 位置を 合わせよう。</li>
          <li>たずねられた 量や 割合を 読み取ろう。</li>
        </ol>
      }
    >
      <PercentGame />
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          この単元では、公式（くらべる量 ÷ もとにする量）を使わせていません。
          つまずきの本体は計算ではなく、
          <strong className="font-bold text-foreground">
            どれが「もとにする量」なのかを文から決められないこと
          </strong>
          だからです。
        </p>
        <p className="mt-3">
          割合の目もりは、100% を置くまで数直線に出てきません。
          割合が「はじめから紙に書いてある目もり」ではなく、
          もとにする量を決めたことで生まれる目もりであることを、操作の順序で見せています。
        </p>
        <p className="mt-3">
          また、線はもとにする量より長くとってあります。 「10%増量」が 100%
          の右にあることを目で確かめられるようにするためです。
          令和7年度の全国学力・学習状況調査では、この「10%増量」の意味を問う設問の正答率が 41.3%
          で、誤答には「0.1倍」「10倍」が並んでいました。
        </p>
      </details>
    </LessonFrame>
  );
}
