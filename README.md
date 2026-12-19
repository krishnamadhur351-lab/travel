# TravelCults — Travel Agency & Booking Platform

A full-stack travel agency website and backend admin portal inspired by [travelcults.com](https://travelcults.com/), built with **Next.js (App Router)**, **Tailwind CSS**, **Supabase**, and **Vercel**.

## Features

- **Homepage**: Full-screen hero destination search, Top Destinations carousel, Best Selling Packages, Explore Destinations by Theme, Why Us, Inspirational Travel Blog, Customer Testimonials with live feedback submission, and About Us.
- **Interactive Pages**:
  - `/packages` & `/packages/[slug]` — Filterable packages (destination, budget, duration, theme) + full itinerary, inclusions/exclusions, policy, and booking enquiry form.
  - `/destinations` & `/destinations/[slug]` — Destination guides with activity counts, matching packages, and instant destination request form.
  - `/visa` — Country visa search, processing times, requirements, and visa enquiry.
  - `/cruise` — Cruise search, itineraries, pricing, and enquiry.
  - `/hotels` — Domestic & international hotel search and enquiry.
  - `/blogs`, `/blogs/[slug]`, `/about-us`, `/contact-us`, `/gallery`, `/transfers`, `/refund-cancellation`, `/pay-now`.
- **Backend Access Portal (`/admin`)**:
  - Authenticated via Supabase Auth (`app_metadata.role = 'admin'`).
  - Manage Enquiries (status tracking & deletion), Packages, Destinations, Cruises, Hotels, Visas, Testimonials (moderation/approval), and Newsletter Subscribers.

## Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Local Development

```bash
npm install
npm run dev
```
