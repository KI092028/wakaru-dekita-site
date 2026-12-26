"use client";

import { useEffect, useRef } from "react";

/** 問いが変わり、押したボタンが消えても次の操作から Tab で進めるようにする。 */
export function useStepFocus(step: string) {
  const target = useRef<HTMLDivElement>(null);
  const previous = useRef(step);
  useEffect(() => {
    if (previous.current === step) return;
    previous.current = step;
    const node = target.current;
    if (!node) return;
    node.focus({ preventScroll: true });
    node.scrollIntoView({ block: "nearest" });
  }, [step]);
  return target;
}

/** 画面キーと物理キーで同じ処理を使う。リンクやボタンの標準操作を優先する。 */
export function useLessonKeys(onKey: (key: string) => boolean) {
  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        document.querySelector("dialog[open]")
      )
        return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("input,select,textarea,[contenteditable=true],summary")
      )
        return;
      if (
        event.key === "Enter" &&
        (event.repeat || (target instanceof Element && target.closest("a,button")))
      )
        return;
      if (onKey(event.key)) event.preventDefault();
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [onKey]);
}
