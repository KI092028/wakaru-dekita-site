"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type CatalogOrigin = {
  query: string;
  remember: (query: string) => void;
};

const CatalogContext = createContext<CatalogOrigin>({ query: "", remember: () => {} });

/** 一覧と教材で SiteFrame の構造が変わるため、その外側で戻り先を引き継ぐ。 */
export function CatalogNavigation({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [query, remember] = useState("");

  useEffect(() => {
    if (path === "/learn" || path === "/learn.html") return;
    if (!path.startsWith("/learn/")) {
      // ホームのゲームや記録から開くとき、以前の一覧の条件を使わない。
      remember("");
      return;
    }

    // 教材URLは変えず、再読込や「戻る・進む」に備えて履歴の各項目に条件を持たせる。
    // 条件なしも空文字で保存し、同じ教材を別の一覧から開いた場合と区別する。
    const saved = window.history.state?.catalogQuery;
    if (typeof saved === "string") {
      remember(saved);
    } else {
      window.history.replaceState({ ...window.history.state, catalogQuery: query }, "");
    }
  }, [path, query]);

  return <CatalogContext.Provider value={{ query, remember }}>{children}</CatalogContext.Provider>;
}

export function useRememberCatalog(query: string) {
  const { remember } = useContext(CatalogContext);
  useEffect(() => {
    remember(query);
  }, [query, remember]);
}

export function catalogHref(query: string) {
  return query ? `/learn?${query}` : "/learn";
}

export function useCatalogHref() {
  return catalogHref(useContext(CatalogContext).query);
}

export function CatalogBackLink({ className, children }: { className?: string; children?: ReactNode }) {
  const href = useCatalogHref();
  return (
    <Link
      href={href}
      prefetch={false}
      className={className ?? "mb-6 -mx-1 inline-block px-1 py-3 text-sm text-muted-foreground hover:text-foreground"}
    >
      {children ?? "← たんげんいちらんに戻る"}
    </Link>
  );
}
