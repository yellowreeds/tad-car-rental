# Amazoncar (아마존카) — https://www.amazoncar.co.kr/

Reviewed 2026-12-06 with Chrome DevTools MCP. Public pages only (no login, no admin).
Screenshots are in this folder. Lighthouse reports are in `lighthouse-mobile/`.

## What it is
Korean **long-term rental / lease** company (장기렌트·리스 전문), 27 years in business. Sells **new** and **used** (company-owned, ex-rental) cars as monthly-fee contracts, not short-term daily rental. The main goal of the site is **lead generation**: the "견적 확인" (check quote) and "상담신청" (request consultation) buttons are everywhere, and there is no online booking or payment.

Relevance to us: the **used-car detail page** has the history sections you described (usage history, accident/repair history). The business model differs from short-term rental.

## Site map (from nav)
- 신차 `/cars/new`, 중고차 `/cars/used` (the home page is the new-car list)
- 전국 지점안내 `/place` (branches), 사고처리안내 `/accident` (accident handling)
- 간편상담 (quick consultation, modal), 로그인·회원가입 `/portal`
- Hamburger menu: 회사소개, 상품소개, 자주묻는질문 (FAQ), 단기 렌트 요금표 (short-term price table), 고객 FMS (external fleet-management portal for customers, `client.amazoncar.co.kr`)
- Car detail: `/cars/new/{id}/{n}`, `/cars/used/{id}`

## Home page layout
Desktop (1440): blue header bar → two columns.
- **Left column:** rotating promo banner (7 slides, dots), then filters: 제조사 (brand logo grid, 16 brands), 대여료 (price bands), 차량 종류, 연료.
- **Right column:** search box ("차량모델, 브랜드를 입력하세요"), sort dropdown (추천순), 4-column car card grid, then a trust banner ("보유 자산 7,201억 … 27년").

Mobile (390): blue header with a big search box and quick-filter chips (전기차, 하이브리드차, 테슬라, 화물, 현대 SUV, 카니발, 수입차) → full-width banner carousel → horizontally scrolling brand strip ("제조사 별 차량") → 신차/중고차 tabs + sort → single-column cards. Floating chat button and back-to-top button.

### Car card
Image on light grey bg with brand logo top-left → model name → "72개월 · 10,000km" → **월 460,240원** in the accent colour → badges (인기, NEW, 빠른출고, 특가). The price is the hero of the card, and the contract terms sit right above it so the price is not misleading.

## Car detail page (new car)
- H1 with the full trim name, 인기 badge, price from X만 원.
- **Trim selector** as pills ("1.6 터보 7인승 (5)", counts in brackets), then grade cards (프레스티지 4,141만 원, 노블레스, 시그니처, X-Line).
- Tabs: 차량정보 / 사양정보 (info / specs), and a 장기렌트 / 리스 toggle.
- A **contract configurator**: maintenance service, purchase option, yearly mileage (10,000–50,000 km, 1,000 km steps), deposit (보증금), prepayment (선납금), driver age, liability cover, own-damage excess, included extras (tinting, dashcam), delivery region.
- A **term/price table** (84 / 72 / 60 / 48 / 36 / 24 months). Each row shows the delta against the cheapest term and the monthly fee. "VAT included" footnote.
- Each option has a short grey explainer under it, such as "shorter mileage is cheaper" and "+1M deposit lowers the fee by ~5,130". This lowers support questions.
- Sticky "견적 확인" CTA.

## Used-car pages (most relevant to us)
List (`/cars/used`): cards show model + trim, **model year · mileage**, **월 651,970원 · 36개월**, and status chips: `상담 1명` (1 person consulting), `대기 1명` (1 waiting), `대차중` (currently out on rental). Some cards show a plate number.

Detail (`/cars/used/{id}`) has four tabs:
1. **차량정보:** plate number, new-car price, depreciation (−36.4M), current car price, first registration date, model year, mileage, engine cc.
2. **사양정보:** specs.
3. **이용이력** (usage history): list of past contracts with type (장기렌트), date range, customer type (법인), masked customer name.
4. **사고수리내역** (accident/repair history): **repair cost, date, and the parts replaced** (e.g. "2,311,742원 · 2025-02-13 · radiator grille, upper cover, stiffener, front bumper rail, front bumper cover"), plus a final reconditioning entry ("재렌트/재리스 상품화 정비").

Also: **차량 현 위치** (current vehicle location) as a coarse region ("수도권"), and the monthly fee changes with the delivery region (transport cost is included).

**Takeaway:** the history is shown as a simple dated list per car, with cost, date and the parts replaced, with personal data masked. There is no map of the car's position, only a region label. This is a good pattern for our "changed panel / accident history" requirement.

## Branch page (`/place`)
Tabs by branch (여의도, 광화문, 강남, 송파, 인천, 수원, 대전, 광주, 대구, 부산). **Kakao Maps** (SDK v4.5.x + services library), address with copy button, separate phone lines per purpose (rental inquiry / maintenance + accident / billing), fax.

## Visual style
- Font: **Pretendard Variable** (self-hosted subset via jsDelivr), sans-serif fallbacks.
- Colour: one saturated blue (≈ `#3a82f7`) for the header, prices and primary actions, white page, near-black for selected filter chips. Light-grey image backgrounds. Plenty of whitespace.
- Rounded corners everywhere (cards, search box, chips, pill buttons).
- Component feel: modern fintech/app style, not "rental-car-lot" style. Big tap targets on mobile.

## Tech observed
- **Vite + React SPA** (hashed `/assets/*.js` files, `#root`, React Router `data-discover`), **not** Next.js. Route-level code splitting (`Home-*.js`, `home-ui-*.js`). `<html lang="ko">`.
- Separate API at `api.amazoncar.co.kr` (REST: `/api/Cars/NewCars`, `/api/Estimates/...`, `/api/Images/Cars/...`). The car list is fetched client-side after load (POST, 30 per page).
- Third parties: Google Analytics, Naver analytics + Naver ads (`nam.veta.naver.com`), **saleslink.pro** chatbot widget, Kakao Maps (branch page only).
- Images: WebP/SVG, 48 images on the home page.

## Measured (home page, desktop, warm cache, so treat as indicative)
- DOMContentLoaded ≈ 280 ms, load ≈ 590 ms
- 86 requests, ≈ 1.2 MB transferred (≈ 680 KB of it images)
- Lighthouse **mobile** (performance not included by the tool): Accessibility **82**, Best Practices **77**, SEO **92**
- Console: only two minor Chrome "issues" (form field without id/name, history skippable)

## What works well
- Price + contract terms on every card; the filter set (brand, price band, type, fuel) matches how Korean customers actually shop.
- Mobile search is the first thing on screen, with quick-filter chips.
- Honest status chips on used cars (대차중, 상담 N명).
- Configurator that explains each setting in one line.
- History tabs with real data (cost, date, parts).
- Fast: small JS, WebP images, route-based code splitting.

## What doesn't
- **Client-rendered SPA:** the list loads after JS runs, with weaker first paint and weaker SEO than a server-rendered page, despite the SEO score of 92.
- **Accessibility gaps** (Lighthouse): 23 low-contrast spots (white on `#3a82f7` is 3.7:1, and the grey search placeholder is 2.75:1), 7 images without alt, 3 icon-only links with no name (Instagram, blog, footer logo), no `<main>` landmark.
- Third-party cookies and many tracking/ad scripts (Best Practices 77).
- Used-car list: I did not see year/mileage/price filters on mobile, but I only checked the first screen, so this is unverified.
- Fleet/map location is only a region label.

## Ideas to borrow for our project
1. Card layout: image, name, **terms line + price**, badges. Reuse the status chips (available / rented / maintenance) because they map directly to our admin status.
2. Mobile: search box + quick chips on top, horizontally scrolling brand strip.
3. Detail page tabs: **차량정보 / 사양정보 / 이용이력 / 사고수리내역** (info / specs / usage history / accident-repair history). This is almost exactly our requirement. Store each history row as `{date, type, cost, parts[]}`.
4. Mask personal data in public history.
5. Use Kakao Maps for branches and (in admin) car positions.
6. One accent colour + Pretendard. Pick a darker blue (or check contrast ≥ 4.5:1) to avoid their contrast failures.
7. Server-render the list (we plan Next.js) to beat their first-paint speed.

## Not covered
Login area, `/portal`, FMS portal, quote submission flow, accident-handling page (`/accident`), short-term price table (`/rentPrice`), FAQ, company intro. Lighthouse performance score and a real performance trace were not run.
