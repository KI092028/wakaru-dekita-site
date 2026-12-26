import { EDGES, edgeLength, sizeLabel, type AreaPlan, type Edge } from "@/lib/area/plan";
import { Check } from "lucide-react";
import styles from "./area.module.css";

type Props = {
  plan: AreaPlan;
  rows: number;
  cols: number;
  traced: Edge[];
  onTrace?: (edge: Edge) => void;
  showCells: boolean;
};

const names = { top: "上", right: "右", bottom: "下", left: "左" };

export function GridFigure({ plan, rows, cols, traced, onTrace, showCells }: Props) {
  const counting = plan.kind === "count";
  // 形を動かしても方眼の大きさは固定。読み上げと表示で同じ寸法を伝える。
  const width = counting ? cols : plan.frameCols;
  const height = counting ? rows : plan.frameRows;
  return (
    <div className={counting ? styles.trace : styles.explore}>
      <div
        className={styles.grid}
        style={{
          aspectRatio: `${width} / ${height}`,
          backgroundSize: `${100 / width}% ${100 / height}%`,
        }}
        role="img"
        aria-label={`1マスが1cm四方の方眼。たて${rows}cm、よこ${cols}cmの長方形`}
      >
        <div
          className={styles.fill}
          data-count={showCells || !counting}
          style={{ width: `${(100 * cols) / width}%`, height: `${(100 * rows) / height}%` }}
        />
      </div>
      {counting ? (
        EDGES.map((edge) => {
          const done = traced.includes(edge);
          const value = edgeLength(rows, cols, edge);
          return (
            <button
              key={edge}
              className={styles.edge}
              type="button"
              style={{ gridArea: edge }}
              aria-label={`${names[edge]}の辺 ${value}cm${done ? " なぞった" : ""}`}
              aria-pressed={done}
              aria-disabled={done || !onTrace}
              tabIndex={onTrace ? 0 : -1}
              onClick={() => !done && onTrace?.(edge)}
            >
              {done && <Check size={16} strokeWidth={4} aria-hidden />}
              {value}
            </button>
          );
        })
      ) : (
        <p>{sizeLabel(rows, cols)}</p>
      )}
    </div>
  );
}
