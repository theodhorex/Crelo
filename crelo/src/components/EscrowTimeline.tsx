const steps = ["Creator posts", "Freelancer accepts", "Work submitted", "Creator approves"];

export default function EscrowTimeline() {
  return (
    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-3">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700">How Crelo works</p>
      <div className="mt-2 flex items-center gap-2 overflow-x-auto pb-1">
        {steps.map((step, index) => (
          <div key={step} className="flex shrink-0 items-center gap-2">
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 shadow-sm">{step}</span>
            {index < steps.length - 1 ? <span className="text-emerald-400">→</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
