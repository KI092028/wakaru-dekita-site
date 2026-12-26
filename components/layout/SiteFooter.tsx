import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-white print:hidden">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-4 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <Link prefetch={false} href="/about" className="hover:text-foreground transition-colors">
            このサイトについて
          </Link>
          <Link prefetch={false} href="/record" className="hover:text-foreground transition-colors">
            じぶんの記録
          </Link>
          {/* 教員向けエリアへの導線はここだけ。児童が見るヘッダーには出さない */}
          <Link prefetch={false} href="/teachers" className="hover:text-foreground transition-colors">
            先生の方へ
          </Link>
          <Link prefetch={false} href="/terms" className="hover:text-foreground transition-colors">
            利用規約
          </Link>
          <Link prefetch={false} href="/privacy" className="hover:text-foreground transition-colors">
            プライバシーポリシー
          </Link>
          <Link prefetch={false} href="/contact" className="hover:text-foreground transition-colors">
            お問い合わせ
          </Link>
        </div>
        <p className="text-center text-xs text-muted-foreground">© 2026 わかる・できる</p>
      </div>
    </footer>
  );
}
