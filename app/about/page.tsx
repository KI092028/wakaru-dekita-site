import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import styles from "@/components/layout/reading.module.css";
import { SUBJECT_LABEL, UNIT_KIND_LABEL, type UnitKind } from "@/lib/quiz/types";
import { kindsInUse, subjectsInUse } from "@/lib/quiz/units";

export const metadata = pageMetadata("/about", {
  title: "このサイトについて | わかる・できる",
  description: "小学生が算数・国語・社会を練習できる「わかる・できる」の教材と使い方をご紹介します。",
});

const examples: Record<UnitKind, string> = {
  game: "かけ算で陣地を取ったり、地図で都道府県を探したりします。",
  drill: "九九や分数、ローマ字を10問ずつ練習します。",
  steps: "ひっ算などを、くり上がりや位取りに気をつけながら進めます。",
  figure: "長方形の辺をなぞったり、分度器を動かしたりして考えます。",
  tool: "原稿用紙に文章を書いて、印刷できます。",
};

export default function AboutPage() {
  const kinds = kindsInUse();
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <h1>このサイトについて</h1>
      <p>
        「わかる・できる」は、小学1〜6年生が学校や家庭で使える無料の学習サイトです。現役の小学校教員が、子どもたちが自分で試して、間違えても考え直せる教材を作っています。登録はいりません。
      </p>
      <section>
        <h2>教科から選ぶ</h2>
        <div className="flex flex-wrap gap-3">
          {subjectsInUse().map((subject) => (
            <Link
              prefetch={false}
              key={subject}
              data-subject={subject}
              className={styles.subject}
              href={`/learn?subject=${subject}`}
            >
              {SUBJECT_LABEL[subject]} →
            </Link>
          ))}
        </div>
      </section>
      <section>
        <h2>{kinds.length}種類の教材</h2>
        <ul className={styles.list}>
          {kinds.map((kind) => (
            <li key={kind}>
              <Link prefetch={false} href={`/learn?kind=${kind}`}>{UNIT_KIND_LABEL[kind]}</Link>
              <span>{examples[kind]}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5">
          <Link prefetch={false} href="/learn" className={styles.primary}>
            教材をぜんぶ見る
          </Link>
        </p>
      </section>
      <section>
        <h2>保護者の方・先生へ</h2>
        <p>
          一部の教材は取り組んだ回数や覚えた内容をお使いのブラウザに保存します。保存されている内容は
          <Link prefetch={false} href="/record">じぶんの記録</Link>から確認できます。
        </p>
        <p>
          <Link prefetch={false} href="/teachers">先生の方へ</Link>には、学級レクや授業での利用方法をまとめています。
        </p>
      </section>
    </main>
  );
}
