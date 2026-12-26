import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { MixedGame } from "@/components/mixed/mixed-game";

export const metadata = pageMetadata("/learn/mixed", {
  title: "仮分数・帯分数 | わかる・できる",
  description:
    "7/3 と 2と1/3 が同じ大きさであることを、帯の図で確かめながら変換する練習。どちらの向きも同じ絵で見ます。登録不要・完全無料。",
});

export default function MixedPage() {
  return (
    <LessonFrame
      unit={lessonUnit("mixed")}
      restartable
      help={
        <ol>
          <li>図を 見て、１が いくつ分 できるか 考えよう。</li>
          <li>整数と 分数に 分けたり、同じ 大きさの 分数に まとめたりしよう。</li>
        </ol>
      }
    >
      <MixedGame />
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          手順（分子÷分母、整数×分母＋分子）を覚えること自体は難しくありません。 難しいのは
          <strong className="font-bold text-foreground">
            その手順が何をしているのかが見えないこと
          </strong>
          です。「7÷3 の商が 2」と言われても、なぜ商が整数部分になるのかは分かりません。
        </p>
        <p className="mt-3">
          そこで、1 を分母の数に分けた帯を並べ、分子のぶんだけ色をつけています。
          まるごと塗れた帯の本数がそのまま整数部分、残りが分数部分です。
          <strong className="font-bold text-foreground">
            仮分数→帯分数でも、帯分数→仮分数でも図はまったく同じ
          </strong>
          にしてあります。向きが違うだけで見ているものは1つだ、と分かるようにするためです。
        </p>
        <p className="mt-3">
          出題は両方向を毎回2問ずつ通します。仮分数から帯分数にはできても
          逆はできない、ということが普通に起こるためです。
        </p>
      </details>
    </LessonFrame>
  );
}
