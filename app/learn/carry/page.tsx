import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { SakuraGame } from "@/components/sakura/sakura-game";

export const metadata = pageMetadata("/learn/carry", {
  title: "くり上がり・くり下がり（さくらんぼ計算） | わかる・できる",
  description:
    "8+5 や 13−8 を、10のまとまりを作りながら1手ずつ。さくらんぼの図と10のわくで、どちらの数を分けるのかが見えます。登録不要・完全無料。",
});

export default function CarryPage() {
  return (
    <LessonFrame
      unit={lessonUnit("carry")}
      restartable
      help={
        <ol>
          <li>さくらんぼの えを みて、かずを ２つに わけよう。</li>
          <li>10を つくったり、10から ひいたりして、のこりと あわせよう。</li>
        </ol>
      }
    >
      <SakuraGame />
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          <strong className="font-bold text-foreground">
            算数が苦手になる子の、いちばん下の段がここ
          </strong>
          です。8+5 や 13−8 が出てこないままだと、そのあとのひっ算・かけ算・わり算が
          すべて「1けたの計算で止まる」ことになります。
        </p>
        <p className="mt-3">
          つまずきの本体は答えを覚えていないことではなく、
          10のまとまりを作る手が出てこないことです。そして
          <strong className="font-bold text-foreground">どちらの数を分けるのかで迷う</strong>
          子が多い——たし算では後ろの数を、ひき算では前の数を分けます。
          そこで、分ける数だけを式の中で枠で囲んであります。
        </p>
        <p className="mt-3">
          「あと2で10」は、数だけ言われても1年生には出てきません。 5×2
          のわくに点を置いて、空いている数がそのまま答えになるようにしています。
          教室でブロックを並べてやっていることと同じです。
        </p>
        <p className="mt-3">
          答えを先に聞かず、分ける数を1つずつ埋めてもらいます。 どの段で止まったかが記録に残るので、
          「10の合成が出ない」のか「最後に10をたし忘れる」のかが分かれます。
        </p>
      </details>
    </LessonFrame>
  );
}
