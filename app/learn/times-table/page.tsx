import { pageMetadata } from "@/lib/page-metadata";

import { lessonUnit } from "@/lib/quiz/units";
import { QuizGame } from "@/components/quiz/quiz-game";

export const metadata = pageMetadata("/learn/times-table", {
  title: "九九ドリル | わかる・できる",
  description:
    "小学2〜3年生向けの無料九九ドリル。81マスの九九マップをうめながら、苦手な九九を重点的にれんしゅうできます。",
});

export default function TimesTablePage() {
  return <QuizGame unit={lessonUnit("times-table")} />;
}
