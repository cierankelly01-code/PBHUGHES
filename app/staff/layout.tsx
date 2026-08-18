import type { Metadata, Viewport } from "next";
import Link from "next/link";
import StaffTabBar from "@/components/staff/StaffTabBar";

export const metadata: Metadata = {
  title: { default: "Office", template: "%s · PB Hughes Office" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0b1f33",
};

/**
 * Staff portal chrome (BUILD_PROMPT.md §9): mobile-first, huge targets,
 * bottom tab bar like an app. Desktop is the afterthought by design.
 */
export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col bg-paper">
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-paper/90 px-5 py-3 backdrop-blur-md [-webkit-backdrop-filter:blur(12px)]">
        <Link href="/staff" className="font-display text-lg font-bold text-navy-900">
          P.&#8202;B.&nbsp;Hughes <span className="font-sans text-sm font-medium text-ink-faint">Office</span>
        </Link>
        <Link
          href="/staff/settings"
          aria-label="Settings"
          className="flex h-11 w-11 items-center justify-center rounded-sm text-ink-faint hover:text-navy-800"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1Z" />
          </svg>
        </Link>
      </header>

      <main className="flex-1 px-4 pt-4 pb-28 sm:px-5">{children}</main>

      <StaffTabBar />
    </div>
  );
}
