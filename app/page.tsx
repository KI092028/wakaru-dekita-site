import Link from "next/link";
import { Games, readings, SectionTitle, subjectOrder } from "@/components/learn/catalog-cards";
import styles from "@/components/learn/catalog.module.css";
import { SUBJECT_LABEL } from "@/lib/quiz/types";
import { availableUnits, gradesInUse, subjectsInUse } from "@/lib/quiz/units";

export default function HomePage() {
  const subjects = subjectsInUse();
  const games = availableUnits().filter((unit) => unit.kind === "game");

  return (
    <main id="main" tabIndex={-1} className={styles.wrap}>
      <div className={styles.welcome}>
        <img src="/catalog/cloud0.svg" alt="" />
        <h1>
          きょうは なにで <span>あそぶ</span>？
        </h1>
        <img src="/catalog/cloud1.svg" alt="" />
      </div>
      <nav className={styles.subjects} aria-label="きょうかを えらぶ">
        {subjectOrder
          .filter((subject) => subjects.includes(subject))
          .map((subject) => (
            <Link
              prefetch={false}
              key={subject}
              href={`/learn?subject=${subject}`}
              id={`subject-${subject}`}
              data-subject={subject}
              className={styles.subject}
            >
              <span aria-hidden="true" className={styles.art} />
              <span className={styles.subjectName}>
                <small>{readings[subject]}</small>
                {SUBJECT_LABEL[subject]}
              </span>
            </Link>
          ))}
      </nav>
      <Games games={games} home />
      <section className={styles.segment}>
        <SectionTitle icon="grade">がくねんから さがす</SectionTitle>
        <div className={styles.grades}>
          {gradesInUse().map((grade) => (
            <Link
              prefetch={false}
              key={grade}
              id={`grade-${grade}`}
              href={`/learn?grade=${grade}`}
              className={styles.grade}
            >
              <span>{grade}</span>年生
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
