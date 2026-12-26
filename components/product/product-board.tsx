import { BOARD } from "@/lib/product/board";
import type { GameState, Player } from "@/lib/product/game";
import styles from "./product.module.css";

export const PLAYER_LABEL: Record<Player, string> = {
  1: "ひとり目",
  2: "ふたり目",
};
export const PLAYER_MARK: Record<Player, string> = { 1: "●", 2: "▲" };

type Props = {
  state: GameState;
  pendingProduct: number | null;
};

export function ProductBoard({ state, pendingProduct }: Props) {
  return (
    <div role="table" aria-label="かけ算の ばん" className={styles.board}>
      {BOARD.map((row, r) => (
        <div role="row" key={r}>
          {row.map((value, c) => {
            const owner = state.owner[r][c];
            const pending = pendingProduct === value && owner === null;
            const winning = state.winningLine?.some(
              (cell) => cell.row === r && cell.col === c,
            );
            return (
              <div
                key={value}
                role="cell"
                data-owner={owner}
                data-pending={pending || undefined}
                data-winning={winning || undefined}
              >
                {owner && <span aria-hidden="true" className={styles.piece} />}
                <span className={styles.number}>{value}</span>
                {owner && (
                  <span className="sr-only">
                    {PLAYER_MARK[owner]} {PLAYER_LABEL[owner]}
                    {winning && " 4つならび"}
                  </span>
                )}
                {pending && <span className="sr-only">えらんでいます</span>}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
