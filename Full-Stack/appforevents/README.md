# Events & RSVP Management App (`appforevents`)

[![Portfolio](https://img.shields.io/badge/All--Projects-Full--Stack-blue)](../../README.md)
[![Next.js](https://img.shields.io/badge/Framework-Next.js%2015-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/UI-React%2019-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

## Overview

Full-stack events and RSVP management application built with Next.js (App Router) and Supabase, allowing users to browse upcoming events, create events, submit RSVPs, and view RSVP summaries on a dashboard.

> **Portfolio Location:** [`All-Projects/Full-Stack/appforevents`](.) (originally in `Pranjali-nandkar/Projects`)

---

## Problem Statement

Coordinating community or campus events often relies on fragmented spreadsheets and manual forms. This app centralizes event publishing, attendee registration/login, and RSVP tracking in a unified Supabase-backed web interface.

---

## Features

- **Event Listing (`app/events/page.js`):** Fetches and displays upcoming events sorted by date from Supabase.
- **Create Events (`app/events/new/page.js`):** Allows adding new events to the Supabase `events` table.
- **RSVP Workflow (`app/rsvp/page.js`):** Lets attendees select an event, submit their details, and record an RSVP status (`Yes` / `No` / `Maybe`) in Supabase (`users` and `rsvps` tables).
- **Dashboard (`app/mydashboard/page.js`):** Aggregates and displays RSVP summaries per event.
- **Authentication Pages (`app/login/page.js`, `app/signup/page.js`):** User login and signup flows using Supabase.

---

## Technologies Used

- **Framework:** Next.js 15 (App Router), React 19
- **Database & Auth:** Supabase (`@supabase/supabase-js`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Tooling:** ESLint (`eslint-config-next`)

---

## Implementation Details

- `lib/supabase.js` — Initializes the Supabase client from `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- `app/page.js` — Landing page linking to `/events`, `/rsvp`, and `/mydashboard`.
- `app/events/`, `app/rsvp/`, `app/mydashboard/`, `app/login/`, `app/signup/` — Next.js App Router pages.

---

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.local.example` to `.env.local` and provide your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.
