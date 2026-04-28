"use client";

import { useState } from "react";
import BottomNav from "@/components/BottomNav";
import ScreenHeader from "@/components/ScreenHeader";
import VideoPreview from "@/components/VideoPreview";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";

export default function CreateGigPage() {
  const [title, setTitle] = useState("Urban Adventure Reels");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("120");
  const [deadline, setDeadline] = useState("7 days");
  const [referenceAttached, setReferenceAttached] = useState(false);
  const [posted, setPosted] = useState(false);

  if (posted) {
    return (
      <div className="screen grid place-items-center text-center">
        <section className="card w-full p-6 animate-fade-in">
          <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-celo/15">
            <svg className="size-7 stroke-celo stroke-[2.5]" viewBox="0 0 24 24" fill="none">
              <path d="m20 6-11 11-5-5" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold text-zinc-900">Gig Posted</h1>
          <p className="mt-2 text-sm text-zinc-500">Escrow request is live. Freelancers can now accept this gig.</p>
          <PrimaryButton className="mt-5" onClick={() => setPosted(false)}>
            Create Another Gig
          </PrimaryButton>
        </section>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="mb-4">
        <ScreenHeader title="Create New Gig" backHref="/gigs" />
      </div>

      <section className="card space-y-4 p-4 animate-fade-in">
        <FormField label="Job Title">
          <input value={title} onChange={(event) => setTitle(event.target.value)} className="pill-input" />
        </FormField>

        <FormField label="Description">
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Explain what you need in simple words (style, platform, and final result)."
            rows={4}
            className="pill-input resize-none"
          />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Budget (USDT)">
            <input value={budget} onChange={(event) => setBudget(event.target.value)} className="pill-input" />
          </FormField>

          <FormField label="Deadline">
            <select value={deadline} onChange={(event) => setDeadline(event.target.value)} className="pill-input">
              {["1 day", "2 days", "3 days", "5 days", "7 days"].map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </FormField>
        </div>

        <button
          onClick={() => setReferenceAttached((value) => !value)}
          className={`tap-scale w-full rounded-2xl border-2 border-dashed p-6 text-center transition ${
            referenceAttached ? "border-celo bg-emerald-50" : "border-emerald-200 bg-zinc-50"
          }`}
        >
          <p className={`text-sm font-semibold ${referenceAttached ? "text-celo" : "text-zinc-600"}`}>
            {referenceAttached ? "Reference Attached" : "Upload Reference / Brief"}
          </p>
          <p className="mt-1 text-xs text-zinc-400">Add sample video/image so freelancer understands your style</p>
        </button>

        {referenceAttached ? (
          <div className="animate-fade-in">
            <p className="mb-2 text-xs font-medium text-zinc-500">Reference Preview</p>
            <VideoPreview palette="from-[#334155] via-[#1f2937] to-[#111827]" className="h-36" />
          </div>
        ) : null}

        <PrimaryButton onClick={() => setPosted(true)}>Post Gig</PrimaryButton>
      </section>

      <BottomNav />
    </div>
  );
}
