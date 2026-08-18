"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  {
    href: "/staff",
    label: "Jobs",
    match: (p: string) => p === "/staff" || p.startsWith("/staff/jobs"),
    icon: (
      <path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5Z" />
    ),
  },
  {
    href: "/staff/enquiries",
    label: "Enquiries",
    match: (p: string) => p.startsWith("/staff/enquiries"),
    icon: (
      <path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8l-5 4V5a1 1 0 0 1 1-1Z" />
    ),
  },
  {
    href: "/staff/money",
    label: "Money",
    match: (p: string) => p.startsWith("/staff/money"),
    icon: (
      <>
        <rect x="2.5" y="6" width="19" height="12" rx="1.5" />
        <circle cx="12" cy="12" r="2.8" />
      </>
    ),
  },
  {
    href: "/staff/landlords",
    label: "Landlords",
    match: (p: string) => p.startsWith("/staff/landlords"),
    icon: (
      <>
        <path d="M3 21V8l6-4 6 4v13" />
        <path d="M15 10h6v11" />
        <path d="M3 21h18" />
      </>
    ),
  },
] as const;

export default function StaffTabBar() {
  const pathname = usePathname();
  if (pathname === "/staff/login") return null;

  return (
    <nav
      aria-label="Portal"
      className="fixed inset-x-0 bottom-0 z-40 mx-auto grid max-w-2xl grid-cols-4 border-t border-line bg-card pb-[env(safe-area-inset-bottom)]"
    >
      {TABS.map((tab) => {
        const active = tab.match(pathname);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-[62px] flex-col items-center justify-center gap-1 text-[0.7rem] font-semibold ${
              active ? "text-navy-800" : "text-ink-faint"
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {tab.icon}
            </svg>
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
