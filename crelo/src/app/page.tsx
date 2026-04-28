"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import BottomNav from "@/components/BottomNav";
import EscrowTimeline from "@/components/EscrowTimeline";
import GigCard from "@/components/GigCard";
import { activeGigs, availableGigs } from "@/data/gigs";

export default function HomePage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    return keyword
      ? availableGigs.filter(
          (gig) => gig.title.toLowerCase().includes(keyword) || gig.skills.some((skill) => skill.toLowerCase().includes(keyword)),
        )
      : availableGigs;
  }, [search]);

  useEffect(() => {
    document.title = "Crelo – Discover";
  }, []);

  return (
    <div className="screen">
      <header className="card mb-5 p-4 animate-fade-in">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Image
              src="/crelo-logo.png"
              alt="Crelo Logo"
              width={36}
              height={36}
              className="size-9 rounded-xl object-cover"
              priority
            />
            <div>
              <p className="text-lg font-semibold tracking-tight text-zinc-900">Crelo</p>
              <p className="text-[11px] text-zinc-500">Safe payments for creator gigs</p>
            </div>
          </div>

          <button className="tap-scale rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-right transition hover:border-celo">
            <p className="text-[10px] text-zinc-500">Balance</p>
            <p className="text-sm font-semibold text-zinc-900">$125.00</p>
          </button>
        </div>

        <div className="mb-3 relative">
          <svg className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 stroke-zinc-400 stroke-2" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            className="pill-input pl-9"
            placeholder="Search gigs, skills, creator..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-zinc-50 p-3">
          <p className="text-[11px] uppercase tracking-wide text-zinc-500">Money protected in Crelo</p>
          <div className="mt-1 flex items-end justify-between">
            <p className="text-xl font-semibold tracking-tight text-zinc-900">$1,245.00</p>
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-celo">4 jobs protected</span>
          </div>
        </div>

        <div className="mt-3">
          <EscrowTimeline />
        </div>
      </header>

      <section className="mb-5 animate-fade-in">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="section-title">Available Gigs</h2>
          <Link href="/gigs" className="text-xs font-semibold text-celo">
            See all
          </Link>
        </div>
        <div className="scrollbar-hide -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
          {filtered.map((gig) => (
            <GigCard key={gig.id} gig={gig} />
          ))}
        </div>
      </section>

      <section className="animate-fade-in">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="section-title">My Active Gigs</h2>
          <Link href="/gigs" className="text-xs font-semibold text-celo">
            Manage
          </Link>
        </div>
        <div className="scrollbar-hide -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
          {activeGigs.map((gig) => (
            <GigCard key={gig.id} gig={gig} showProgress />
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
