import type { Metadata } from "next";
import "./globals.css";
import { SiteFrame } from "@/components/layout/site-frame";
import { CatalogNavigation } from "@/components/learn/catalog-navigation";

import { pageMetadata } from "@/lib/page-metadata";
import { availableUnits } from "@/lib/quiz/units";
const title = "わかる・できる | 小学生向け 算数・社会・国語の練習サイト";
const description =
  "小学校の算数・社会・国語を学年・単元ごとに練習できる無料サイト。ひっ算や分度器は1手ずつ進め、都道府県は地図の上でさがします。原稿用紙などの道具も。登録不要・完全無料。";

export const metadata: Metadata = {
  metadataBase: new URL("https://wakaru-dekita-site.com"),
  ...pageMetadata("/", { title, description }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="flex min-h-screen flex-col">
        <CatalogNavigation>
          <SiteFrame lessonRoutes={availableUnits().map((unit) => `/learn/${unit.slug}`)}>
            {children}
          </SiteFrame>
        </CatalogNavigation>
      </body>
    </html>
  );
}
