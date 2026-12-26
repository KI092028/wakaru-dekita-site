import { pageMetadata } from "@/lib/page-metadata";

import { lessonUnit } from "@/lib/quiz/units";
import { QuizGame } from "@/components/quiz/quiz-game";

export const metadata = pageMetadata("/learn/fractions", {
  title: "分数ドリル | わかる・できる",
  description:
    "小学4〜5年生向け、分数のたし算・ひき算をれんしゅうできる無料ドリルです。同分母から、通分・約分が必要な問題まで少しずつ進みます。",
});

export default function FractionsPage() {
  return <QuizGame unit={lessonUnit("fractions")} />;
}
