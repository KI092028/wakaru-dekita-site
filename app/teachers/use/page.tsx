import { pageMetadata } from "@/lib/page-metadata";
import styles from "@/components/layout/reading.module.css";
import Link from "next/link";

export const metadata = pageMetadata("/teachers/use", {
  title: "授業での利用について | わかる・できる",
  description:
    "「わかる・できる」を学校の授業で使うときの範囲をまとめています。印刷しての配布、電子黒板への投影、学習端末での表示は自由に行っていただけます。",
});

export default function TeachersUsePage() {
  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <Link prefetch={false} href="/teachers" className={styles.back}>
        ← 先生の方へ
      </Link>

      <h1 className="mb-4 text-3xl font-bold">授業での利用について</h1>
      <p className="mb-10 leading-relaxed text-muted-foreground">
        学校で使うときに「これは使っていいのか」で手が止まらないよう、
        できることを先に書いておきます。申請や連絡は不要です。
      </p>

      <div className="space-y-8 text-muted-foreground">
        <section>
          <h2>教材の配り方</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              <Link prefetch={false} href="/learn">教材一覧</Link>で教科や学年を選び、使いたい教材を開きます。
            </li>
            <li>
              開いた教材のURLをコピーし、学校で使っている配信ツールに貼り付けます。複数から選ばせる場合は、絞り込んだ一覧のURLを配ります。
            </li>
            <li>児童用の端末で、配ったURLから教材が開けるか確認します。</li>
          </ol>
          <p className="mt-3">
            <Link prefetch={false} href="/teachers/rec">学級レク</Link>は各ページの「印刷する」から、A4縦で印刷できます。
          </p>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">自由に行っていただけること</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>学級での口頭利用（学級レクをそのまま実施する）</li>
            <li>内容を黒板に板書する</li>
            <li>電子黒板・プロジェクターへの投影</li>
            <li>児童生徒の学習端末での表示</li>
            <li>ページを印刷して配布する</li>
            <li>校内研修の資料に引用する（出典としてサイト名とURLを添えてください）</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">ご遠慮いただきたいこと</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>有償の教材・書籍への転載</li>
            <li>サイトの内容をまとめて複製し、別のサイトとして公開すること</li>
            <li>作成者を偽って配布すること</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">児童のデータについて</h2>
          <p>
            このサイトは<strong className="font-bold text-foreground">アカウント登録を必要とせず</strong>
            、 氏名やメールアドレスなどの個人情報を一切集めていません。
            学習の記録を残す単元がありますが、記録は
            <strong className="font-bold text-foreground">その端末のブラウザの中だけ</strong>
            に保存され、サーバーには送られません。
          </p>
          <p className="mt-3">
            共有端末では、次に使う人も記録や原稿用紙の下書きを見ることができます。原稿用紙には氏名などの個人情報を書かないようお伝えください。詳しくは{" "}
            <Link prefetch={false} href="/privacy" className="font-bold text-primary underline">
              プライバシーポリシー
            </Link>{" "}
            をご覧ください。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">学級レクの内容について</h2>
          <p>
            掲載している遊びは、昔から広く行われているものを、こちらの言葉で書き直したものです。
            進め方や声のかけ方は学級の様子によって変わります。
            そのまま使うより、目の前の子どもに合わせて変えていただくほうがうまくいくと思います。
          </p>
        </section>
      </div>

      <p className="mt-12 text-sm text-muted-foreground">
        ここに書かれていない使い方で迷ったときは、{" "}
        <Link prefetch={false} href="/terms" className="font-bold text-primary underline">
          利用規約
        </Link>{" "}
        もあわせてご確認ください。
      </p>
    </main>
  );
}
