import { pageMetadata } from "@/lib/page-metadata";
import styles from "@/components/layout/reading.module.css";
import { RecordNotice } from "@/components/record/record-notice";
import Link from "next/link";

import { storedItems } from "@/lib/storage/keys";

export const metadata = pageMetadata("/privacy", {
  title: "プライバシーポリシー | わかる・できる",
  description: "学習記録と原稿用紙の下書きが残る場所、対象教材、確認と削除の方法について説明します。",
});

/**
 * 保存しているものの一覧は `lib/storage/keys.ts` から作る。
 * ここに手で書くと、単元を足したときに必ず書き忘れる
 * （実際に一度、原稿用紙の追加で書き足すのを忘れかけている）。
 */
export default function PrivacyPage() {
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <h1 className="mb-8 text-3xl font-bold">プライバシーポリシー</h1>
      <div className="space-y-8 text-muted-foreground">
        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">情報の収集について</h2>
          <p>
            当サイトでは、アカウント登録や個人情報の入力は一切不要です。
            ドリルの解答結果はブラウザ上でのみ処理され、サーバーには送信・保存されません。
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">学習の記録について</h2>
          <p>
            学習の記録は、お使いの端末のブラウザ内（localStorage）にのみ保存します。
            この記録がサーバーや外部に送信されることはありません。
            原稿用紙は下書きの本文と用紙の向きも保存します。氏名や連絡先などの個人情報は書き込まないでください。
          </p>
          <RecordNotice />
          <h3>保存している内容（{storedItems.length}教材）</h3>
          <ul className={styles.list}>
            {storedItems.map((item) => (
              <li key={item.key}>
                <strong>{item.label}</strong>
                <span>{item.what}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            同じ端末で同じブラウザのプロフィールを使う人は、記録や下書きを見ることができます。別の端末には引き継がれません。サイトデータを削除すると、記録と下書きも消えます。
          </p>
          <p>
            <Link prefetch={false} href="/record">
              じぶんの記録
            </Link>
            から、教材ごとに、またはまとめて削除できます。
          </p>
          <h3 className="mt-4">表示と移動のための情報</h3>
          <p>
            文字の大きさはタブごとに一時保存します（sessionStorage）。教材一覧の絞り込み条件は、一覧に戻るためにURLやブラウザの履歴に残ります。学習記録の削除とは別に管理されます。
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">アクセス解析について</h2>
          <p>
            当サイトでは、利用状況の把握のためにアクセス解析ツールを使用する場合があります。
            これらのツールはCookieを使用することがありますが、個人を特定する情報は収集しません。
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">ポリシーの変更</h2>
          <p>本ポリシーは予告なく変更する場合があります。変更後のポリシーはこのページに掲載されます。</p>
        </section>
      </div>
    </main>
  );
}
