import Link from "next/link";

interface ScreenHeaderProps {
  title: string;
  backHref?: string;
}

export default function ScreenHeader({ title, backHref }: ScreenHeaderProps) {
  return (
    <header className="flex items-center gap-3 animate-fade-in">
      {backHref ? (
        <Link
          href={backHref}
          className="tap-scale grid size-9 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition hover:border-celo hover:text-celo"
        >
          <svg className="size-4 stroke-2" viewBox="0 0 24 24" fill="none">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </Link>
      ) : null}
      <h1 className="text-[22px] font-semibold tracking-tight text-zinc-900">{title}</h1>
    </header>
  );
}
