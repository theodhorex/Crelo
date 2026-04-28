import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import ScreenHeader from "@/components/ScreenHeader";
import StatusBadge from "@/components/StatusBadge";
import VideoPreview from "@/components/VideoPreview";
import { gigById, gigs } from "@/data/gigs";

export function generateStaticParams() {
  return gigs.map((gig) => ({ id: gig.id }));
}

export default function GigDetailPage({ params }: { params: { id: string } }) {
  const gig = gigById[params.id] ?? gigs[0];
  const ctaLabel = gig.role === "freelancer" ? "Accept Gig" : "Submit Work";

  return (
    <div className="screen">
      <div className="mb-4">
        <ScreenHeader title="Gig Detail" backHref="/gigs" />
      </div>

      <section className="card mb-4 p-3 animate-fade-in">
        <VideoPreview palette={gig.palette} className="h-56" />
      </section>

      <section className="card space-y-4 p-4 animate-fade-in">
        <div className="flex items-center justify-between">
          <p className="text-[11px] uppercase tracking-wide text-zinc-500">Job info</p>
          {gig.status ? <StatusBadge status={gig.status} /> : null}
        </div>

        <div>
          <h1 className="text-2xl font-semibold leading-tight tracking-tight text-zinc-900">{gig.title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">{gig.summary}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Budget</p>
            <p className="text-lg font-semibold tracking-tight text-zinc-900">${gig.budget} USDT</p>
          </div>
          <div className="rounded-2xl bg-zinc-50 p-3">
            <p className="text-xs text-zinc-500">Deadline</p>
            <p className="text-lg font-semibold tracking-tight text-zinc-900">{gig.deadline}</p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-zinc-800">Required Skills</p>
          <div className="flex flex-wrap gap-2">
            {gig.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-600">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <Link
          href={`/gigs/${gig.id}/submit`}
          className="tap-scale block w-full rounded-full bg-celo px-5 py-3 text-center text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,200,117,0.28)] transition hover:brightness-95"
        >
          {ctaLabel}
        </Link>
      </section>

      <BottomNav />
    </div>
  );
}
