import { pageMetadata } from "@/lib/page-metadata";

import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { AreaGame } from "@/components/area/area-game";

export const metadata = pageMetadata("/learn/area-perimeter", {
  title: "面積と周りの長さ | わかる・できる",
  description:
    "面積と周りの長さを取りちがえる、を直す単元。まわりの長さは「ふちをなぞる」、面積は「マスを数える」。同じ周りの長さでも面積が変わることを動かして確かめます。登録不要・完全無料。",
});

export default function AreaPerimeterPage() {
  return (
    <AreaGame unit={lessonUnit("area-perimeter")}>
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          周りの長さは辺をなぞって足し、面積は中のマスを数えます。最初の2問は、周りが長い方の面積も大きいか、図を見て比べてください。
        </p>
        <p>
          後半は周りの長さか面積を固定して、長方形の形を変えます。最後の表では、同じ数が並ぶ列と変化する列に注目してみてください。
        </p>
      </details>
    </AreaGame>
  );
}
