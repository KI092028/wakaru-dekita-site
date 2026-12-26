import { pageMetadata } from "@/lib/page-metadata";
import styles from "@/components/layout/reading.module.css";
import { RecordNotice } from "@/components/record/record-notice";
import Link from "next/link";

import { RecordList } from "@/components/record/record-list";

export const metadata = pageMetadata("/record", {
  title: "じぶんの記録 | わかる・できる",
  description:
    "この端末に残っている学習の記録をまとめて見られます。記録はブラウザの中だけに保存され、サーバーには送られません。単元ごとにも、まとめても消せます。",
});

export default function RecordPage() {
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <h1>じぶんの記録</h1>
      <p>このブラウザに のこっている 学習の 記録と、原稿用紙の 下書きが 見られます。</p>
      <RecordNotice />
      <RecordList />
      <section>
        <h2>記録の しくみ</h2>
        <p>
          覚えた 数や れんしゅうした 回数など、のこる 記録は 教材ごとに ちがいます。ほかの 端末や
          ブラウザには うつりません。
        </p>
        <p>同じ ブラウザを 使う 人も 見られます。サイトの データを 消すと、記録も 下書きも 消えます。</p>
        <p>
          <Link prefetch={false} href="/privacy">
            教材ごとに のこる 内容を見る（プライバシーポリシー）
          </Link>
        </p>
      </section>
    </main>
  );
}
