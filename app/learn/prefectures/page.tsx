import { pageMetadata } from "@/lib/page-metadata";

import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { GeoGame } from "@/components/geo/geo-game";

export const metadata = pageMetadata("/learn/prefectures", {
  title: "都道府県 | わかる・できる",
  description:
    "47都道府県の位置を地図の上でさがして覚える無料ゲーム。近い県を押したときは「同じ地方だよ」、はなれた県のときは「もっと北のほうだよ」と方角が返ります。地方ごとの練習もできます。",
});

export default function PrefecturesPage() {
  return (
    <GeoGame unit={lessonUnit("prefectures")}>
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          全国または地方を選び、都道府県の場所を探します。別の地方を選んだときは、方角のヒントからもう一度探せます。県庁所在地とは別に記録します。
        </p>
      </details>
    </GeoGame>
  );
}
