import { pageMetadata } from "@/lib/page-metadata";
import styles from "@/components/layout/reading.module.css";
import Link from "next/link";

import { RecBrowser } from "@/components/teachers/rec-browser";
import { recActivities } from "@/lib/rec/activities";

export const metadata = pageMetadata("/teachers/rec", {
  title: "すきま時間の学級レク | わかる・できる",
  description:
    "授業の残り5分、給食の待ち時間にそのまま使える学級レクだけを集めました。時間、声の大きさ、隊形、準備物で絞り込めます。",
});

export default function RecListPage() {
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <Link prefetch={false} className={styles.back} href="/teachers">
        ← 先生の方へ
      </Link>
      <h1>すきま時間の学級レク</h1>
      <p className="mb-5">
        教室で5分以内にできる遊びです。「かぶらせない」には紙とえんぴつが必要です。「数当て」の黒板は任意です。
      </p>
      <RecBrowser activities={recActivities} />
    </main>
  );
}
