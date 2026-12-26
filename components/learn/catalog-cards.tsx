import Link from "next/link";
import { SUBJECT_LABEL, type QuizUnit, type Subject } from "@/lib/quiz/types";
import styles from "./catalog.module.css";

export const subjectOrder: Subject[] = ["math", "japanese", "social"];
export const readings: Record<Subject, string> = {
  math: "さんすう",
  japanese: "こくご",
  social: "しゃかい",
};

export function SectionTitle({
  icon,
  children,
}: {
  icon: "grade" | "game" | "work";
  children: React.ReactNode;
}) {
  return (
    <h2 className={styles.sectionTitle}>
      <img src={`/catalog/${icon}.svg`} alt="" />
      <span>{children}</span>
    </h2>
  );
}

const gameIcons: Record<string, string> = {
  "product-game": "board",
  prefectures: "map",
  capitals: "city",
};

export function Games({ games, home = false }: { games: QuizUnit[]; home?: boolean }) {
  if (!games.length) return null;
  return (
    <section className={styles.segment}>
      <SectionTitle icon="game">{home ? "すぐに あそべる ゲーム" : "ゲームで あそぶ"}</SectionTitle>
      <div className={home ? styles.quickGames : styles.wideGames}>
        {games.map((unit) => (
          <Link
            href={`/learn/${unit.slug}`}
            id={`game-${unit.slug}`}
            key={unit.slug}
            data-subject={unit.subject}
            className={styles.game}
            prefetch={false}
          >
            <img className={styles.gameArt} src={`/catalog/${gameIcons[unit.slug] ?? "game"}.svg`} alt="" />
            <div className={styles.gameInfo}>
              <div className={styles.meta}>
                <span>{SUBJECT_LABEL[unit.subject]}</span>
                {unit.gradeLabel}
              </div>
              <strong>{unit.title}</strong>
              <span className={styles.mini}>{unit.scale}</span>
              {!home && <span className={styles.detail}>{unit.description}</span>}
            </div>
            {!home && games.length === 1 && <span className={styles.play}>あそぶ</span>}
          </Link>
        ))}
      </div>
    </section>
  );
}

function UnitTitle({ title }: { title: string }) {
  if (title === "原稿用紙")
    return (
      <ruby>
        {title}
        <rt>げんこうようし</rt>
      </ruby>
    );
  if (title === "かけ算の意味")
    return (
      <>
        かけ算の
        <ruby>
          意味<rt>いみ</rt>
        </ruby>
      </>
    );
  return <>{title}</>;
}

export function Practice({ units }: { units: QuizUnit[] }) {
  if (!units.length) return null;
  const hasTool = units.some((unit) => unit.kind === "tool");
  const onlyTools = units.every((unit) => unit.kind === "tool");
  return (
    <section className={styles.segment}>
      <SectionTitle icon="work">
        {onlyTools ? "どうぐ" : hasTool ? "れんしゅうと どうぐ" : "れんしゅうする"}
      </SectionTitle>
      <div className={styles.practice}>
        {units.map((unit) => (
          <Link
            key={unit.slug}
            href={`/learn/${unit.slug}`}
            prefetch={false}
            data-subject={unit.subject}
            className={styles.unit}
          >
            <div className={styles.meta}>
              <span>{SUBJECT_LABEL[unit.subject]}</span>
              {unit.gradeLabel}
              {unit.scale && ` ・ ${unit.scale}`}
            </div>
            <strong>
              <UnitTitle title={unit.title} />
            </strong>
            <span className={styles.detail}>{unit.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
