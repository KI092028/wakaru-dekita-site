import { pageMetadata } from "@/lib/page-metadata";
import { Suspense } from "react";

import { subjectOrder } from "@/components/learn/catalog-cards";
import styles from "@/components/learn/catalog.module.css";
import { Catalog, UnitBrowser } from "@/components/learn/unit-browser";
import { availableUnits, gradesInUse, kindsInUse, subjectsInUse } from "@/lib/quiz/units";

export const metadata = pageMetadata("/learn", {
  title: "まなぶ | わかる・できる",
  description: "算数・国語・社会のゲームや練習、道具を、教科や学年、やることでさがせます。",
});

export default function LearnPage() {
  const subjects = subjectsInUse();
  const data = {
    units: availableUnits(),
    subjects: subjectOrder.filter((subject) => subjects.includes(subject)),
    grades: gradesInUse(),
    kinds: kindsInUse(),
  };

  return (
    <main id="main" className={styles.wrap} tabIndex={-1}>
      {/* 静的HTMLにも全教材へのリンクを残し、ブラウザではURLの条件を反映する。 */}
      <Suspense fallback={<Catalog {...data} />}>
        <UnitBrowser {...data} />
      </Suspense>
    </main>
  );
}
