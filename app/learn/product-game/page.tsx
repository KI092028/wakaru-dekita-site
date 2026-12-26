import { pageMetadata } from "@/lib/page-metadata";

import { availableUnits } from "@/lib/quiz/units";
import { ProductGame } from "@/components/product/product-game";

export const metadata = pageMetadata("/learn/product-game", {
  title: "かけ算じんとり（2人であそぶ） | わかる・できる",
  description:
    "1台を2人で。こまを1つ動かして、2つの数のかけ算の答えのマスを取る。たて・よこ・ななめに4つならべたら勝ち。登録不要・完全無料。",
});

export default function ProductGamePage() {
  const unit = availableUnits().find((entry) => entry.slug === "product-game");
  if (!unit) throw new Error("かけ算じんとりの教材情報がありません");

  return (
    <ProductGame unit={unit}>
      <details>
        <summary>おうちの方・先生へ</summary>
        <p>
          1台の端末を2人で使います。最初の人はこまを2つ置くだけです。
          ここでマスを取れると、先手が有利になりすぎるためです。
        </p>
        <p>
          「その数を残すと、相手は次にどのマスを取れるかな？」と聞いてみてください。
          動かせるこまは1つなので、自分が取ったあと、相手の使える式が決まります。
          九九の答えから、どの数をかけたらよいかを考える練習にもなります。
        </p>
        <p>
          1〜9どうしをかけた答えは、同じ数をまとめるとちょうど36通り。
          6×6の盤にぴったり収まります。対戦の途中経過や勝敗は保存しません。
        </p>
      </details>
    </ProductGame>
  );
}
