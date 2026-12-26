import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { TensGame } from "@/components/tens/tens-game";

export const metadata = pageMetadata("/learn/tens", {
  title: "10のなかま | わかる・できる",
  description:
    "「7といくつで10？」を、10のわくを見ながら速く。9つしかないので全部おぼえきれます。くり上がり・くり下がりの土台。登録不要・完全無料。",
});

export default function TensPage() {
  return (
    <LessonFrame
      unit={lessonUnit("tens")}
      restartable
      help={
        <ol>
          <li>わくの中の まるを かぞえよう。あいている ところは いくつかな。</li>
          <li>あわせて 10に なる かずを いれて「けってい」を おそう。</li>
        </ol>
      }
    >
      <TensGame />
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          さくらんぼ計算でいちばん止まるのが「8はあといくつで10」の手です。 ここが出れば
          くり上がりは通りますし、「10から8をひくと」も同じ知識で解けます。
        </p>
        <p className="mt-3">
          <strong className="font-bold text-foreground">9つしかありません。</strong>
          九九の81マスに対してこれだけなので、
          <strong className="font-bold text-foreground">全部おぼえきれる</strong>
          のが強みです。終わりが見えることは、算数が苦手な子にはそれ自体が大きいので、
          9つのなかまをいつも画面に出しています。
        </p>
        <p className="mt-3">
          「7といくつで10？」（たし算で使う）と「10は7といくつ？」（ひき算で使う）の
          両方を出します。数としては同じですが、出てくる場面がちがうためです。
        </p>
        <p className="mt-3">
          まちがえたときは「10まであと◯たりない」「10を◯こえている」と、
          どちらへ動かせばよいかを返します。
        </p>
      </details>
    </LessonFrame>
  );
}
