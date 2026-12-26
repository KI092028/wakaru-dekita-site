import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import ui from "@/components/learn/practice.module.css";
import { FracDivGame } from "@/components/fracdiv/fracdiv-game";

export const metadata = pageMetadata("/learn/fraction-divide", {
  title: "分数のわり算（なぜひっくり返してかけるのか） | わかる・できる",
  description:
    "÷(4/5) は「4でわって5をかける」。二重数直線の上で2手に分けると、ひっくり返してかける理由がそのまま見えます。登録不要・完全無料。",
});

export default function FractionDividePage() {
  return (
    <LessonFrame
      unit={lessonUnit("fraction-divide")}
      restartable
      help={
        <ol>
          <li>２本の 数直線で、１つ分を 求める 道すじを 考えよう。</li>
          <li>
            等しく 分けてから、いくつ分かを まとめよう。分子、分母の 順に 入れて、逆数との 関係を
            確かめよう。
          </li>
        </ol>
      }
    >
      <FracDivGame />
      <details className={ui.notes}>
        <summary>おうちの方・先生へ</summary>
        <p>
          手順は覚えられます。「わる数の分子と分母を入れかえてかける」。 だから計算はできます。
          <strong className="font-bold text-foreground">
            なぜそうなるのかを聞かれると、誰も答えられません。
          </strong>
        </p>
        <p className="mt-3">
          理由が分からないまま覚えた手順は、かけ算のときにもひっくり返す、
          わられる数のほうをひっくり返す、文章題でわり算だと気づけない、
          という形でこわれます。中学で文字式になると、まとめて分からなくなります。
        </p>
        <p className="mt-3">
          そこで2手に分けます。「4/5mのおもさが6/5kg。1mでは？」なら、
          <strong className="font-bold text-foreground">
            4つに分けて（÷4）、5つ集める（×5）。
          </strong>
          つまり÷(4/5)は「4でわって5をかける」で、1つの式にまとめると×(5/4)です。
          ひっくり返すのは、この2手をまとめた形でしかありません。
        </p>
        <p className="mt-3">
          子どもがやるのは「4等分する」「5つ集める」だけで、 どちらも3年生から知っている操作です。
          <strong className="font-bold text-foreground">新しいことは何もしていません。</strong>
        </p>
        <p className="mt-3">
          3問目は、わる数が1より大きい仮分数です。
          「分数でわると必ず大きくなる」という新しい思い込みを作らないために入れています。
          4問目はわる数の分子が1で、÷(1/3)が×3になる、
          ひっくり返す意味がいちばんはっきり見える形です。
        </p>
        <p className="mt-3">
          二重数直線は、単位量あたりの大きさ（5年）と同じ見た目にそろえてあります。
          数の組は、わられる数の分子がわる数の分子でわり切れるものだけを使っています。
          1手目が「分子をわる」で済み、理由を見せる前に約分の話が割り込まないようにするためです。
        </p>
      </details>
    </LessonFrame>
  );
}
