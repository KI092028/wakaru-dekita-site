"use client";

import styles from "./steps.module.css";

/** ドラッグと同じ目盛りを、矢印キーやボタンで1つずつ選べるようにする。 */
export function TickControl({
  label,
  ticks,
  value,
  onChange,
  format,
}: {
  label: string;
  ticks: number[];
  value: number | null;
  onChange: (next: number) => void;
  format: (next: number) => string;
}) {
  const pos = value === null ? -1 : ticks.indexOf(value);
  return (
    <div className={styles.tick} role="group" aria-label={label}>
      <button
        type="button"
        disabled={pos === 0}
        onClick={() => onChange(ticks[Math.max(0, pos - 1)])}
        aria-label="左の目もりへ"
      >
        −
      </button>
      <input
        type="range"
        aria-label={label}
        min={0}
        max={ticks.length - 1}
        step={1}
        value={Math.max(pos, 0)}
        aria-valuetext={pos < 0 ? "まだ選んでいません" : format(ticks[pos])}
        onChange={(e) => onChange(ticks[e.currentTarget.valueAsNumber])}
      />
      <button
        type="button"
        disabled={pos === ticks.length - 1}
        onClick={() => onChange(ticks[pos + 1])}
        aria-label="右の目もりへ"
      >
        ＋
      </button>
      <output>{pos < 0 ? "目もりを えらぼう" : format(ticks[pos])}</output>
    </div>
  );
}
