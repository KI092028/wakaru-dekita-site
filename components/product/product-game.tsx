"use client";

import { useRef, useState, type ReactNode } from "react";

import { FinishActions } from "@/components/learn/finish-actions";
import { LessonFrame, LessonStage } from "@/components/learn/lesson-frame";
import catalog from "@/components/learn/catalog.module.css";
import { PLAYER_LABEL, PLAYER_MARK, ProductBoard } from "./product-board";
import styles from "./product.module.css";
import type { QuizUnit } from "@/lib/quiz/types";
import { FACTORS } from "@/lib/product/board";
import {
  canMove,
  countOwned,
  move,
  newGame,
  previewOf,
  productOf,
  type GameState,
  type Player,
} from "@/lib/product/game";

function Guide() {
  return (
    <>
      <p>1台を 2人で つかいます。ひとり目は ●、ふたり目は ▲ です。</p>
      <ol>
        <li>
          ひとり目は、こま①と こま②の 数を えらびます。まだ マスは とれません。
        </li>
        <li>
          つぎの人からは、こまを 1つだけ うごかします。下に 小さく
          出るのが、とれる マスの ばんごうです。
        </li>
        <li>
          2つの 数を かけて、答えの マスを「とる」で もらいます。もう だれかが
          とった マスは えらべません。
        </li>
        <li>たて・よこ・ななめに 4つ ならべたら 勝ち！</li>
      </ol>
      <p>
        とれる マスが なくなったら、マスの 多い人の 勝ち。同じ 数なら
        引き分けです。
      </p>
      <p>じぶんが とった あと、あいては どこを とれるかな？</p>
    </>
  );
}

type Pending = { which: 0 | 1; value: number } | null;

export function ProductGame({
  unit,
  children,
}: {
  unit: QuizUnit;
  children: ReactNode;
}) {
  const [state, setState] = useState<GameState>(newGame);
  const [pending, setPending] = useState<Pending>(null);

  const controls = useRef<HTMLDivElement>(null);
  const finished = state.winner !== null || state.draw;
  const counts = countOwned(state);

  // 動かしたあとのこま。まだ決めていなければ、いまのまま
  const shownMarkers: GameState["markers"] = [...state.markers];
  if (pending) shownMarkers[pending.which] = pending.value;
  const pendingProduct = pending ? productOf(shownMarkers) : null;

  function tap(which: 0 | 1, value: number) {
    if (finished) return;
    // はじめの手は「置くだけ」なので、押した時点で決まる
    if (!state.opened) {
      setState(move(state, which, value));
      return;
    }
    if (!canMove(state, which, value)) return;
    setPending({ which, value });
  }

  function commit() {
    if (pending === null) return;
    setState(move(state, pending.which, pending.value));
    setPending(null);
    focusNext();
  }

  function focusNext() {
    // 確定ボタンが消えても、次の操作や結果へキーボードで進めるようにする。
    requestAnimationFrame(() => {
      controls.current
        ?.querySelector<HTMLElement>("[data-result], button:enabled")
        ?.focus({ preventScroll: true });
    });
  }

  function restart() {
    setState(newGame());
    setPending(null);
    focusNext();
  }

  // 最初に2こまを置いた時点では、まだだれもマスを取っていない。
  const previous = counts[1] + counts[2] > 0 ? productOf(state.markers) : null;
  const lastPlayer = state.turn === 1 ? 2 : 1;
  const active = finished ? state.winner : state.turn;
  const title = finished
    ? state.winner
      ? PLAYER_LABEL[state.winner] + "の 勝ち！"
      : "引き分け！"
    : PLAYER_LABEL[state.turn] + "の ばん";
  const message = finished
    ? state.winningLine
      ? "4つ ならんだよ！"
      : "とれる マスが なくなったよ"
    : !state.opened
      ? state.markers[0] !== null
        ? "こま②を おこう"
        : state.markers[1] !== null
          ? "こま①を おこう"
          : "こまを 2つ おこう"
      : pending
        ? "この マスを とる？"
        : "こまを 1つ うごかそう";

  return (
    <LessonFrame unit={unit} help={<Guide />} onRestart={restart}>
      <div className={styles.match}>
        <LessonStage
          status={
            <div
              className={styles.scores}
              aria-label="とった マス"
              role="group"
            >
              {([1, 2] as const).map((player) => (
                <div
                  key={player}
                  data-player={player}
                  data-active={active === player || undefined}
                >
                  <span>
                    <Mark player={player} />
                    {PLAYER_LABEL[player]}
                  </span>
                  <span>
                    <b>{counts[player]}</b> マス
                  </span>
                </div>
              ))}
            </div>
          }
          activity={
            <ProductBoard state={state} pendingProduct={pendingProduct} />
          }
        >
          <div role="status" aria-atomic="true">
            <div className={styles.turn} data-player={active}>
              <span className={styles.avatar} aria-hidden="true">
                <span className={catalog.art} />
              </span>
              <div>
                <strong>
                  {active && <Mark player={active} />}
                  {title}
                </strong>
                <p>{message}</p>
              </div>
              <img src="/catalog/cloud1.svg" alt="" width="74" height="29" />
            </div>
            <div className={styles.equation}>
              {previous === null ? (
                <span>
                  {state.opened
                    ? "2つの 数を かけて マスを とろう"
                    : "はじめは おくだけ。まだ とれないよ"}
                </span>
              ) : (
                <>
                  <span>まえの 式</span>
                  <b>
                    {state.markers[0]} × {state.markers[1]} ＝ {previous}
                  </b>
                  <span data-player={lastPlayer}>
                    <Mark player={lastPlayer} />
                    ＋1
                    <span className="sr-only">
                      {PLAYER_LABEL[lastPlayer]}、あわせて {counts[lastPlayer]}{" "}
                      マス
                    </span>
                  </span>
                </>
              )}
            </div>
          </div>
          <div className={styles.actions} ref={controls}>
            {finished ? (
              <div className={styles.result} tabIndex={-1} data-result="">
                <p>
                  {state.winningLine
                    ? "どの 手で 4つ ならんだかな？"
                    : "とった マスを くらべてみよう"}
                </p>
                <FinishActions onRestart={restart} restartLabel="もういちど" />
              </div>
            ) : (
              <>
                <div className={styles.factors}>
                  {([0, 1] as const).map((which) => (
                    <FactorRow
                      key={which}
                      which={which}
                      state={state}
                      pending={pending}
                      onTap={tap}
                    />
                  ))}
                </div>
                {pending ? (
                  <div className={styles.confirm}>
                    <button
                      type="button"
                      onClick={() => {
                        setPending(null);
                        focusNext();
                      }}
                    >
                      えらびなおす
                    </button>
                    <button type="button" onClick={commit}>
                      {shownMarkers[0]} × {shownMarkers[1]} ＝ {pendingProduct}{" "}
                      を とる
                    </button>
                  </div>
                ) : (
                  <div className={styles.hint}>
                    <span aria-hidden="true">●●●●</span> たて・よこ・ななめに
                    4つ ならべたら 勝ち！
                  </div>
                )}
              </>
            )}
          </div>
        </LessonStage>
      </div>
      <div className={styles.notes}>{children}</div>
    </LessonFrame>
  );
}

function Mark({ player }: { player: Player }) {
  return <span className={styles.mark}>{PLAYER_MARK[player]}</span>;
}

function FactorRow({
  which,
  state,
  pending,
  onTap,
}: {
  which: 0 | 1;
  state: GameState;
  pending: Pending;
  onTap: (which: 0 | 1, value: number) => void;
}) {
  const here = pending?.which === which ? pending.value : state.markers[which];
  const locked = pending !== null && pending.which !== which;
  const label = which === 0 ? "こま①" : "こま②";

  return (
    <div className={styles.row} role="group" aria-label={label}>
      <span aria-hidden="true">{label}</span>
      <div>
        {FACTORS.map((value) => {
          const preview = state.opened ? previewOf(state, which, value) : null;
          const disabled = locked || !canMove(state, which, value);
          return (
            <button
              key={value}
              type="button"
              aria-pressed={here === value}
              aria-label={
                label +
                "、" +
                value +
                (preview && !disabled
                  ? "、" + preview.product + " を とれる"
                  : "")
              }
              disabled={disabled}
              onClick={() => onTap(which, value)}
            >
              {value}
              {preview && !disabled && <small>{preview.product}</small>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
