"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import { SUBJECT_LABEL, UNIT_KIND_LABEL, type QuizUnit, type Subject, type UnitKind } from "@/lib/quiz/types";
import { coversGrade } from "@/lib/quiz/units";
import { Games, Practice, readings } from "./catalog-cards";
import { catalogHref, useRememberCatalog } from "./catalog-navigation";
import styles from "./catalog.module.css";

type Props = {
  units: QuizUnit[];
  subjects: Subject[];
  grades: number[];
  kinds: UnitKind[];
};

type Filters = { subject?: Subject; grade?: number; kind?: UnitKind };

export function UnitBrowser(props: Props) {
  const params = useSearchParams();
  const filters = {
    subject: props.subjects.find((subject) => subject === params.get("subject")),
    grade: props.grades.find((grade) => String(grade) === params.get("grade")),
    kind: props.kinds.find((kind) => kind === params.get("kind")),
  };
  useRememberCatalog(filterQuery(filters));
  return <Catalog {...props} filters={filters} />;
}

// 一覧の履歴と教材からの戻り先には、選択できる条件だけを同じ順で使う。
function filterQuery({ subject, grade, kind }: Filters) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (grade) params.set("grade", String(grade));
  if (kind) params.set("kind", kind);
  return params.toString();
}

// Next の履歴連携で useSearchParams も更新される。静的配信で追加の取得は不要。
function apply(filters: Filters) {
  const href = catalogHref(filterQuery(filters));
  if (location.pathname + location.search !== href) window.history.pushState(null, "", href);
}

export function Catalog({ units, subjects, grades, kinds, filters = {} }: Props & { filters?: Filters }) {
  const { subject, grade, kind } = filters;
  const filtered = !!(subject || grade || kind);
  const [open, setOpen] = useState(!filtered);
  const shown = units.filter(
    (unit) =>
      (!subject || unit.subject === subject) &&
      (!grade || coversGrade(unit, grade)) &&
      (!kind || unit.kind === kind),
  );
  const summary = [subject && grade && `${grade}年生`, kind && UNIT_KIND_LABEL[kind], `${shown.length}けん`]
    .filter(Boolean)
    .join(" ・ ");

  return (
    <div data-subject={subject}>
      <div className={styles.toolbar}>
        <Link prefetch={false} href="/" className={styles.back}>
          <ArrowLeft aria-hidden size={20} />
          きょうかを えらぶ
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="filters"
        >
          しぼりこみ
          <ChevronDown aria-hidden size={20} />
        </button>
      </div>
      <div id="filters" hidden={!open} className={styles.filters}>
        {open && (
          <>
            <FilterRow
              label="きょうか"
              values={subjects}
              selected={subject}
              title={(value) => SUBJECT_LABEL[value]}
              onSelect={(value) => apply({ ...filters, subject: value })}
            />
            <FilterRow
              label="がくねん"
              values={grades}
              selected={grade}
              title={(value) => `${value}年生`}
              onSelect={(value) => apply({ ...filters, grade: value })}
            />
            <FilterRow
              label="やること"
              values={kinds}
              selected={kind}
              title={(value) => UNIT_KIND_LABEL[value]}
              onSelect={(value) => apply({ ...filters, kind: value })}
            />
          </>
        )}
      </div>

      <div className={styles.subjectHead}>
        <div>
          <h1>
            {subject ? (
              <>
                <small>{readings[subject]}</small>
                {SUBJECT_LABEL[subject]}
              </>
            ) : grade ? (
              `${grade}年生の まなび`
            ) : (
              "すべての 教材"
            )}
          </h1>
          <div className={styles.summary}>
            <span role="status">{summary}</span>
            {filtered && (
              <button type="button" onClick={() => apply({})}>
                しぼりこみを もどす
              </button>
            )}
          </div>
        </div>
        {subject && <span className={styles.art} aria-hidden="true" />}
      </div>

      {shown.length === 0 && (
        <p className={styles.empty}>
          あてはまる 教材が ありません。
          <br />
          「しぼりこみを もどす」で ぜんぶ 見られます。
        </p>
      )}
      <Games games={shown.filter((unit) => unit.kind === "game")} />
      <Practice units={shown.filter((unit) => unit.kind !== "game")} />
    </div>
  );
}

function FilterRow<T extends string | number>({
  label,
  values,
  selected,
  title,
  onSelect,
}: {
  label: string;
  values: T[];
  selected?: T;
  title: (value: T) => string;
  onSelect: (value?: T) => void;
}) {
  return (
    <div className={styles.filterRow} role="group" aria-label={label}>
      <span>{label}</span>
      <div>
        {[undefined, ...values].map((value) => {
          const active = value === selected;
          return (
            <button
              key={value ?? "all"}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(active ? undefined : value)}
            >
              {active && <Check aria-hidden size={17} />}
              {value === undefined ? "ぜんぶ" : title(value)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
