import { pageMetadata } from "@/lib/page-metadata";

import { LessonFrame } from "@/components/learn/lesson-frame";
import { lessonUnit } from "@/lib/quiz/units";
import { ManuscriptEditor } from "@/components/manuscript/manuscript-editor";

export const metadata = pageMetadata("/learn/manuscript", {
  title: "原稿用紙 | わかる・できる",
  description:
    "縦15マス×横20マス（300字づめ）の原稿用紙に、打った文章がそのまま入ります。文字数のカウント、縦書き・横書きの切りかえ、A4での印刷ができます。登録不要・完全無料。",
});

export default function ManuscriptPage() {
  return (
    <LessonFrame
      unit={lessonUnit("manuscript")}
      help={
        <ol>
          <li>
            文章を 入れると、原稿用紙の マスに 文字が 並びます。改行すると 次の行に 移ります。
          </li>
          <li>縦書きと 横書きを 切りかえられます。印刷では １まいに 300字まで 入ります。</li>
          <li>
            下書きは このブラウザに 残ります。共有の端末では、使い終わったら「消す」で
            消しましょう。
          </li>
        </ol>
      }
    >
      <ManuscriptEditor />
    </LessonFrame>
  );
}
