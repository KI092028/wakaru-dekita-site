import type { Metadata } from "next";

const siteName = "わかる・できる";

/** 静的出力でも教材・レクごとに同じURLと説明を各共有先に渡す。 */
export function pageMetadata(
  path: string,
  { title, description }: { title: string; description: string }
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName,
      title,
      description,
      url: path,
      images: [{ url: "/ogp.png", width: 1200, height: 630, alt: siteName }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/ogp.png"] },
  };
}
