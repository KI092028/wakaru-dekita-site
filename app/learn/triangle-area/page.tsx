import { pageMetadata } from "@/lib/page-metadata";

import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { TriGame } from "@/components/tri/tri-game";

export const metadata = pageMetadata("/learn/triangle-area", {
  title: "三角形・平行四辺形の面積 | わかる・できる",
  description:
    "なぜ÷2なのか、高さはどこか。図を切ってうつす・回してつける操作から公式を出します。高さが底辺の外に出る三角形も扱います。登録不要・完全無料。",
});

export default function TriangleAreaPage() {
  return (
    <TriGame unit={lessonUnit("triangle-area")}>
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          底辺と高さに注目して、平行四辺形を長方形に変えたり、同じ三角形を2つ合わせたりします。底辺を延長して高さを測る場合も確かめられます。
        </p>
        <p>最後は頂点を動かして、斜めの辺の長さと面積がそれぞれどうなるかを表で比べてください。</p>
      </details>
    </TriGame>
  );
}
