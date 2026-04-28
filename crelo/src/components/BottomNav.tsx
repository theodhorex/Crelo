"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const iconClass = "size-[18px] stroke-2";

const navItems = [
  {
    href: "/",
    label: "Home",
    icon: (active: boolean) => (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke={active ? "#00C875" : "#9CA3AF"}>
        <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" />
      </svg>
    ),
  },
  {
    href: "/gigs",
    label: "Gigs",
    icon: (active: boolean) => (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke={active ? "#00C875" : "#9CA3AF"}>
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 22h8M12 18v4" />
      </svg>
    ),
  },
  {
    href: "/profile",
    label: "Profile",
    icon: (active: boolean) => (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke={active ? "#00C875" : "#9CA3AF"}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 z-40 h-[84px] w-full max-w-[390px] -translate-x-1/2 bg-transparent px-3 pb-3">
      <div className="flex h-full items-center rounded-2xl border border-zinc-200/70 bg-white/95 px-1 backdrop-blur-md shadow-[0_12px_28px_rgba(15,23,42,0.12)]">
      {navItems.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`tap-scale relative flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-all ${
              active ? "bg-emerald-50/70" : "hover:bg-zinc-50"
            }`}
          >
            {active ? <span className="absolute -top-0.5 h-0.5 w-8 rounded-full bg-celo animate-fade-in" /> : null}
            {item.icon(active)}
            <span className={`text-[11px] transition-colors ${active ? "font-semibold text-celo" : "text-zinc-400"}`}>{item.label}</span>
          </Link>
        );
      })}
      </div>
    </nav>
  );
}
