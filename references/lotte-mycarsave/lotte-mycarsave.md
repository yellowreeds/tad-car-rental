# Lotte Rent-a-car "My Car Save" (롯데렌터카 마이카 세이브)
https://mycarsave.lotterentacar.net/cr/search/list#page:1._.rows:15._.saleTyRent:true

Reviewed 2026-12-06 with Chrome DevTools MCP. Public pages only (no login, no admin).
Screenshots are in this folder. Lighthouse reports are in `lighthouse-mobile-detail/`.
Pages seen: used-car search list (desktop) and one used-car detail page (`/cr/search/view?carId=610237&saleTyRent=true`, desktop + Lighthouse mobile).

## What it is
Lotte's **used-car long-term rental** storefront (중고차 장기렌트). Customers browse ex-fleet cars (722 on the day) and rent them monthly (12–36 months). Like Amazoncar, the goal is **leads** (상담신청 = request consultation, phone number, quote box), with no checkout. Unlike Amazoncar, the detail page is built around **trust in the car's condition**, which is the part most relevant to us.

## Search list page
- Header: logo, 차량검색 / 신차렌트 / 서비스안내, login, "더보기" menu.
- **Left filter sidebar** (collapsible groups): quick toggles (무사고 accident-free, 정기관리 regularly serviced, 다이렉트), then 제조사/모델 (brand with counts, expands to models), 차종 (body type), 월 대여료 (price presets + min/max), 주행거리 (mileage presets + range), 연식 (year range), 연료, 외장색상, 내장색상.
- Search box ("차종 혹은 모델을 입력해주세요") plus hashtag shortcuts (#가성비 특가차량, #신차급 중고차, #하이브리드 특가).
- Result bar: "판매중차량 (722 대)", "상담 가능 차량만" toggle, sort (최근등록순, 연식, 주행거리, 가격), card/list view toggle.
- **한정특가** (limited offer) strip at the top with a countdown timer ("07일 08:48:01"), struck-through old price and red new price.
- Floating right rail: red 상담신청 button, 최근본차량 (recently viewed), 장바구니 (cart), 견적보관함 (saved quotes), TOP.
- Cards also have 담기 (save) and 비교하기 (compare) buttons.

### Car card
Photo (with status tag like "상담진행중" = consultation in progress, and "최신연식") → make + model + trim → **year/month (model year) · mileage · fuel** → old price struck through, **월 234,000원 / 30개월** in red → **신차가 (new-car price)** → **condition badges: 정기관리, 무사고, 단순수리** (regularly serviced, accident-free, simple repair).

## Detail page (the most useful part)
Two columns: large photo gallery on the left (with a spinning-view "theta viewer" popup), sticky info column on the right.

Right column, top to bottom:
1. "468명이 조회했어요" (468 people viewed), share, save, compare.
2. Title, new-car price, **contract summary (30개월 / 선납금 15% + "조건변경" link)**, big monthly price, phone + 상담신청.
3. **기본정보:** plate number, mileage, body type, engine cc, model year/month, fuel, exterior/interior colour, gearbox, seats, drive type, listing date.
4. **옵션정보:** icon grid of options (nav, Hi-pass, rear camera, heated/ventilated seats, sunroof, cruise control, HUD, blind-spot warning), plus a paid-options breakdown ("3개의 선택옵션 · 총 207만원 상당", each with its price).
5. **차량 관리 현황** (maintenance status): "serviced directly by Lotte" with engine oil and A/C filter replacement dates, 12V battery, and **tyre tread depth per wheel in mm with the km remaining**.
6. **실내 공기 쾌적도** (cabin air quality) as a 3-step scale (양호 / 쾌적 / 매우쾌적).
7. **법정성능점검** (statutory inspection): **외부패널 (exterior panel): 판금 (sheet-metal repair) 2건, 교환 (replaced) 1건; 주요골격 (main frame): 판금 0건, 교환 0건.** Link to "성능점검 더 보기" (full report).
8. **보험이력조회** (insurance history): 내차피해 (own-car damage), 침수 보험사고 (flood), 소유자 변경 (owner changes), each with a count or "없음" (none). Footnote says it is based on 보험개발원 (Korea Insurance Development Institute) data and does **not** include unfiled incidents.
9. **렌트 계산기** (rent calculator): contract term (12/24/30/36), yearly mileage (7천 – 3만 km), prepayment %, deposit %, driver age (26/30/35), maintenance package (실속정비 / 고급형). The monthly fee and prepayment amount update live. Terms and insurance conditions are written out below.
10. Sales manager card with how many cars they have on sale and waiting, then customer reviews, similar cars, footer.

**Takeaway:** the page answers "what condition is this car in?" with structured, countable facts, and keeps a plain-language tooltip next to each term. For us: panel repair counts (판금/교환), main-frame counts, insurance-history flags, maintenance dates and tyre wear all map to simple fields.

## Visual style
- Font: **Pretendard**. White background, near-black text.
- Accent: **Lotte red** (`#ff3333`) for prices, CTAs and badges, with grey for secondary text and chips. Square-ish buttons with moderate rounding.
- Denser than Amazoncar: lots of information per screen, many small icons and labels, a heavy floating utility rail. More "marketplace" than "app".

## Tech observed
- **jQuery + Swiper** (jQuery 3.7, jQuery UI, swiper, mCustomScrollbar), server-rendered pages with client-side list rendering. Not React/Vue/Next. Filters are kept in the URL hash (`#page:1._.rows:15._.saleTyRent:true`).
- Cards are `<a href="javascript:void(0)">` that open the detail in a **new tab** via JS, so they are not crawlable links (Lighthouse "links are not crawlable": 20).
- Car photos come from a separate image host with on-the-fly resize (`/dims/resize/300x220`).
- Kakao Maps SDK and Kakao/Naver login SDKs are loaded. A lot of ad/tracking: Google Tag Manager, TikTok, Facebook, Taboola, Microsoft Clarity, Naver, Moloco, Adobe.

## Measured
- List page, desktop (warm cache, indicative): DOMContentLoaded ≈ 2.2 s, load ≈ 3.7 s, **221 requests, ≈ 5.6 MB** (≈ 1.5 MB of images).
- Detail page, Lighthouse **mobile**: Accessibility **82**, Best Practices **69**, SEO **92**, CLS 0.10. Navigation took ≈ 20 s under Lighthouse throttling. (Performance score not given by the tool.)
- 67 third-party cookies on the detail page.
- Console: a 404, plus a "permissions policy: unload not allowed" error.

## What works well
- Condition information is structured and complete (panel work, frame, insurance, tyres, maintenance, air quality).
- Strong filtering: mileage and year ranges, colours, quick toggles for accident-free and serviced.
- Live rent calculator with every setting explained.
- Compare / save / recently viewed / saved quotes help comparison shopping.
- Honest wording: the insurance-history footnote says what it does not cover.
- Social proof (view counts, reviews) and scarcity (countdown) drive action.

## What doesn't
- **Heavy and slow:** about 5.6 MB and 221 requests on the list page, and a long load under throttling.
- **Accessibility:** 25 low-contrast spots (the red `#ff3333` on white is only 3.6:1, so the main price fails), 3 unnamed buttons, an iframe without a title, and **zooming disabled** (`user-scalable=no`).
- Detail links are not real links (no href), so they can't be opened in a new tab by the user, shared, or crawled.
- 67 third-party cookies and many trackers (Best Practices 69).
- Dense, busy layout with floating widgets on top of content.
- Image aspect-ratio warning on the main photo, and layout shift while loading.

## Ideas to borrow for our project
1. **Detail page sections** as data fields: basic info, options (with price), maintenance status (oil, filters, tyre mm), statutory inspection (panel repaired / replaced counts, frame counts), insurance history (own damage, flood, owner changes).
2. **Condition badges on the card** (무사고, 정기관리, 단순수리) so users can scan the list. Our JSON can hold these as booleans or counts.
3. **Filters:** body type, price, mileage range, year range, fuel, colour, brand with counts. Keep filter state in the URL, but with real routes and real links (`/cars/[id]`) so pages are shareable and fast.
4. Tooltips explaining Korean terms (성능점검, 보험이력) in one line each. Add the same disclaimer about data coverage.
5. Rent calculator with live price (term, mileage, prepayment, deposit, driver age) for the rental model.
6. Compare and save-for-later features are a good second-phase addition.
7. Avoid: heavy trackers, zoom lock, low-contrast red price. Use a red or accent shade that reaches 4.5:1.

## Not covered
Login and mypage, 신차렌트 (new-car rental), the direct-purchase (다이렉트) flow, the full 성능점검 and 보험이력 popups, compare page, cart/saved quotes, mobile layout screenshots (only Lighthouse mobile ran), and a real performance trace.
