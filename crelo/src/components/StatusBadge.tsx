import { GigStatus } from "@/types/gig";

interface StatusBadgeProps {
  status: GigStatus;
}

const statusStyles: Record<GigStatus, string> = {
  Pending: "border border-zinc-200 bg-zinc-100 text-zinc-600",
  "In Progress": "border border-blue-200 bg-blue-50 text-blue-600",
  Review: "border border-amber-200 bg-amber-50 text-amber-600",
  Completed: "border border-emerald-200 bg-emerald-50 text-emerald-600",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusStyles[status]}`}>
      {status}
    </span>
  );
}
