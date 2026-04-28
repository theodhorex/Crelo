import Link from "next/link";
import { Gig } from "@/types/gig";
import StatusBadge from "./StatusBadge";

interface GigCardProps {
  gig: Gig;
  variant?: "horizontal" | "vertical";
  showProgress?: boolean;
}

const PlayVisual = ({ palette, heightClass }: { palette: string; heightClass: string }) => (
  <div className={`group relative ${heightClass} w-full overflow-hidden rounded-2xl bg-gradient-to-br ${palette}`}>
    <div className="absolute inset-0 bg-black/15 transition duration-300 group-hover:bg-black/10" />
    <div className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/20 opacity-0 transition duration-500 group-hover:left-[120%] group-hover:opacity-100" />
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="animate-pulse-soft grid size-10 place-items-center rounded-full bg-white/90 shadow-sm transition duration-200 group-hover:scale-105">
        <svg className="size-4 fill-celo" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </div>
  </div>
);

const CreatorAvatar = ({ name }: { name: string }) => (
  <span className="grid size-5 place-items-center rounded-full bg-emerald-100 text-[10px] font-semibold text-emerald-700">
    {name.charAt(0)}
  </span>
);

export default function GigCard({ gig, variant = "horizontal", showProgress = false }: GigCardProps) {
  if (variant === "vertical") {
    return (
      <Link href={`/gigs/${gig.id}`} className="card mb-3 block p-3.5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md tap-scale animate-fade-in">
        <PlayVisual palette={gig.palette} heightClass="h-36" />
        <div className="mt-3 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-sm font-semibold tracking-tight text-zinc-900">{gig.title}</h3>
            {gig.status ? <StatusBadge status={gig.status} /> : null}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            <CreatorAvatar name={gig.creator} />
            <span>{gig.creator}</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-2.5 py-2 text-xs">
            <span className="font-semibold text-celo">${gig.budget} USDT</span>
            <span className="text-zinc-600">{gig.deadline}</span>
          </div>

          {showProgress && typeof gig.progress === "number" ? (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
              <div className="h-full rounded-full bg-celo transition-all" style={{ width: `${gig.progress}%` }} />
            </div>
          ) : null}
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/gigs/${gig.id}`} className="card block w-[186px] shrink-0 p-2.5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md tap-scale animate-fade-in">
      <PlayVisual palette={gig.palette} heightClass="h-28" />
      <div className="mt-2.5 space-y-2">
        <h3 className="line-clamp-1 text-sm font-semibold tracking-tight text-zinc-900">{gig.title}</h3>
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span>${gig.budget} USDT</span>
          <span>{gig.deadline}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
            <CreatorAvatar name={gig.creator} />
            <span className="line-clamp-1">{gig.creator}</span>
          </div>
          {gig.status ? <StatusBadge status={gig.status} /> : null}
        </div>
        {showProgress && typeof gig.progress === "number" ? (
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
            <div className="h-full rounded-full bg-celo transition-all" style={{ width: `${gig.progress}%` }} />
          </div>
        ) : null}
      </div>
    </Link>
  );
}
