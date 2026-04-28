interface VideoPreviewProps {
  palette: string;
  className?: string;
}

export default function VideoPreview({ palette, className = "h-48" }: VideoPreviewProps) {
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br ${palette} ${className} animate-fade-in`}>
      <div className="absolute inset-0 bg-black/15 transition" />
      <div className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/20 animate-[shimmer_2.4s_ease-in-out_infinite]" />
      <span className="absolute bottom-2 left-2 rounded-full bg-black/45 px-2 py-1 text-[10px] font-medium text-white">0:28</span>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="animate-float grid size-14 place-items-center rounded-full bg-white/90 shadow-sm">
          <svg className="size-5 fill-celo" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </div>
    </div>
  );
}
