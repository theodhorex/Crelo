"use client";

import { useMemo, useState } from "react";
import BottomNav from "@/components/BottomNav";
import ScreenHeader from "@/components/ScreenHeader";
import VideoPreview from "@/components/VideoPreview";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { gigById } from "@/data/gigs";

export default function SubmitWorkPage({ params }: { params: { id: string } }) {
  const gig = useMemo(() => gigById[params.id] ?? Object.values(gigById)[0], [params.id]);
  const [uploadType, setUploadType] = useState<"video" | "image" | null>(null);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="screen grid place-items-center text-center">
        <section className="card w-full p-6 animate-fade-in">
          <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-celo/15">
            <svg className="size-7 stroke-celo stroke-[2.5]" viewBox="0 0 24 24" fill="none">
              <path d="m20 6-11 11-5-5" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-zinc-900">Work Submitted</h1>
          <p className="mt-2 text-sm text-zinc-500">Work sent. Creator will review first, then payment is released automatically.</p>
          <PrimaryButton className="mt-5" onClick={() => setSubmitted(false)}>
            Submit More Work
          </PrimaryButton>
        </section>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="mb-4">
        <ScreenHeader title="Upload Work" backHref={`/gigs/${params.id}`} />
      </div>

      <section className="card mb-4 p-4 animate-fade-in">
        <div className={`w-full rounded-2xl border-2 border-dashed p-5 transition ${uploadType ? "border-celo bg-emerald-50" : "border-emerald-200 bg-zinc-50"}`}>
          <h2 className="text-base font-semibold text-zinc-900">Upload Final Work</h2>
          <p className="mt-1 text-xs text-zinc-500">Upload video or image in one tap</p>

          <div className="mt-4 flex items-center justify-center gap-3">
            {(["video", "image"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setUploadType(type)}
                className={`tap-scale rounded-full border px-4 py-2 text-xs font-semibold capitalize transition ${
                  uploadType === type ? "border-celo bg-celo text-white" : "border-zinc-200 bg-white text-zinc-600"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {uploadType ? (
        <section className="card mb-4 p-4 animate-fade-in">
          <p className="mb-2 text-sm font-medium text-zinc-800">Preview</p>
          <VideoPreview palette={gig.palette} className="h-44" />
        </section>
      ) : null}

      <section className="card space-y-3 p-4 animate-fade-in">
        <FormField label="Message to Creator (optional)" hint="You can explain what was done, revisions, or delivery notes.">
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Added subtitle style and color variations as requested."
            rows={3}
            className="pill-input resize-none"
          />
        </FormField>

        <PrimaryButton onClick={() => setSubmitted(true)}>Submit Work</PrimaryButton>
      </section>

      <BottomNav />
    </div>
  );
}
