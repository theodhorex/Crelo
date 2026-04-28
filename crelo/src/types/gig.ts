export type GigStatus = "Pending" | "In Progress" | "Review" | "Completed";

export interface Gig {
  id: string;
  title: string;
  creator: string;
  budget: number;
  deadline: string;
  status?: GigStatus;
  progress?: number;
  summary: string;
  skills: string[];
  palette: string;
  role: "creator" | "freelancer";
}
