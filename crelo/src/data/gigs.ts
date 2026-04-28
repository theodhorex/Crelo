import { Gig } from "@/types/gig";

export const gigs: Gig[] = [
  {
    id: "1",
    title: "Reels Editor Needed",
    creator: "Raman Namen",
    budget: 100,
    deadline: "2 days left",
    status: "In Progress",
    progress: 58,
    summary:
      "Edit short-form travel reels with dynamic cuts and punchy captions for TikTok and Instagram.",
    skills: ["Video Editing", "CapCut", "Storytelling"],
    palette: "from-[#193549] via-[#1F4F6B] to-[#0F172A]",
    role: "creator",
  },
  {
    id: "2",
    title: "Urban Adventure Reels",
    creator: "Ramath Samen",
    budget: 120,
    deadline: "3 days",
    status: "Review",
    progress: 82,
    summary:
      "Create immersive city-adventure reels with cinematic transitions and natural color grading.",
    skills: ["Urban Adventures", "Color Grading", "Subtitles"],
    palette: "from-[#1F2937] via-[#334155] to-[#0F172A]",
    role: "creator",
  },
  {
    id: "3",
    title: "Shorts Campaign Package",
    creator: "Ausien Kastan",
    budget: 95,
    deadline: "Delivered",
    status: "Completed",
    progress: 100,
    summary:
      "Final QA pass for content package and upload-ready exports in creator handoff format.",
    skills: ["Quality Check", "Export", "Client Handoff"],
    palette: "from-[#172554] via-[#1E3A8A] to-[#312E81]",
    role: "creator",
  },
  {
    id: "4",
    title: "Coffee Brand Product Reel",
    creator: "Lena Park",
    budget: 150,
    deadline: "5 days left",
    status: "In Progress",
    progress: 39,
    summary:
      "Build a polished, premium product reel for a coffee brand launch across social channels.",
    skills: ["Product Video", "Lighting", "Transitions"],
    palette: "from-[#713F12] via-[#92400E] to-[#1C1917]",
    role: "freelancer",
  },
  {
    id: "5",
    title: "UGC Testimonial Cut",
    creator: "Marco Silva",
    budget: 90,
    deadline: "2 days",
    status: "Pending",
    progress: 0,
    summary:
      "Cut creator testimonials into high-retention ad formats optimized for paid social performance.",
    skills: ["UGC", "Retention Editing", "Hooks"],
    palette: "from-[#14532D] via-[#166534] to-[#052E16]",
    role: "freelancer",
  },
];

export const availableGigs = gigs.filter((gig) => gig.status !== "Completed").slice(0, 4);
export const activeGigs = gigs.filter((gig) => gig.status && gig.status !== "Pending").slice(0, 4);
export const creatorGigs = gigs.filter((gig) => gig.role === "creator");
export const freelancerGigs = gigs.filter((gig) => gig.role === "freelancer");

export const gigById = gigs.reduce<Record<string, Gig>>((acc, gig) => {
  acc[gig.id] = gig;
  return acc;
}, {});
