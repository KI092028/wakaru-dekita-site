import { pageMetadata } from "@/lib/page-metadata";

import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { GeoGame } from "@/components/geo/geo-game";

export const metadata = pageMetadata("/learn/capitals", {
  title: "県庁所在地 | わかる・できる",
  description:
    "「盛岡市はどこの県庁所在地？」を白地図の上でさがすゲーム。県名とちがう18県だけを出します。おしいときは方角が返ります。登録不要・完全無料。",
});

export default function CapitalsPage() {
  return (
    <GeoGame unit={lessonUnit("capitals")} mode="capital">
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          都道府県名と県庁所在地の名前が異なる18の道府県を出題します。都道府県の位置を探すゲームとは別に記録します。
        </p>
      </details>
    </GeoGame>
  );
}
