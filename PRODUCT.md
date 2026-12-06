# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Customers** (public site, Korean first, English second): individuals and businesses in Korea comparing cars to rent long-term. They search by brand, model, fuel and monthly fee and want to see each car's specs, insurance history, changed panels and accident history before contacting the company. Used on phones and desktops.
- **Admin staff** (admin site): fleet operators who check which cars are available, rented or in maintenance and where each car is.

## Product Purpose
A long-term rental / lease website and admin console for TAD (탑오토다이렉트, Top Auto Direct), a company based in Busan. The public site helps customers find and trust a specific car; the admin site is where the fleet is run. Success: a customer can find a car and judge its condition quickly, and staff can see fleet status and locations at a glance.

## Positioning
Every car shows its full condition history (insurance, panel, accident, repair), as the best used-fleet pages in the Korean market do (Lotte My Car Save, Amazoncar), but on a faster, accessible, bilingual site.

## Operating Context
- Prototype phase: dummy data in `data/cars.json` behind `src/lib/data.ts`; a real database (Postgres/Supabase) comes later.
- Contracts are monthly-fee based (term, mileage, deposit), quoted through consultation. No online payment in scope.
- Reference-site notes live in `references/`.

## Capabilities and Constraints
- Next.js 16 (App Router, Cache Components), Tailwind v4, shadcn/ui, zod, bilingual `ko`/`en` routes.
- Korean maps use Kakao Maps (not yet added, needs an app key).
- Undecided: online booking, real photos, live GPS.

## Brand Commitments
- Name: **TAD** (logo mark) with **탑오토다이렉트** (Korean) / **Top Auto Direct** (English).
- Colours come from the company business card (`references/cardname.jpeg`): royal blue, magenta/raspberry, cream white.
- Public contact details limited to the company address and main phone. The CEO's name, mobile and email are not shown.

## Evidence on Hand
- Business card image with logo, colours, company name, Busan address and main phone: `references/cardname.jpeg`.
- Three reference-site reviews in `references/`.
- No real car photos, customer reviews or testimonials exist. None may be invented.

## Product Principles
1. Condition history is the product: show it plainly and honestly on every car.
2. Fast first, pretty second: server-rendered pages, light images, no tracker bloat.
3. Korean is the primary language; English is a full equal, not an afterthought.
4. Accessible by default: contrast, zoom, keyboard.
5. Only show what is true: no invented photos of real cars, reviews or numbers.

## Accessibility & Inclusion
Meet WCAG AA contrast. Never disable zoom. All controls keyboard-reachable with visible focus.
