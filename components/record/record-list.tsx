"use client";

import { useCallback, useEffect, useState } from "react";
import styles from "@/components/layout/reading.module.css";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { clearAllStored, clearStored, storedItems, type StoredItem } from "@/lib/storage/keys";
import { summarize, type Summary } from "@/lib/storage/summary";

/**
 * じぶんの記録。
 *
 * ## なぜ1か所にまとめるか
 *
 * 保存方法が異なる教材の記録と下書きを、登録済みのキーごとに表示する。
 *
 * ## 消せるようにしておく
 *
 * 記録はこの端末の中にしかないので、消せるのもこの端末からだけ。
 * ブラウザの設定から消すよう案内するのは、案内として不親切。
 * 単元ごとにも、まとめても消せるようにする。
 *
 * ## 何もしていない単元は出さない
 *
 * 記録のない単元まで並べると、やっていないことの一覧になる。
 * ここは「できたこと」を見る場所なので、触った単元だけを出す。
 */
export function RecordList() {
  // null = まだ読んでいない。静的書き出しなので初回描画では読めない
  const [rows, setRows] = useState<{ item: StoredItem; summary: Summary }[] | null>(null);
  const [confirming, setConfirming] = useState(false);

  const reload = useCallback(() => {
    const next: { item: StoredItem; summary: Summary }[] = [];
    for (const item of storedItems) {
      const summary = summarize(item);
      if (summary) next.push({ item, summary });
    }
    setRows(next);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  if (rows === null) {
    return <div className="h-40 animate-pulse rounded-2xl bg-muted" />;
  }

  if (rows.length === 0) {
    return (
      <div className={styles.box}>
        <p className="mb-4">
          このブラウザには まだ 記録が ありません。
          <br />
          「九九」で れんしゅうすると、覚えた マスの 数が ここで 見られるよ。
        </p>
        <div className="flex flex-wrap gap-3">
          <Link prefetch={false} href="/learn/times-table" className={styles.primary}>
            九九を やってみる
          </Link>
          <Link prefetch={false} href="/learn" className={styles.back}>
            たんげんを えらぶ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className={`${styles.rows} space-y-3`}>
        {rows.map(({ item, summary }) => (
          <Card key={item.key}>
            <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div className="min-w-0 flex-1">
                <Link
                  prefetch={false}
                  href={`/learn/${item.slug}`}
                  className="text-base font-bold underline-offset-4 hover:text-primary hover:underline"
                >
                  {item.label}
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">
                  <SummaryLine summary={summary} />
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      `「${item.label}」の ${item.kind === "draft" ? "下書き" : "記録"}を 消します。もとには もどせません。よろしいですか？`
                    )
                  ) {
                    clearStored(item.key);
                    setConfirming(false);
                    reload();
                  }
                }}
                aria-label={`${item.label}の${item.kind === "draft" ? "下書き" : "記録"}を消す`}
              >
                {item.kind === "draft" ? "下書きを消す" : "この記録を消す"}
              </button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-dashed p-5 text-center">
        {confirming ? (
          <div>
            <p className="mb-4 text-sm font-bold">
              このブラウザに ある 学習の 記録と 原稿用紙の 下書きを ぜんぶ 消します。もとには
              もどせません。
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  clearAllStored();
                  setConfirming(false);
                  reload();
                }}
              >
                ぜんぶ 消す
              </Button>
              <Button onClick={() => setConfirming(false)}>やめる</Button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="text-sm text-muted-foreground underline-offset-4 hover:text-danger hover:underline"
          >
            記録と 下書きを ぜんぶ 消す
          </button>
        )}
      </div>
    </div>
  );
}

function SummaryLine({ summary }: { summary: Summary }) {
  if (summary.kind === "map") {
    return (
      <>
        <span className="font-bold tabular-nums text-foreground">
          {summary.done} / {summary.total}
        </span>
        <span> {summary.unit} おぼえた</span>
      </>
    );
  }

  if (summary.kind === "draft") {
    return (
      <>
        書きかけが あります（
        <span className="font-bold tabular-nums text-foreground">{summary.chars}</span> 字・
        {summary.sheets} まい）
      </>
    );
  }

  return (
    <>
      <span className="font-bold tabular-nums text-foreground">{summary.sets}</span>
      <span> 回 やった</span>
      {summary.showsPerfect && summary.problems > 0 && (
        <span>
          {" "}
          ・1回でできたのは{" "}
          <span className="font-bold tabular-nums text-foreground">
            {summary.perfect} / {summary.problems}
          </span>{" "}
          問
        </span>
      )}
      {summary.weak && <span> ・まよいやすいのは「{summary.weak}」</span>}
    </>
  );
}
