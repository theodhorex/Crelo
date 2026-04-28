"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BottomNav from "@/components/BottomNav";
import GigCard from "@/components/GigCard";
import ScreenHeader from "@/components/ScreenHeader";
import { creatorGigs, freelancerGigs } from "@/data/gigs";

export default function GigsPage() {
  const [tab, setTab] = useState<"creator" | "freelancer">("creator");

  const gigs = useMemo(() => (tab === "creator" ? creatorGigs : freelancerGigs), [tab]);

  return (
    <div className="screen">
      <div className="mb-4 flex items-center justify-between">
        <ScreenHeader title="My Gigs" />
        <Link href="/gigs/create" className="tap-scale rounded-full bg-celo px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(0,200,117,0.28)] transition hover:brightness-95">
          + New Gig
        </Link>
      </div>

      <div className="mb-4 grid grid-cols-2 rounded-full bg-zinc-100 p-1 animate-fade-in">
        {(["creator", "freelancer"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`tap-scale rounded-full px-3 py-2 text-xs font-medium transition ${
              tab === item ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500"
            }`}
          >
            As {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>

      <section className="animate-fade-in">
        {gigs.map((gig) => (
          <GigCard key={gig.id} gig={gig} variant="vertical" showProgress />
        ))}
      </section>

      <BottomNav />
    </div>
  );
}
