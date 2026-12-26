import Link from "next/link";

import styles from "@/components/layout/reading.module.css";
export const metadata = {
  title: "ページが見つかりません | わかる・できる",
  robots: { index: false, follow: false },
  openGraph: null,
  twitter: null,
  alternates: { canonical: null },
};

/**
 * 見つからなかったときのページ。
 *
 * GitHub Pages は 404 のときに 404.html を返す。静的書き出しでは
 * このファイルがそこに書き出されるので、**ここを作っておかないと
 * GitHub の素っ気ない英語の 404 が出る。**
 *
 * 行き止まりにしないこと。ここに来た人は単元を探していた可能性が高いので、
 * 一覧への導線をいちばん大きく置く。
 */
export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <section className="text-center">
        <p>404</p>
        <h1>ページが 見つかりません</h1>
        <p>教材の 一覧から、教科や 学年を えらんで さがしてみてね。</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link prefetch={false} className={styles.primary} href="/learn">
            たんげんを えらぶ
          </Link>
          <Link prefetch={false} className={styles.back} href="/">
            ホームへ もどる
          </Link>
        </div>
      </section>
    </main>
  );
}
