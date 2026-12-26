"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, CircleHelp, RotateCcw, X } from "lucide-react";

import type { QuizUnit } from "@/lib/quiz/types";
import { SUBJECT_LABEL } from "@/lib/quiz/types";
import { CatalogBackLink, useCatalogHref } from "./catalog-navigation";
import styles from "./lesson-frame.module.css";

type LessonProps = {
  unit: QuizUnit;
  help: ReactNode;
  onRestart?: () => void;
  children: ReactNode;
};

export function LessonFrame({ unit, help, onRestart, children }: LessonProps) {
  const [showHelp, setShowHelp] = useState(false);
  const href = useCatalogHref();
  const origin =
    href === "/learn?subject=" + unit.subject
      ? SUBJECT_LABEL[unit.subject]
      : "いちらん";

  return (
    <main
      id="main"
      tabIndex={-1}
      data-subject={unit.subject}
      className={styles.lesson}
    >
      <div className={styles.toolbar}>
        <CatalogBackLink className={styles.pill}>
          <ChevronLeft aria-hidden="true" strokeWidth={3} />
          <span>
            {origin}
            <span className={styles.long}>にもどる</span>
            <span className={styles.short}>へ</span>
          </span>
          <span className="sr-only">（たんげんいちらんに戻る）</span>
        </CatalogBackLink>
        <h1>{unit.title}</h1>
        <img
          className={styles.cloud}
          src="/catalog/cloud0.svg"
          width="94"
          height="37"
          alt=""
        />
        <button
          type="button"
          className={styles.pill}
          aria-haspopup="dialog"
          onClick={() => setShowHelp(true)}
        >
          <CircleHelp aria-hidden="true" className={styles.helpIcon} />
          あそびかた
        </button>
        {onRestart && (
          <button type="button" className={styles.pill} onClick={onRestart}>
            <RotateCcw aria-hidden="true" strokeWidth={2.6} />
            はじめから
          </button>
        )}
      </div>
      {showHelp && (
        <PlayGuide onClose={() => setShowHelp(false)}>{help}</PlayGuide>
      )}
      {children}
    </main>
  );
}

function PlayGuide({
  children,
  onClose,
}: {
  children: ReactNode;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="play-guide"
      onClose={onClose}
    >
      <div>
        <h2 id="play-guide">あそびかた</h2>
        <button
          type="button"
          className={styles.pill}
          onClick={() => dialog.current?.close()}
        >
          <X aria-hidden="true" /> とじる
        </button>
      </div>
      {children}
    </dialog>
  );
}

/** 横は活動と操作を左右に、縦は状況を先に表示する。教材の進行は呼び出し側で管理。 */
export function LessonStage({
  status,
  activity,
  children,
}: {
  status: ReactNode;
  activity: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.stage}>
      <div className={styles.status}>{status}</div>
      <div className={styles.activity}>{activity}</div>
      <div className={styles.controls}>{children}</div>
    </div>
  );
}
