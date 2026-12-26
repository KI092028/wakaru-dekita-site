import { pageMetadata } from "@/lib/page-metadata";

import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { RomajiGame } from "@/components/romaji/romaji-game";

export const metadata = pageMetadata("/learn/romaji", {
  title: "ローマ字 | わかる・できる",
  description:
    "かなを見てローマ字で打つ練習。訓令式（si）もヘボン式（shi）も正解にして、学校でならうのはどちらかを伝えます。46字の表つき。登録不要・完全無料。",
});

export default function RomajiPage() {
  return (
    <RomajiGame unit={lessonUnit("romaji")}>
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          基本の46字を練習します。「し」は si と shi
          のように、複数の書き方を正解にする文字もあります。2回続けて書けた字を記録します。
        </p>
      </details>
    </RomajiGame>
  );
}
