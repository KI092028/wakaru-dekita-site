import { availableUnits } from "@/lib/quiz/units";
import { storedItems } from "@/lib/storage/keys";
import styles from "@/components/layout/reading.module.css";

export function RecordNotice() {
  const excluded = availableUnits().filter(
    (unit) => !storedItems.some((item) => item.slug === unit.slug)
  );
  return (
    <div className={styles.info}>
      <strong>記録が のこらない 教材</strong>
      {excluded
        .map((unit) => (unit.slug === "fractions" ? "「分数」（ドリル）" : `「${unit.title}」`))
        .join("、")}
      の 結果は、ここには のこりません。
    </div>
  );
}
