import { pageMetadata } from "@/lib/page-metadata";

import { lessonUnit } from "@/lib/quiz/units";
import { QuizGame } from "@/components/quiz/quiz-game";

export const metadata = pageMetadata("/learn/add-sub", {
  title: "たし算・ひき算ドリル | わかる・できる",
  description: "小学1〜2年生向け、20までのかずのたし算・ひき算をれんしゅうできる無料ドリルです。",
});

export default function AddSubPage() {
  return <QuizGame unit={lessonUnit("add-sub")} />;
}
