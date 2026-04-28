import BottomNav from "@/components/BottomNav";

const stats = [
  { label: "Gigs Done", value: "12" },
  { label: "In Progress", value: "3" },
  { label: "Escrow Released", value: "$890" },
];

const skills = ["Video Editing", "Reels", "Motion Graphics", "Color Grading", "Storytelling"];

export default function ProfilePage() {
  return (
    <div className="screen">
      <section className="card mb-4 p-5 text-center animate-fade-in">
        <div className="mx-auto mb-3 grid size-20 place-items-center rounded-full bg-gradient-to-br from-celo to-emerald-700 text-3xl font-bold text-white">
          R
        </div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900">Raman Namen</h1>
        <p className="text-sm text-zinc-500">@raman.namen · Content Creator</p>
        <div className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-celo">
          <span className="size-2 rounded-full bg-celo" />
          0x3F...d4A2 · $125.00 USDT
        </div>
      </section>

      <section className="mb-4 grid grid-cols-3 gap-2 animate-fade-in">
        {stats.map((item) => (
          <article key={item.label} className="card p-3 text-center">
            <p className="text-lg font-semibold tracking-tight text-zinc-900">{item.value}</p>
            <p className="text-[11px] text-zinc-500">{item.label}</p>
          </article>
        ))}
      </section>

      <section className="card p-4 animate-fade-in">
        <h2 className="mb-2 text-sm font-semibold text-zinc-900">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
