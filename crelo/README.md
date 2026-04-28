# Crelo MiniApp

![Crelo Logo](public/crelo-logo.png)

**Crelo** is a mobile-first MiniPay-style escrow app for short-form content creators and freelancers.

## What it does

- Creator posts a gig with brief, budget, and deadline
- Freelancer accepts gig and works in escrow flow
- Freelancer uploads result for review
- Creator approves to release funds
- Status tracking: Pending, In Progress, Review, Completed

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Reusable component architecture (`components/`, `components/ui/`, `types/`, `data/`)

## Screens

- Home / Discover
- My Gigs (As Creator / As Freelancer)
- Gig Detail
- Create New Gig
- Upload Work
- Profile

## Project Structure

```txt
src/
  app/
    page.tsx
    gigs/
      page.tsx
      create/page.tsx
      [id]/page.tsx
      [id]/submit/page.tsx
    profile/page.tsx
  components/
    BottomNav.tsx
    GigCard.tsx
    ScreenHeader.tsx
    StatusBadge.tsx
    VideoPreview.tsx
    ui/
      FormField.tsx
      PrimaryButton.tsx
  data/
    gigs.ts
  types/
    gig.ts
```

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.
