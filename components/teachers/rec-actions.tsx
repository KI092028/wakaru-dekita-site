"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "@/components/layout/reading.module.css";

export function RecActions() {
  const [query, setQuery] = useState("");
  useEffect(() => {
    const search = new URLSearchParams(location.search);
    const filters = new URLSearchParams();
    for (const name of ["time", "volume", "formation", "materials"]) {
      const value = search.get(name);
      if (value) filters.set(name, value);
    }
    if (filters.toString()) setQuery(`?${filters}`);
  }, []);
  return (
    <div className={styles.actions}>
      <Link prefetch={false} href={`/teachers/rec${query}`} className={styles.back}>
        ← 学級レク一覧に戻る
      </Link>
      <button type="button" onClick={() => window.print()}>
        印刷する
      </button>
    </div>
  );
}
