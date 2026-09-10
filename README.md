# Chef Walis — Portfolio & Booking Site

## Getting started

```
npm install
npm run dev
```

Then open the local URL shown in the terminal (usually http://localhost:5173).

## What's here

- **Home, About, Portfolio, Services, Booking** pages, wired up with React Router
- **Portfolio** page holds all sub-sections (Recipes, Events, Media Kit, Trainings,
  Gallery, Collaborations, Speaking, Career, Consultancy, Testimonials) as anchored
  sections — linked from the "Portfolio" dropdown in the nav
- **Services** page covers Catering, Mixology/Barista, Small Chops, After-Party Chops
- **Booking** page has the event request form + a Flutterwave deposit payment button

## Before going live

1. **Flutterwave key** — open `src/pages/Booking.jsx` and replace
   `FLW_PUBLIC_KEY` with your live public key from the Flutterwave dashboard
   (Settings → API Keys).
2. **Real photography** — every image is a placeholder (Unsplash stock).
   Swap these for actual photos of Chef Walis, her dishes, and events.
3. **Real copy** — bracketed placeholder text (bio, event history, etc.) in
   `About.jsx` and `Portfolio.jsx` needs her actual content.
4. **Booking backend** — the booking form currently just shows a confirmation
   in the browser. For production, wire the form submit to an email service,
   Google Sheet, or small backend so bookings are actually recorded before
   payment.
5. **Social links** — update the placeholder `href="#"` links in `Footer.jsx`
   with her real Instagram / Facebook / TikTok / YouTube / LinkedIn URLs.

## Stack

React + Vite + Tailwind CSS v4 + React Router + Flutterwave React SDK
