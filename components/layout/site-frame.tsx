"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import styles from "@/components/learn/catalog.module.css";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const lessonPaths = new Set([
  "/learn/product-game",
  "/learn/romaji",
  "/learn/fractions",
  "/learn/add-sub",
  "/learn/times-table",
  "/learn/capitals",
  "/learn/prefectures",
  "/learn/triangle-area",
  "/learn/area-perimeter",
]);

const footLinks = [
  ["/learn", "教材を ぜんぶ見る"],
  ["/teachers", "先生の方へ"],
  ["/about", "このサイトについて"],
  ["/record", "じぶんのきろく"],
  ["/terms", "利用規約"],
  ["/privacy", "プライバシーポリシー"],
  ["/contact", "お問い合わせ"],
];

export function SiteFrame({ children, lessonRoutes }: { children: ReactNode; lessonRoutes: string[] }) {
  const path = usePathname();
  const home = path === "/" || path === "/index.html";
  const route = path.replace(/\.html$/, "");
  const lesson = lessonPaths.has(route);
  // 従来表示を残すのは未移行の教材だけ。見つからないURLにも共通の案内を出す。
  const themed = lesson || !lessonRoutes.includes(route);
  const lastCard = useRef("");
  const [large, setLarge] = useState(false);

  useEffect(() => {
    if (!themed) return;
    try {
      setLarge(sessionStorage.getItem("catalog-large-text") === "yes");
    } catch {
      // 保存を制限した端末でも、この画面では切り替えられる。
    }
  }, [themed]);

  function toggleSize() {
    setLarge(!large);
    try {
      sessionStorage.setItem("catalog-large-text", large ? "no" : "yes");
    } catch {
      // タブ内での設定の引き継ぎだけを省略する。
    }
  }

  useEffect(() => {
    if (!home || !lastCard.current) return;
    const card = document.getElementById(lastCard.current);
    lastCard.current = "";
    if (card) {
      card.focus({ preventScroll: true });
      card.scrollIntoView({ block: "nearest" });
    }
  }, [home]);

  if (!themed) {
    return (
      <>
        <SiteHeader />
        {children}
        <SiteFooter />
      </>
    );
  }

  return (
    <div
      className={styles.sheet}
      data-large={large}
      onClickCapture={(event) => {
        if (!home || event.metaKey || event.ctrlKey || event.shiftKey) return;
        const card = (event.target as Element).closest("main a[id]");
        if (card) lastCard.current = card.id;
      }}
    >
      <header className={styles.header} data-lesson={lesson || undefined}>
        <a className={styles.skip} href="#main">
          本文へ
        </a>
        <div className={`${styles.wrap} ${styles.bar}`}>
          <Link prefetch={false} href="/" className={styles.brand}>
            <img src="/catalog/logo.svg" alt="" width="56" height="48" />
            <span>
              わかる<b>・</b>できる
            </span>
          </Link>
          <nav aria-label="メインメニュー" className={styles.nav}>
            <Link prefetch={false} href="/" aria-current={home ? "page" : undefined}>
              <img src="/catalog/home.svg" alt="" />
              ホーム
            </Link>
            <Link
              prefetch={false}
              href="/record"
              aria-current={route === "/record" ? "page" : undefined}
            >
              <img src="/catalog/record.svg" alt="" />
              きろく
            </Link>
            <button type="button" className={styles.size} onClick={toggleSize} aria-pressed={large}>
              <span aria-hidden="true">
                <small>あ</small>あ
              </span>
              {large ? "もじをもどす" : "もじを大きく"}
            </button>
            <Link
              prefetch={false}
              href="/teachers"
              aria-current={route === "/teachers" ? "page" : undefined}
              className={styles.teacher}
            >
              <img src="/catalog/teacher.svg" alt="" />
              先生の方へ
            </Link>
          </nav>
        </div>
      </header>
      {children}
      <footer className={styles.footer} data-lesson={lesson || undefined}>
        <nav aria-label="サイト案内" className={styles.wrap}>
          {footLinks.map(([href, label]) => (
            <Link prefetch={false} href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <small>© 2026 わかる・できる</small>
      </footer>
    </div>
  );
}
