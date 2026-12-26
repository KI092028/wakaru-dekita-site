import { pageMetadata } from "@/lib/page-metadata";
import styles from "@/components/layout/reading.module.css";
import Link from "next/link";

import { recActivities } from "@/lib/rec/activities";

export const metadata = pageMetadata("/teachers", {
  title: "先生の方へ | わかる・できる",
  description:
    "現役の小学校教員が作っている「わかる・できる」の、先生向けのページです。すきま時間にそのまま使える学級レクと、授業での利用についてまとめています。",
});

export default function TeachersPage() {
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <h1>先生の方へ</h1>
      <p>授業の残り時間にできる遊びや、学習端末で教材を使う方法をまとめました。</p>
      <div className={styles.info}>
        <strong>今日の準備物を確認</strong>
        「かぶらせない」には一人ずつ紙とえんぴつが必要です。「数当て」は黒板があると便利です。手ぶらで始めたいときは、一覧で「準備なしだけ」を選んでください。
      </div>
      <div className={styles.cards}>
        <Link prefetch={false} href="/teachers/rec">
          <h2>すきま時間の学級レク</h2>
          <p>教室でできる{recActivities.length}件。時間、声の大きさ、隊形、準備物で選べます。</p>
          レクを探す
        </Link>
        <Link prefetch={false} href="/teachers/use">
          <h2>授業での利用について</h2>
          <p>教材の配り方や、印刷・投影・学習端末での利用範囲を確認できます。</p>
          使い方を見る
        </Link>
      </div>
      <section>
        <h2>児童用の教材</h2>
        <p>算数・国語・社会の教材は、学年や形式でも絞り込めます。</p>
        <p>
          <Link prefetch={false} href="/learn" className={styles.primary}>
            教材一覧を開く
          </Link>
        </p>
      </section>
    </main>
  );
}
